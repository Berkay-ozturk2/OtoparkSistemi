using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// KVKK silme talebinin tek uygulama noktası. Bir plakaya ve/veya bir hesaba ait bütün kayıtları birlikte siler:
/// oturum, geçiş olayı (görüntüsüyle), onay kaydı, rezervasyon, abonelik, engelli izni, kayıtlı araç ve hesap.
/// Hâlâ sürmekte olan bir işlem (içerideki araç, geçerli izin …) varsa hiçbir kayda dokunmadan 409 verir; böylece talep
/// geride veri kalmışken "sonuçlandı" görünmez.
/// </summary>
public static class PersonalDataErasure
{
    /// <summary>Kilit altında çağrılır; <c>SaveChanges</c> çağıranındır. Silinen/anonimleştirilen kayıt sayısını döner.</summary>
    /// <param name="plates">Kişiye ait olduğu bilinen plakalar (başvurudaki ya da hesabın doğrulanmış araçları).</param>
    /// <param name="account">Verilirse hesap da silinir ve hesaba bağlı kayıtlar plakadan bağımsız olarak kapsanır.</param>
    /// <param name="requesterEmail">Plakanın yalnızca bu e-postalı hesaptaki araç kaydı silinir; başkasının aracına dokunulmaz.</param>
    public static async Task<int> EraseAsync(AppDbContext db, PlateAnonymizer anonymizer, IReadOnlyCollection<string> plates,
        User? account, string requesterEmail, DateTime now, string? by, CancellationToken ct = default)
    {
        var accountId = account?.Id;
        var sessions = await db.ParkingSessions
            .Where(s => plates.Contains(s.Plate) || (accountId != null && s.Reservation!.UserId == accountId))
            .ToListAsync(ct);
        var sessionIds = sessions.Select(s => s.Id).ToList();
        var events = await db.GateEvents
            .Where(e => plates.Contains(e.Plate) || (e.SessionId != null && sessionIds.Contains(e.SessionId.Value)))
            .ToListAsync(ct);
        var eventIds = events.Select(e => e.Id).ToList();
        var reviews = await db.PlateReviews
            .Where(r => plates.Contains(r.PlateRead) || (r.CorrectedPlate != null && plates.Contains(r.CorrectedPlate))
                        || eventIds.Contains(r.GateEventId))
            .ToListAsync(ct);
        var reservations = await db.Reservations
            .Where(r => plates.Contains(r.Plate) || (accountId != null && r.UserId == accountId))
            .ToListAsync(ct);
        var subscriptions = await db.Subscriptions
            .Where(s => plates.Contains(s.Plate) || (accountId != null && s.UserId == accountId))
            .ToListAsync(ct);
        var permits = await db.DisabledPermits
            .Where(p => plates.Contains(p.Plate) || (accountId != null && p.UserId == accountId))
            .ToListAsync(ct);
        var vehicles = await db.Vehicles
            .Where(v => (plates.Contains(v.Plate) && v.User!.Email == requesterEmail) || (accountId != null && v.UserId == accountId))
            .ToListAsync(ct);

        var blockers = new List<string>();
        var inside = sessions.Where(s => s.Status != SessionStatus.Completed).Select(s => PlateHelper.Format(s.Plate)).ToList();
        if (inside.Count > 0)
            blockers.Add($"araç şu an otoparkta ({string.Join(", ", inside)}); önce çıkış yapmalı");
        if (reservations.Any(r => r.Status is ReservationStatus.PendingPayment or ReservationStatus.Confirmed))
            blockers.Add("açık bir rezervasyon var; önce iptal edilmeli");
        if (reviews.Any(r => r.Status == ReviewStatus.Pending))
            blockers.Add("onay kuyruğunda bekleyen bir okuma var; önce sonuçlandırılmalı");
        ThrowIfBlocked(blockers, subscriptions, permits, now);

        foreach (var s in sessions) s.Plate = anonymizer.Erase(s.Plate);
        foreach (var e in events)
        {
            e.Plate = anonymizer.Erase(e.Plate);
            e.ImageBase64 = null;
        }
        foreach (var r in reviews)
        {
            r.PlateRead = anonymizer.Erase(r.PlateRead);
            if (r.CorrectedPlate != null) r.CorrectedPlate = anonymizer.Erase(r.CorrectedPlate);
        }
        foreach (var r in reservations) r.Plate = anonymizer.Erase(r.Plate);
        SubscriptionErasure.CloseAndErase(subscriptions, now, by);
        PermitErasure.CloseAndErase(permits, now, by);
        db.Vehicles.RemoveRange(vehicles);
        if (account != null) db.Users.Remove(account);

        return sessions.Count + events.Count + reviews.Count + reservations.Count + subscriptions.Count
               + permits.Count + vehicles.Count + (account == null ? 0 : 1);
    }

    /// <summary>Süresi devam eden ödenmiş abonelik ya da geçerli engelli izni varsa (ve verilen diğer engellerde) 409 fırlatır.</summary>
    public static void ThrowIfBlocked(List<string> blockers, IEnumerable<Subscription> subscriptions, IEnumerable<DisabledPermit> permits, DateTime now)
    {
        if (subscriptions.Any(s => SubscriptionErasure.IsPaidAndRunning(s, now)))
            blockers.Add("süresi devam eden ödenmiş bir abonelik var; önce Abonelikler sayfasından iptal edin (ücret iade edilir)");
        if (permits.Any(p => PermitRules.IsValid(p, now)))
            blockers.Add("geçerli bir engelli izni var; önce Engelli İzinleri sayfasından iptal edin");
        if (blockers.Count > 0)
            throw AppException.Conflict($"Silme yapılmadı: {string.Join("; ", blockers)}. Sonra bu işlemi tekrarlayın.");
    }

    /// <summary>
    /// Hesaptaki, sahipliği doğrulanmamış ama park kaydı bulunan plakalar. Hesaba plaka eklemek sahiplik kanıtı olmadığı
    /// için bu kayıtlar kendiliğinden silinmez: başkasına ait olabilir.
    /// </summary>
    public static async Task<List<string>> UnverifiedPlatesWithRecordsAsync(AppDbContext db, int userId, CancellationToken ct = default) =>
        await db.Vehicles
            .Where(v => v.UserId == userId && v.VerifiedAt == null
                        && (db.ParkingSessions.Any(s => s.Plate == v.Plate && (s.Reservation == null || s.Reservation.UserId != userId))
                            || db.GateEvents.Any(e => e.Plate == v.Plate && e.SessionId == null)))
            .Select(v => v.Plate)
            .OrderBy(p => p)
            .ToListAsync(ct);

    // ---------------- Eski eksik silmelerin tamamlanması ----------------

    /// <summary>
    /// Bu düzeltmelerden önce eksik uygulanmış silmeleri tamamlar (açılışta ve saatlik görevde çalışır, tekrar çalıştırılabilir):
    /// silinmiş kullanıcılardan kalan abonelikler ve "Sonuçlandı" görünen eski silme talepleri.
    /// </summary>
    public static async Task<(int Erased, int Reopened)> CompletePastErasuresAsync(AppDbContext db, DateTime now, CancellationToken ct = default)
    {
        var erased = await SubscriptionErasure.EraseOrphansAsync(db, now, ct);
        var requests = await db.PrivacyRequests
            .Where(r => r.Type == PrivacyRequestType.Delete && r.Status == PrivacyRequestStatus.Resolved
                        && r.ErasedRecords == null && r.ResolvedAt != null)
            .ToListAsync(ct);
        if (requests.Count == 0) return (erased, 0);

        var marker = PlateHelper.AnonymizedMarker;
        var subscriptions = await db.Subscriptions.Include(s => s.User).Where(s => !s.Plate.Contains(marker)).ToListAsync(ct);
        var permits = await db.DisabledPermits.Include(p => p.User).Where(p => !p.Plate.Contains(marker)).ToListAsync(ct);
        var reopened = 0;

        foreach (var request in requests)
        {
            if (string.IsNullOrEmpty(request.Plate))
            {
                // Plakasız talepte hiçbir şey silinmemişti. Hesap duruyorsa talep yöneticinin önüne geri gelir;
                // hesap silmek geri alınamaz olduğu için kendiliğinden yapılmaz.
                if (!await db.Users.AnyAsync(u => u.Email == request.Email && u.Role == UserRole.Driver && u.CreatedAt <= request.ResolvedAt, ct))
                    continue;
                request.Status = PrivacyRequestStatus.Open;
                request.ResolvedAt = null;
                request.Note = "Talep, silme uygulanmadan sonuçlandırılmıştı; yeniden açıldı.";
                reopened++;
                continue;
            }

            // Başvuruda yalnız maskeli plaka kaldığından ad ya da e-posta da tutmalıdır; sonradan açılan kayda dokunulmaz
            bool Matches(string plate, string holder, string? email, DateTime createdAt) =>
                createdAt <= request.ResolvedAt
                && (plate == request.Plate || PlateHelper.Mask(plate) == request.Plate)
                && (email == request.Email || PlateHelper.Normalize(holder) == PlateHelper.Normalize(request.FullName));

            var subs = subscriptions.Where(s => Matches(s.Plate, s.HolderName, s.User?.Email, s.CreatedAt)).ToList();
            var perms = permits.Where(p => Matches(p.Plate, p.HolderName, p.User?.Email, p.CreatedAt)).ToList();
            var endedSubs = subs.Where(s => !SubscriptionErasure.IsPaidAndRunning(s, now)).ToList();
            var endedPermits = perms.Where(p => !PermitRules.IsValid(p, now)).ToList();
            SubscriptionErasure.CloseAndErase(endedSubs, now, by: null);
            PermitErasure.CloseAndErase(endedPermits, now, by: null);
            erased += endedSubs.Count + endedPermits.Count;
            // Süren abonelik/izin bitene kadar talep işaretlenmez; sonraki çalıştırmada tamamlanır
            if (endedSubs.Count == subs.Count && endedPermits.Count == perms.Count)
                request.ErasedRecords = endedSubs.Count + endedPermits.Count;
        }

        await db.SaveChangesAsync(ct);
        return (erased, reopened);
    }
}

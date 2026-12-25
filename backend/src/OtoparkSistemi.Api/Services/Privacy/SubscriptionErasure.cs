using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// KVKK: abonelik kaydındaki kişisel veriyi (plaka, ad, telefon, not, hesap bağlantısı) geri alınamaz biçimde siler.
/// Paket, tutar, tarih ve ödeme bilgisi gelir raporu için kalır; kayıt artık bir kişiye bağlanamaz.
/// KVKK silme talebi ve kullanıcı silme aynı kuralı kullanır.
/// </summary>
public static class SubscriptionErasure
{
    public const string ErasedHolderName = "Silinmiş kişi";

    /// <summary>
    /// Verilen aboneliklerin hepsini siler. Bekleyen başvuru ve ödenmemiş abonelik önce iptal edilir. Süresi devam eden
    /// ödenmiş abonelik varsa hiçbirine dokunmadan 409 fırlatır: ücret iadesi yöneticinin açık kararıyla (iptal) yapılır.
    /// </summary>
    public static void CloseAndErase(IReadOnlyCollection<Subscription> subscriptions, DateTime now, string? by)
    {
        if (subscriptions.Any(s => IsPaidAndRunning(s, now)))
            throw AppException.Conflict(
                "Süresi devam eden ödenmiş bir abonelik var. Önce Abonelikler sayfasından iptal edin (ücret iade edilir), sonra silme işlemini tekrarlayın.");

        foreach (var s in subscriptions)
        {
            if (s.Status == SubscriptionStatus.Pending || SubscriptionService.IsAwaitingPayment(s, now))
            {
                s.Status = SubscriptionStatus.Cancelled;
                s.ReviewedAt = now;
                s.ReviewedBy = by;
            }
            Erase(s);
        }
    }

    /// <summary>
    /// Bu düzeltmeden önce silinmiş kullanıcılardan kalan, hesabı olmayan abonelikleri temizler (açılışta çalışır).
    /// Süresi devam eden ödenmiş abonelik bitene kadar korunur. Temizlenen kayıt sayısını döner.
    /// </summary>
    public static async Task<int> EraseOrphansAsync(AppDbContext db, DateTime now, CancellationToken ct = default)
    {
        var marker = PlateHelper.AnonymizedMarker;
        var orphans = (await db.Subscriptions.Where(s => s.UserId == null && !s.Plate.Contains(marker)).ToListAsync(ct))
            .Where(s => !IsPaidAndRunning(s, now))
            .ToList();
        if (orphans.Count == 0) return 0;
        CloseAndErase(orphans, now, by: null);
        await db.SaveChangesAsync(ct);
        return orphans.Count;
    }

    private static bool IsPaidAndRunning(Subscription s, DateTime now) =>
        s.Status == SubscriptionStatus.Active && s.PaidAt.HasValue && !SubscriptionService.IsExpired(s, now);

    private static void Erase(Subscription s)
    {
        s.Plate = PlateAnonymizer.NewToken();
        s.HolderName = ErasedHolderName;
        s.Phone = null;
        s.Note = null;
        s.UserId = null;
        s.User = null;
    }
}

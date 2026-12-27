using System.Globalization;
using System.Net;
using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Kullanıcıya giden e-postaları hazırlayıp kuyruğa ekler. İş kaydedildikten sonra çağrılır ve hata fırlatmaz:
/// e-posta sorunu rezervasyonu, ödemeyi veya yönetici işlemini bozmaz.
/// KVKK: içerik dış servise gittiği için plaka maskelidir; engelli izni e-postası sağlık bilgisi içermez.
/// </summary>
public class EmailNotifier(AppDbContext db, IEmailQueue queue, ILogger<EmailNotifier> logger)
{
    public Task ReservationConfirmedAsync(int id) => ReservationAsync(id, r => (
        "Rezervasyonunuz onaylandı",
        "Rezervasyonunuz onaylandı. Ayrıntılar aşağıdadır.",
        [.. ReservationRows(r), ("Tutar", $"{Money.Format(r.Amount)} TL")]));

    public Task ReservationCancelledAsync(int id) => ReservationAsync(id, r => (
        "Rezervasyonunuz iptal edildi",
        r.RefundedAt.HasValue
            ? $"Rezervasyonunuz iptal edildi. {Money.Format(r.Amount)} TL kartınıza iade edildi."
            : r.PaidAt.HasValue
                ? "Rezervasyonunuz iptal edildi. Başlangıç saati geçtiği için ücret iadesi yapılmadı."
                : "Rezervasyonunuz iptal edildi.",
        ReservationRows(r)));

    /// <summary>Başvuru onayı veya reddi; diğer durumlarda e-posta gitmez.</summary>
    public Task SubscriptionReviewedAsync(int id) => SafeAsync(async () =>
    {
        var s = await db.Subscriptions.AsNoTracking().Include(x => x.User).Include(x => x.Lot).FirstAsync(x => x.Id == id);
        List<(string, string)> rows =
        [
            ("Otopark", s.Lot?.Name ?? string.Empty),
            ("Paket", s.Plan == SubscriptionPlan.Yearly ? "Yıllık" : "Aylık"),
            ("Plaka", PlateHelper.Mask(s.Plate))
        ];
        if (s.Status == SubscriptionStatus.Active)
        {
            rows.Add(("Ücret", $"{Money.Format(s.Price)} TL"));
            Enqueue(s.User, "Abonelik başvurunuz onaylandı",
                "Abonelik başvurunuz onaylandı. Aboneliğiniz, ücretini hesabınızdan ödediğinizde geçerli olur.", rows);
        }
        else if (s.Status == SubscriptionStatus.Rejected)
        {
            rows.Add(("Gerekçe", s.Note ?? "-"));
            Enqueue(s.User, "Abonelik başvurunuz reddedildi", "Abonelik başvurunuz reddedildi.", rows);
        }
    });

    /// <summary>Başvuru onayı veya reddi. Sağlık verisi dışarı çıkmasın diye iznin türü ve yönetici notu yazılmaz.</summary>
    public Task PermitReviewedAsync(int id) => SafeAsync(async () =>
    {
        var p = await db.DisabledPermits.AsNoTracking().Include(x => x.User).FirstAsync(x => x.Id == id);
        if (p.Status is not (PermitStatus.Approved or PermitStatus.Rejected)) return;
        var result = p.Status == PermitStatus.Approved ? "onaylandı" : "reddedildi";
        Enqueue(p.User, $"İzin başvurunuz {result}",
            $"İzin başvurunuz {result}. Ayrıntıları hesabınıza giriş yaparak görebilirsiniz.",
            [("Plaka", PlateHelper.Mask(p.Plate))]);
    });

    private Task ReservationAsync(int id, Func<Reservation, (string Subject, string Intro, List<(string, string)> Rows)> build) =>
        SafeAsync(async () =>
        {
            var r = await db.Reservations.AsNoTracking()
                .Include(x => x.User).Include(x => x.Slot).Include(x => x.Zone).ThenInclude(z => z!.Lot)
                .FirstAsync(x => x.Id == id);
            var (subject, intro, rows) = build(r);
            Enqueue(r.User, subject, intro, rows);
        });

    private static List<(string, string)> ReservationRows(Reservation r) =>
    [
        ("Otopark", r.Zone?.Lot?.Name ?? string.Empty),
        ("Yer", r.Slot == null ? r.Zone?.Name ?? string.Empty : $"{r.Zone?.Name} / {r.Slot.Code}"),
        ("Plaka", PlateHelper.Mask(r.Plate)),
        ("Başlangıç", LocalTime(r.StartTime)),
        ("Bitiş", LocalTime(r.EndTime))
    ];

    private static string LocalTime(DateTime utc) =>
        TurkeyTime.ToLocal(utc).ToString("dd.MM.yyyy HH:mm", CultureInfo.InvariantCulture);

    private async Task SafeAsync(Func<Task> action)
    {
        if (!queue.Enabled) return;
        try
        {
            await action();
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "E-posta bildirimi hazırlanamadı.");
        }
    }

    private void Enqueue(User? user, string subject, string intro, List<(string Label, string Value)> rows)
    {
        // Seed/test hesapları (…@otopark.local) gerçek adres değildir; geri dönen e-posta gönderen itibarını düşürür
        if (user == null || !user.IsActive || user.Email.EndsWith(".local", StringComparison.OrdinalIgnoreCase)) return;
        queue.Enqueue(new EmailMessage(user.Email, user.FullName, subject, Render(user.FullName, subject, intro, rows)));
    }

    private static string Render(string name, string subject, string intro, List<(string Label, string Value)> rows)
    {
        static string E(string value) => WebUtility.HtmlEncode(value);
        var table = string.Concat(rows.Select(r =>
            $"<tr><td style=\"padding:6px 16px 6px 0;color:#555\">{E(r.Label)}</td><td style=\"padding:6px 0\"><strong>{E(r.Value)}</strong></td></tr>"));
        return $"""
            <!DOCTYPE html>
            <html lang="tr"><head><meta charset="utf-8"></head>
            <body style="font-family:Arial,sans-serif;font-size:16px;color:#080402;max-width:560px;margin:0 auto;padding:24px">
            <h1 style="font-size:20px">{E(subject)}</h1>
            <p>Merhaba {E(name)},</p>
            <p>{E(intro)}</p>
            <table style="border-collapse:collapse">{table}</table>
            <p style="font-size:13px;color:#555;margin-top:24px">Bu e-posta Otopark Sistemi hesabınızdaki bir işlem nedeniyle otomatik gönderildi.</p>
            </body></html>
            """;
    }
}

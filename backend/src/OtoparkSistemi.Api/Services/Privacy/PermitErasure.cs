using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// KVKK: engelli izni kaydındaki kişisel veriyi (plaka, ad, belge numarası, not, hesap bağlantısı) geri alınamaz
/// biçimde siler. Engelli izni sağlık verisi içerdiği için izin bittiğinde saklanmasını gerektiren bir neden kalmaz.
/// </summary>
public static class PermitErasure
{
    /// <summary>
    /// Verilen izinleri siler; bekleyen başvuru önce iptal edilir. Geçerli izin buraya gelmeden önce yöneticinin açık
    /// kararıyla iptal edilmiş olmalıdır (bkz. <see cref="PersonalDataErasure"/>).
    /// </summary>
    public static void CloseAndErase(IEnumerable<DisabledPermit> permits, DateTime now, string? by)
    {
        foreach (var p in permits)
        {
            if (p.Status == PermitStatus.Pending)
            {
                p.Status = PermitStatus.Revoked;
                p.ReviewedAt = now;
                p.ReviewedBy = by;
            }
            p.Plate = PlateAnonymizer.NewToken();
            p.HolderName = SubscriptionErasure.ErasedHolderName;
            p.DocumentNo = null;
            p.Note = null;
            p.UserId = null;
            p.User = null;
        }
    }
}

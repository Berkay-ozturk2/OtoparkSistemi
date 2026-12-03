namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Plakanın saklama süresi sonunda nasıl anonimleştirileceği.
/// <list type="bullet">
/// <item><b>Hmac</b>: gizli anahtarlı HMAC-SHA256 takma adı ("HMAC:…"). Aynı plaka aynı takma adı alır; anahtar
/// olmadan geri bulunamaz ve eşleştirilemez. Anahtar silinirse takma adlar kalıcı olarak bağlantısız hâle gelir.</item>
/// <item><b>Delete</b>: plaka tamamen silinir, yerine her kayıtta farklı rastgele bir belirteç ("ANON:…") yazılır.
/// Kayıtlar arasında eşleştirme gerekmiyorsa bu kip seçilir.</item>
/// </list>
/// </summary>
public enum PlateAnonymizationMode
{
    Hmac,
    Delete
}

/// <summary>appsettings "Privacy" bölümü. Anahtar depoda ve veritabanında TUTULMAZ (ortam değişkeni / user-secrets).</summary>
public sealed class PrivacyOptions
{
    public const string SectionName = "Privacy";

    /// <summary>
    /// HMAC anahtarı (en az 32 bayt). "base64:" ön ekiyle Base64 olarak da verilebilir.
    /// Ortam değişkeni: <c>Privacy__PlateHmacKey</c>. Boşsa her açılışta rastgele geçici anahtar üretilir.
    /// </summary>
    public string? PlateHmacKey { get; set; }

    public PlateAnonymizationMode Mode { get; set; } = PlateAnonymizationMode.Hmac;
}

/// <summary>appsettings "DifferentialPrivacy" bölümü: yayımlanan istatistiklerin gürültü ayarları.</summary>
public sealed class DifferentialPrivacyOptions
{
    public const string SectionName = "DifferentialPrivacy";

    /// <summary>false ise yeni yayın üretilmez (yayımlanmış olanlar okunmaya devam eder).</summary>
    public bool Enabled { get; set; } = true;

    /// <summary>
    /// Mahremiyet bütçesi ε (bir günlük yayının tamamı için, tüm otoparklar × 24 saat).
    /// Ondalık olarak verilir (en çok 6 basamak) ve örnekleyiciye kesin kesir olarak aktarılır.
    /// Seçim gerekçesi: docs/MAHREMIYET.md §5.
    /// </summary>
    public decimal Epsilon { get; set; } = 1.0m;

    /// <summary>Katkı sınırı k: bir plaka günde en çok k giriş olarak sayılır (tüm otoparklar toplamında).</summary>
    public int ContributionBound { get; set; } = 2;

    /// <summary>İlk çalıştırmada geriye doğru en çok kaç günlük yayın üretileceği.</summary>
    public int BackfillDays { get; set; } = 30;

    /// <summary>Gün bittikten sonra yayından önce beklenecek süre (dakika).</summary>
    public int PublishDelayMinutes { get; set; } = 15;

    /// <summary>Ayarları doğrular; hatalıysa açıklayıcı istisna fırlatır (uygulama açılışında çağrılır).</summary>
    public void Validate()
    {
        if (Epsilon <= 0m || Epsilon > 10m)
            throw new InvalidOperationException("DifferentialPrivacy:Epsilon 0 ile 10 arasında olmalıdır (0 hariç).");
        if (DiscreteLaplaceSampler.DecimalPlaces(Epsilon) > 6)
            throw new InvalidOperationException("DifferentialPrivacy:Epsilon en çok 6 ondalık basamak içerebilir.");
        if (ContributionBound is < 1 or > 24)
            throw new InvalidOperationException("DifferentialPrivacy:ContributionBound 1 ile 24 arasında olmalıdır.");
        if (BackfillDays is < 0 or > 3650)
            throw new InvalidOperationException("DifferentialPrivacy:BackfillDays 0 ile 3650 arasında olmalıdır.");
        if (PublishDelayMinutes is < 0 or > 24 * 60)
            throw new InvalidOperationException("DifferentialPrivacy:PublishDelayMinutes 0 ile 1440 arasında olmalıdır.");
    }
}

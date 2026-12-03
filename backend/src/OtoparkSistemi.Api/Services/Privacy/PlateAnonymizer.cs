using System.Security.Cryptography;
using System.Text;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// KVKK: plakayı geri döndürülemez biçimde anonimleştirir.
///
/// Eski yöntem (anahtarsız SHA-256, "HASH:…") Türk plaka uzayı küçük olduğu için kaba kuvvetle saniyeler içinde
/// geri bulunabiliyordu. Bu sınıf iki güvenli yöntem sunar:
/// <list type="bullet">
/// <item><see cref="Pseudonymize"/>: gizli anahtarlı HMAC-SHA256 → "HMAC:" + 24 onaltılık hane (96 bit).
/// Anahtar depoda ve veritabanında tutulmadığı için veritabanı kopyasını ele geçiren biri plakayı deneyerek
/// bulamaz. Aynı plaka aynı takma adı aldığından istatistikte eşleştirme (ör. katkı sınırı) yapılabilir.</item>
/// <item><see cref="Erase"/>: plakayı tamamen siler, yerine kriptografik rastgele belirteç ("ANON:…") koyar.
/// Hiçbir anahtarla geri bulunamaz ve kayıtlar birbirine bağlanamaz.</item>
/// </list>
/// Takma ad 32 karakterlik plaka sütunlarına sığar ("HMAC:" + 24 = 29 karakter).
/// </summary>
public sealed class PlateAnonymizer
{
    public const int MinKeyBytes = 32;
    private const int DigestHexLength = 24;
    private const string KeyBase64Prefix = "base64:";

    private readonly byte[] _key;

    public PlateAnonymizationMode Mode { get; }

    /// <summary>true: anahtar yapılandırılmamış, bu süreç için rastgele üretildi (yeniden başlatınca değişir).</summary>
    public bool KeyIsEphemeral { get; }

    public PlateAnonymizer(byte[] key, PlateAnonymizationMode mode = PlateAnonymizationMode.Hmac, bool keyIsEphemeral = false)
    {
        ArgumentNullException.ThrowIfNull(key);
        if (key.Length < MinKeyBytes)
            throw new ArgumentException($"HMAC anahtarı en az {MinKeyBytes} bayt olmalıdır.", nameof(key));
        _key = (byte[])key.Clone();
        Mode = mode;
        KeyIsEphemeral = keyIsEphemeral;
    }

    /// <summary>Yapılandırmadan oluşturur. Anahtar yoksa geçici rastgele anahtar üretir ve uyarı yazar.</summary>
    public static PlateAnonymizer FromOptions(PrivacyOptions options, ILogger? logger = null)
    {
        ArgumentNullException.ThrowIfNull(options);
        if (string.IsNullOrWhiteSpace(options.PlateHmacKey))
        {
            logger?.LogWarning(
                "Privacy:PlateHmacKey tanımlı değil. Bu çalıştırma için RASTGELE geçici anahtar üretildi: " +
                "anonimleştirme güvenlidir ancak takma adlar yeniden başlatmalar arasında eşleşmez. " +
                "Kalıcı anahtar için ortam değişkeni Privacy__PlateHmacKey veya 'dotnet user-secrets' kullanın.");
            return new PlateAnonymizer(RandomNumberGenerator.GetBytes(MinKeyBytes), options.Mode, keyIsEphemeral: true);
        }

        var key = DecodeKey(options.PlateHmacKey.Trim());
        if (key.Length < MinKeyBytes)
            throw new InvalidOperationException($"Privacy:PlateHmacKey en az {MinKeyBytes} bayt olmalıdır.");
        return new PlateAnonymizer(key, options.Mode);
    }

    private static byte[] DecodeKey(string value)
    {
        if (!value.StartsWith(KeyBase64Prefix, StringComparison.OrdinalIgnoreCase))
            return Encoding.UTF8.GetBytes(value);
        try
        {
            return Convert.FromBase64String(value.Substring(KeyBase64Prefix.Length));
        }
        catch (FormatException)
        {
            throw new InvalidOperationException("Privacy:PlateHmacKey 'base64:' ön ekinden sonra geçerli Base64 içermelidir.");
        }
    }

    /// <summary>Yapılandırılan kipe göre anonimleştirir (Hmac → takma ad, Delete → rastgele belirteç).</summary>
    public string Anonymize(string plate) =>
        Mode == PlateAnonymizationMode.Delete ? Erase(plate) : Pseudonymize(plate);

    /// <summary>
    /// Gizli anahtarlı takma ad. Zaten anonim olan HMAC/ANON değerleri olduğu gibi döner; eski "HASH:" değeri
    /// (geri çözülebilir olduğu için) rastgele belirteçle değiştirilir. Boş değer boş kalır.
    /// </summary>
    public string Pseudonymize(string plate)
    {
        if (string.IsNullOrEmpty(plate)) return plate ?? string.Empty;
        if (PlateHelper.IsLegacyHash(plate)) return NewToken();
        return PlateHelper.IsAnonymized(plate) ? plate : Hmac(plate);
    }

    /// <summary>Plakayı tamamen siler: yerine eşsiz rastgele belirteç ("ANON:…"). Boş değer boş kalır.</summary>
    public string Erase(string plate)
    {
        if (string.IsNullOrEmpty(plate)) return plate ?? string.Empty;
        if (plate.StartsWith(PlateHelper.TokenPrefix, StringComparison.Ordinal)) return plate;
        return NewToken();
    }

    /// <summary>Kriptografik rastgele belirteç: "ANON:" + 24 onaltılık hane (96 bit).</summary>
    public static string NewToken() =>
        PlateHelper.TokenPrefix + Convert.ToHexString(RandomNumberGenerator.GetBytes(DigestHexLength / 2));

    /// <summary>
    /// İstatistikte "aynı araç" gruplaması için anahtar: açık plaka kendi HMAC takma adına çevrilir, anonim değerler
    /// olduğu gibi kullanılır. Böylece aynı aracın açık ve takma adlı kayıtları aynı grupta toplanır.
    /// </summary>
    public string LinkKey(string plate)
    {
        if (string.IsNullOrEmpty(plate)) return string.Empty;
        return PlateHelper.IsAnonymized(plate) ? plate : Hmac(plate);
    }

    private string Hmac(string plate)
    {
        var normalized = PlateHelper.Normalize(plate);
        var input = normalized.Length > 0 ? normalized : plate.Trim();
        var digest = HMACSHA256.HashData(_key, Encoding.UTF8.GetBytes(input));
        return PlateHelper.HmacPrefix + Convert.ToHexString(digest).Substring(0, DigestHexLength);
    }
}

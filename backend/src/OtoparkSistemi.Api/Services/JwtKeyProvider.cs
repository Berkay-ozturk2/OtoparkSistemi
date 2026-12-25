using System.Security.Cryptography;
using System.Text;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// JWT imza anahtarını belirler. Jwt:Key verilmişse o kullanılır. Verilmemişse (ya da eskiden depoda duran, herkesin
/// bildiği anahtar verilmişse) bu kuruluma özel rastgele anahtar bir kez üretilir ve depoya girmeyen yerel dosyada saklanır;
/// böylece yeniden başlatmada oturumlar kapanmaz.
/// </summary>
public static class JwtKeyProvider
{
    public const string FileName = "jwt-anahtari.local";
    public const int MinBytes = 32;

    /// <summary>Eski sürümlerde appsettings.json içinde herkese açık olan anahtar: hiçbir koşulda kabul edilmez.</summary>
    public const string RevokedDefaultKey = "OtoparkSistemi-Gelistirme-Anahtari-2026-Degistirin-0123456789";

    /// <returns>Anahtar ve (varsa) günlüğe yazılacak uyarı.</returns>
    public static (string Key, string? Warning) Resolve(string? configured, string directory)
    {
        if (!string.IsNullOrWhiteSpace(configured) && configured != RevokedDefaultKey)
        {
            if (Encoding.UTF8.GetByteCount(configured) < MinBytes)
                throw new InvalidOperationException($"Jwt:Key en az {MinBytes} bayt olmalıdır.");
            return (configured, null);
        }

        var reason = configured == RevokedDefaultKey
            ? "Jwt:Key depoda herkese açık olan eski anahtar; kullanılmadı."
            : "Jwt:Key tanımlı değil.";
        var path = Path.Combine(directory, FileName);
        try
        {
            if (File.Exists(path) && File.ReadAllText(path).Trim() is var saved && Encoding.UTF8.GetByteCount(saved) >= MinBytes)
                return (saved, $"{reason} Bu kuruluma özel yerel anahtar kullanılıyor ({FileName}). Yayında Jwt__Key ortam değişkenini tanımlayın.");
            var key = NewKey();
            File.WriteAllText(path, key);
            return (key, $"{reason} Bu kuruluma özel yeni anahtar üretildi ({FileName}). Yayında Jwt__Key ortam değişkenini tanımlayın.");
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            return (NewKey(), $"{reason} Yerel anahtar dosyası kullanılamadı; geçici anahtar üretildi, yeniden başlatınca oturumlar kapanır.");
        }
    }

    private static string NewKey() => Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
}

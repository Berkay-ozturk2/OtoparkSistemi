namespace OtoparkSistemi.Api.Middleware;

/// <summary>
/// İstek sınırı politika adları. Ayarlar appsettings.json → "RateLimiting" bölümünden okunur.
/// </summary>
public static class RateLimitPolicies
{
    /// <summary>
    /// Girişsiz plaka sorguları (GET /api/parking/locate/{plate} ve GET /api/payments/quote/{plate}). Yanıtlar aracın
    /// içeride olup olmadığını ve giriş saatini içerdiği için (KVKK) plaka taramasını zorlaştırmak amacıyla istemci IP'si
    /// başına sınırlandırılır. İki uç aynı sayacı paylaşır: biri dolunca diğerinden taramaya devam edilemez.
    /// </summary>
    public const string PlateLookup = "plate-lookup";

    /// <summary>Girişsiz yönlendirme kaydı (POST /api/mobility/guidance): sahte kayıtla CO2 tahminini şişirmeyi zorlaştırır.</summary>
    public const string Guidance = "guidance";

    /// <summary>
    /// Giriş ve kayıt (POST /api/auth/login, /api/auth/register): parola denemelerini istemci IP'si başına sınırlar.
    /// Aynı hesaba farklı IP'lerden yapılan denemeleri ayrıca <c>LoginThrottle</c> (hesap başına) durdurur.
    /// </summary>
    public const string Login = "login";
}

/// <summary>Sabit pencereli istek sınırı ayarları.</summary>
public sealed class FixedWindowLimitOptions
{
    /// <summary>Pencere başına izin verilen istek sayısı.</summary>
    public int PermitLimit { get; set; } = 10;

    /// <summary>Pencere süresi (saniye).</summary>
    public int WindowSeconds { get; set; } = 60;
}

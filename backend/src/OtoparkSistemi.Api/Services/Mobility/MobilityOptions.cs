namespace OtoparkSistemi.Api.Services;

/// <summary>appsettings "Forecast": doluluk tahmin servisi (forecast-service, FastAPI) bağlantısı.</summary>
public sealed class ForecastOptions
{
    public const string SectionName = "Forecast";

    /// <summary>false ise servis hiç çağrılmaz; tahmin yerine anlık boş sayısı döner.</summary>
    public bool Enabled { get; set; } = true;

    public string BaseUrl { get; set; } = "http://localhost:8100";

    /// <summary>İstek zaman aşımı (saniye). Yol tarifi ekranı beklememeli.</summary>
    public double TimeoutSeconds { get; set; } = 3;

    /// <summary>Servis yanıt vermezse bu süre boyunca yeniden denenmez (saniye).</summary>
    public int RetryAfterSeconds { get; set; } = 30;

    /// <summary>Servise gönderilen geçmiş (gün). "Geçen haftanın aynı saati" için en az 8 gün.</summary>
    public int HistoryDays { get; set; } = 8;

    /// <summary>Türkiye saati farkı (dakika). Model saat/gün/tatil özelliklerini yerel saate göre hesaplar.</summary>
    public int UtcOffsetMinutes { get; set; } = 180;
}

/// <summary>appsettings "Mobility": doluluk gözlemi kaydı ve tahmini CO2 hesabının varsayımları.</summary>
public sealed class MobilityOptions
{
    public const string SectionName = "Mobility";

    /// <summary>Doluluk gözlemi kayıt aralığı (dakika).</summary>
    public int ObservationIntervalMinutes { get; set; } = 15;

    /// <summary>Gözlemler bu süreden sonra silinir (gün). Yalnızca otopark düzeyinde sayıdır.</summary>
    public int ObservationRetentionDays { get; set; } = 180;

    public ImpactAssumptions Impact { get; set; } = new();
}

/// <summary>
/// Tahmini etki varsayımları. ÖLÇÜLMÜŞ DEĞİLDİR: ekranda ve raporda "tahmini" olarak gösterilir.
/// Kaynaklar ve gerekçe: docs/AKILLI_ULASIM.md §6.
/// </summary>
public sealed class ImpactAssumptions
{
    /// <summary>
    /// Dolu otoparkta yer ararken geçen ve yönlendirmeyle önlenen süre (dakika). Literatürde bölgeye göre
    /// birkaç saniyeden ~8 dakikaya kadar değişir; tutucu varsayılan 3 dk.
    /// </summary>
    public double AvoidedSearchMinutes { get; set; } = 3;

    /// <summary>Yer arama sürüşünde ortalama hız (km/sa).</summary>
    public double CruisingSpeedKmh { get; set; } = 15;

    /// <summary>Binek araç CO2 emisyonu (g/km). Varsayılan: Avrupa'da 2024 yeni araç ortalaması (laboratuvar, WLTP).</summary>
    public double EmissionGramsPerKm { get; set; } = 107;

    /// <summary>1 litre benzinin yanmasıyla oluşan CO2 (kg).</summary>
    public double Co2KgPerLiter { get; set; } = 2.31;

    /// <summary>Varışta tahmini boş yer bu sayıya eşit ya da altındaysa otopark "dolu" kabul edilir.</summary>
    public int FullThresholdFree { get; set; } = 0;
}

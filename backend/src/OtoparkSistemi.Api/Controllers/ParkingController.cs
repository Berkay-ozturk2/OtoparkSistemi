using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Middleware;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.Controllers;

/// <summary>
/// Herkese açık otopark listesi, kroki, doluluk, öneri, araç bulma ve tarife uç noktaları.
/// lot parametresi verilmezse varsayılan otopark (GAZI) kullanılır; bilinmeyen kod → 404 "Otopark bulunamadı".
/// </summary>
[ApiController]
[Route("api/parking")]
[AllowAnonymous]
public class ParkingController(ParkingService parking) : ControllerBase
{
    /// <summary>Aktif otoparklar ve doluluk özetleri (freeSlots = normal araçlar için boş).</summary>
    [HttpGet("lots")]
    public async Task<ActionResult<List<LotSummaryDto>>> Lots(CancellationToken ct) =>
        Ok(await parking.GetLotsAsync(includeInactive: false, ct));

    /// <summary>Krokiyi çizmek için tek çağrı: otopark + bölgeler + cepler.</summary>
    [HttpGet("lots/{code}/layout")]
    public async Task<ActionResult<LotLayoutDto>> Layout(string code, CancellationToken ct) =>
        Ok(await parking.GetLayoutAsync(code, ct));

    [HttpGet("summary")]
    public async Task<ActionResult<SummaryDto>> Summary([FromQuery] string? lot, CancellationToken ct) =>
        Ok(await parking.GetSummaryAsync(lot, ct));

    [HttpGet("zones")]
    public async Task<ActionResult<List<ZoneDto>>> Zones([FromQuery] string? lot, CancellationToken ct) =>
        Ok(await parking.GetZonesAsync(lot, ct));

    [HttpGet("slots")]
    public async Task<ActionResult<List<SlotDto>>> Slots([FromQuery] string? lot, CancellationToken ct) =>
        Ok(await parking.GetSlotsAsync(lot, ct));

    /// <summary>disabled=true: engelli izinli sürücüye engelli cep önerilir; aksi hâlde asla engelli cep önerilmez.</summary>
    [HttpGet("recommendation")]
    public async Task<ActionResult<RecommendationDto>> Recommendation([FromQuery] string? lot, [FromQuery] bool disabled = false, CancellationToken ct = default) =>
        Ok(await parking.GetRecommendationAsync(lot, disabled, ct));

    /// <summary>
    /// Otopark parametresi gerekmez; aktif oturum hangi otoparktaysa o döner.
    /// Girişsiz olduğu için IP başına istek sınırı uygulanır (aşılırsa 429).
    /// </summary>
    [HttpGet("locate/{plate}")]
    [EnableRateLimiting(RateLimitPolicies.PlateLookup)]
    public async Task<ActionResult<LocateDto>> Locate(string plate, CancellationToken ct) =>
        Ok(await parking.LocateAsync(plate, ct));

    [HttpGet("tariffs")]
    public async Task<ActionResult<List<TariffDto>>> Tariffs(CancellationToken ct) =>
        Ok(await parking.GetActiveTariffsAsync(ct));

    /// <summary>Ücretsiz süre, ödeme sonrası çıkış süresi ve günlük tavan (yönetici ayarlarından).</summary>
    [HttpGet("fee-rules")]
    public async Task<ActionResult<FeeRulesDto>> FeeRules(CancellationToken ct) =>
        Ok(await parking.GetFeeRulesAsync(ct));

    /// <summary>
    /// Konu 1: varış anındaki boş yer tahmini (minutes: 0–180, varsayılan 30). Tahmin servisi kapalıysa anlık boş
    /// sayısı döner (method = "anlik"). predictedFree normal araçlar içindir; predictedFreeLow/High %80 aralık.
    /// </summary>
    [HttpGet("lots/{code}/forecast")]
    public async Task<ActionResult<ForecastDto>> Forecast(string code, [FromServices] ForecastService forecasts,
        [FromQuery] int minutes = 30, CancellationToken ct = default) =>
        Ok(await forecasts.GetForecastAsync(code, minutes, ct));

    /// <summary>Tüm etkin otoparklar için aynı ufukta tahmin.</summary>
    [HttpGet("forecast")]
    public async Task<ActionResult<List<ForecastDto>>> ForecastAll([FromServices] ForecastService forecasts,
        [FromQuery] int minutes = 30, CancellationToken ct = default) =>
        Ok(await forecasts.GetAllForecastsAsync(minutes, ct));
}

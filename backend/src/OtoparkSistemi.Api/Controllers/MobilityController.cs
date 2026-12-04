using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Middleware;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.Controllers;

/// <summary>
/// Konu 1 — Akıllı ulaşım (herkese açık): otopark doluluk görünümü (geçmiş + tahmin + tipik gün), tahmin modelinin
/// doğruluk bilgisi, yol tarifi ekranının yönlendirme kaydı ve tahmini çevresel etki (CO2) özeti.
/// Hiçbir uç nokta plaka, kullanıcı veya konum döndürmez ya da saklamaz.
/// </summary>
[ApiController]
[Route("api/mobility")]
[AllowAnonymous]
public class MobilityController(ForecastService forecasts, MobilityImpactService impact) : ControllerBase
{
    /// <summary>Otoparkın son 24 saati, 15/30/45/60 dk tahmini (%80 aralıkla) ve son 4 haftanın tipik gün profili.</summary>
    [HttpGet("lots/{code}/outlook")]
    public async Task<ActionResult<LotOutlookDto>> Outlook(string code, CancellationToken ct) =>
        Ok(await forecasts.GetOutlookAsync(code, ct));

    /// <summary>Tahmin modeli: eğitim tarihi, veri kaynağı, zamana göre ayrılmış testte iki basit yöntemle karşılaştırmalı MAE.</summary>
    [HttpGet("model")]
    public async Task<IActionResult> Model(CancellationToken ct)
    {
        var info = await forecasts.GetModelInfoAsync(ct);
        return info.HasValue
            ? Ok(info.Value)
            : Ok(new { available = false, state = "servis-kapali", message = "Tahmin servisine ulaşılamadı (forecast-service, port 8100)." });
    }

    /// <summary>Son `days` günün tahmini etki özeti (varsayılan 30, en çok 365).</summary>
    [HttpGet("impact")]
    public async Task<ActionResult<ImpactSummaryDto>> Impact([FromQuery] int days = 30, CancellationToken ct = default) =>
        Ok(await impact.GetSummaryAsync(days, ct));

    /// <summary>Yol tarifi ekranı: sürücünün seçtiği otopark ve en yakın otoparkın varıştaki tahmini (kişisel veri yok).</summary>
    [HttpPost("guidance")]
    [EnableRateLimiting(RateLimitPolicies.Guidance)]
    public async Task<ActionResult<GuidanceResultDto>> Guidance([FromBody] GuidanceRequest request, CancellationToken ct) =>
        Ok(await impact.RecordAsync(request, ct));
}

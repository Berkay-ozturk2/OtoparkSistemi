using System.Globalization;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.Controllers;

/// <summary>
/// Herkese açık veri (giriş gerekmez). Yalnızca toplu ve diferansiyel mahremiyet gürültüsü eklenmiş sayılar döner;
/// plaka, oturum veya kişi düzeyinde hiçbir alan içermez. Değerler önceden üretilip saklanmıştır: aynı sorgu her
/// zaman aynı sonucu verir, tekrar sorgulamak gürültüyü inceltmez.
/// </summary>
[ApiController]
[Route("api/open")]
[AllowAnonymous]
public class OpenDataController(DpReleaseService releases) : ControllerBase
{
    /// <summary>
    /// Konu 1 açık veri: otoparkların ANLIK toplu doluluğu (plaka, oturum, kişi yok). Geçmiş istatistikler
    /// diferansiyel mahremiyetle /api/open/entries/hourly üzerinden yayımlanır.
    /// </summary>
    [HttpGet("occupancy")]
    public async Task<ActionResult<OpenOccupancyResponse>> Occupancy([FromServices] ParkingService parking, CancellationToken ct)
    {
        var lots = await parking.GetLotsAsync(includeInactive: false, ct);
        var items = lots.Select(l =>
        {
            var occupied = (int)Math.Round(l.OccupancyRate * l.TotalSlots, MidpointRounding.AwayFromZero);
            return new OpenLotOccupancyDto(l.Code, l.Name, l.TotalSlots, occupied, l.FreeSlots, l.OccupancyRate, l.Latitude, l.Longitude,
                l.EvTotal, l.EvFree);
        }).ToList();
        return Ok(new OpenOccupancyResponse(parking.UtcNow,
            "Anlık toplu sayılardır (free: normal araçlar için boş yer; evTotal/evFree: elektrikli araç şarj yerleri). " +
            "Geçmiş saatlik girişler: /api/open/entries/hourly (diferansiyel mahremiyetli).",
            items));
    }

    /// <summary>
    /// Otopark başına saatlik giriş sayıları (Türkiye saati). from/to "yyyy-MM-dd"; verilmezse son 30 gün.
    /// lot verilmezse tüm otoparklar. En çok 366 günlük aralık.
    /// </summary>
    [HttpGet("entries/hourly")]
    public async Task<ActionResult<OpenHourlyEntriesResponse>> HourlyEntries(
        [FromQuery] string? lot, [FromQuery] string? from, [FromQuery] string? to, CancellationToken ct) =>
        Ok(await releases.GetPublishedAsync(lot, ParseDate(from, nameof(from)), ParseDate(to, nameof(to)), ct));

    private static DateTime? ParseDate(string? value, string name)
    {
        if (string.IsNullOrWhiteSpace(value)) return null;
        if (DateTime.TryParseExact(value.Trim(), "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out var d))
            return d;
        throw AppException.BadRequest($"'{name}' tarihi yyyy-MM-dd biçiminde olmalıdır.");
    }
}

/// <summary>Yönetici: anonimleştirme durumu, eski özetlerin temizlenmesi ve diferansiyel mahremiyet yayını.</summary>
[ApiController]
[Route("api/admin/privacy")]
[Authorize(Roles = "Admin")]
public class AdminPrivacyController(
    AppDbContext db,
    PlateAnonymizer anonymizer,
    DpReleaseService releases,
    IOptions<DifferentialPrivacyOptions> dpOptions,
    AuditService audit) : ControllerBase
{
    [HttpGet("status")]
    public async Task<ActionResult<PrivacyStatusDto>> Status(CancellationToken ct)
    {
        var legacy = PlateHelper.LegacyHashPrefix;
        var hmac = PlateHelper.HmacPrefix;
        var token = PlateHelper.TokenPrefix;

        async Task<int> CountPrefixAsync(string prefix) =>
            await db.ParkingSessions.CountAsync(s => s.Plate.StartsWith(prefix), ct)
            + await db.GateEvents.CountAsync(e => e.Plate.StartsWith(prefix), ct)
            + await db.PlateReviews.CountAsync(r => r.PlateRead.StartsWith(prefix), ct)
            + await db.Reservations.CountAsync(r => r.Plate.StartsWith(prefix), ct);

        var o = dpOptions.Value;
        var (days, last) = await releases.GetPublicationStatsAsync(ct);
        return Ok(new PrivacyStatusDto(
            anonymizer.Mode.ToString(),
            !anonymizer.KeyIsEphemeral,
            anonymizer.KeyIsEphemeral,
            await CountPrefixAsync(legacy),
            await CountPrefixAsync(hmac),
            await CountPrefixAsync(token),
            o.Enabled,
            (double)o.Epsilon,
            o.ContributionBound,
            releases.NoiseScale,
            DiscreteLaplaceSampler.ExpectedAbsoluteError(releases.NoiseScale),
            days,
            last,
            DpReleaseService.ProtectedUnitName,
            DpReleaseService.MechanismName));
    }

    /// <summary>Eski anahtarsız "HASH:" değerlerini rastgele belirteçle değiştirir, denetim kayıtlarındaki plakaları maskeler.</summary>
    [HttpPost("legacy-migration")]
    public async Task<ActionResult<LegacyMigrationResultDto>> MigrateLegacy(CancellationToken ct)
    {
        var result = await PrivacyMaintenance.MigrateLegacyAsync(db, ct);
        var message = $"{result.TokenizedPlates} eski özet rastgele belirteçle değiştirildi, {result.MaskedAuditLogs} denetim kaydı maskelendi.";
        await audit.LogAsync("Eski plaka özetleri temizlendi", message, ct: ct);
        return Ok(new LegacyMigrationResultDto(result.TokenizedPlates, result.MaskedAuditLogs, message));
    }

    /// <summary>Tamamlanmış, yayımlanmamış günleri yayımlar. Yayımlanmış günler yeniden üretilmez.</summary>
    [HttpPost("dp-releases/publish")]
    public async Task<ActionResult<DpPublishResultDto>> Publish(CancellationToken ct)
    {
        var result = await releases.PublishPendingAsync(ct);
        if (result.PublishedDays > 0)
            await audit.LogAsync("Diferansiyel mahremiyet yayını", result.Message, ct: ct);
        return Ok(new DpPublishResultDto(result.PublishedDays, result.Dates, result.Message));
    }
}

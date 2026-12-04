using System.Globalization;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

/// <summary>Yönlendirme kayıtlarından hesaplanan ham toplamlar.</summary>
public record ImpactTotals(int GuidedTrips, int RedirectedTrips, double DetourKm, double AvoidedSearchKm, double NetKm,
    double Co2Kg, double FuelLiters, double SearchMinutesAvoided);

/// <summary>
/// Akıllı yönlendirmenin TAHMİNİ çevresel etkisi. Ölçülmüş değildir; her sonuç varsayımlarıyla birlikte döner.
///
/// Yöntem (docs/AKILLI_ULASIM.md §6): Yol tarifi ekranında en yakın otopark varışta dolu tahmin edilip sürücü boş yer
/// beklenen başka bir otoparka yöneldiğinde ("yönlendirme"), dolu otopark çevresinde yer arama sürüşü önlenmiş sayılır:
///     önlenen km  = yönlendirme sayısı × (arama süresi / 60 × arama hızı)
///     ek yol (km) = yönlendirmelerdeki ek mesafe toplamı (seçilen otopark en yakına göre ne kadar uzaksa)
///     net km      = önlenen km − ek yol
///     CO2 (kg)    = net km × emisyon (g/km) / 1000;   yakıt (L) = CO2 / (kg CO2 / L)
/// Net km negatifse sonuç da negatif gösterilir (yönlendirme fazladan yol yaptırmıştır).
/// </summary>
public sealed class MobilityImpactService(AppDbContext db, IOptions<MobilityOptions> options, TimeProvider clock)
{
    public const int MaxDays = 365;
    public const int MaxDetourMeters = 50_000;

    public static readonly List<string> Sources =
    [
        "Emisyon: EEA, Avrupa'da 2024'te kaydedilen yeni binek araçların ortalaması ≈ 106,8 g CO2/km (laboratuvar/WLTP). Gerçek kullanım ve eski araçlarda daha yüksektir; bu yüzden tutucu bir değerdir.",
        "Yakıt: 1 litre benzin yandığında yaklaşık 2,3 kg CO2 oluşur (U.S. EIA; Natural Resources Canada).",
        "Arama süresi: Shoup'un derlediği kent merkezi çalışmalarında ortalama ≈ 8 dk; başka GPS çalışmalarında çok daha kısa. Tutucu varsayılan 3 dk.",
    ];

    private DateTime Now => clock.GetUtcNow().UtcDateTime;
    private ImpactAssumptions A => options.Value.Impact;

    /// <summary>En yakın otopark varışta dolu tahmin edildi ve sürücü boş yer beklenen başka otoparkı seçti mi?</summary>
    public static bool IsRedirect(string chosen, string nearest, int? nearestPredictedFree, int? chosenPredictedFree, int threshold) =>
        !string.Equals(chosen, nearest, StringComparison.OrdinalIgnoreCase)
        && nearestPredictedFree.HasValue && nearestPredictedFree.Value <= threshold
        && chosenPredictedFree.HasValue && chosenPredictedFree.Value > threshold;

    public static double AvoidedKmPerTrip(ImpactAssumptions a) =>
        Math.Max(0, a.AvoidedSearchMinutes) / 60d * Math.Max(0, a.CruisingSpeedKmh);

    /// <summary>Saf hesap (test edilebilir).</summary>
    public static ImpactTotals Compute(IReadOnlyCollection<GuidanceEvent> events, ImpactAssumptions a)
    {
        var redirected = events.Where(e => e.Redirected).ToList();
        var avoided = redirected.Count * AvoidedKmPerTrip(a);
        var detour = redirected.Sum(e => e.DetourMeters) / 1000d;
        var net = avoided - detour;
        var co2 = net * Math.Max(0, a.EmissionGramsPerKm) / 1000d;
        var fuel = a.Co2KgPerLiter > 0 ? co2 / a.Co2KgPerLiter : 0d;
        return new ImpactTotals(events.Count, redirected.Count, Math.Round(detour, 3), Math.Round(avoided, 3),
            Math.Round(net, 3), Math.Round(co2, 3), Math.Round(fuel, 3), redirected.Count * Math.Max(0, a.AvoidedSearchMinutes));
    }

    /// <summary>Yol tarifi ekranından gelen yönlendirme kaydı (kişisel veri içermez).</summary>
    public async Task<GuidanceResultDto> RecordAsync(GuidanceRequest r, CancellationToken ct = default)
    {
        var chosen = (r.ChosenLotCode ?? string.Empty).Trim().ToUpperInvariant();
        var nearest = string.IsNullOrWhiteSpace(r.NearestLotCode) ? chosen : r.NearestLotCode.Trim().ToUpperInvariant();
        if (chosen.Length == 0) throw AppException.BadRequest("Seçilen otopark (chosenLotCode) zorunludur.");
        var codes = new[] { chosen, nearest }.Distinct().ToList();
        var known = await db.ParkingLots.AsNoTracking().CountAsync(l => codes.Contains(l.Code), ct);
        if (known != codes.Count) throw AppException.BadRequest("Bilinmeyen otopark kodu.");

        var chosenDist = Math.Clamp(r.ChosenDistanceMeters ?? 0, 0, 200_000);
        var nearestDist = Math.Clamp(r.NearestDistanceMeters ?? chosenDist, 0, 200_000);
        var detour = (int)Math.Min(MaxDetourMeters, Math.Round(Math.Max(0, chosenDist - nearestDist) / 100d) * 100);
        int? Clamp(int? v) => v.HasValue ? Math.Clamp(v.Value, 0, 100_000) : null;
        var nearestFree = Clamp(r.NearestPredictedFree);
        var chosenFree = Clamp(r.ChosenPredictedFree);
        var redirected = IsRedirect(chosen, nearest, nearestFree, chosenFree, A.FullThresholdFree);

        var now = Now;
        var quarter = TimeSpan.FromMinutes(15).Ticks;
        db.GuidanceEvents.Add(new GuidanceEvent
        {
            CreatedAt = new DateTime(now.Ticks - now.Ticks % quarter, DateTimeKind.Utc),
            ChosenLotCode = chosen,
            NearestLotCode = nearest,
            NearestPredictedFree = nearestFree,
            ChosenPredictedFree = chosenFree,
            DetourMeters = chosen == nearest ? 0 : detour,
            EtaMinutes = Math.Clamp(r.EtaMinutes ?? 0, 0, 240),
            Method = (r.Method ?? string.Empty).Trim() is { Length: > 0 } m ? m[..Math.Min(20, m.Length)] : "bilinmiyor",
            Redirected = redirected,
            IsSample = false
        });
        await db.SaveChangesAsync(ct);
        return new GuidanceResultDto(true, redirected);
    }

    /// <summary>Son `days` günün tahmini etki özeti, günlük seri ve otopark dağılımı.</summary>
    public async Task<ImpactSummaryDto> GetSummaryAsync(int days, CancellationToken ct = default)
    {
        days = Math.Clamp(days, 1, MaxDays);
        var now = Now;
        var todayLocal = TurkeyTime.ToLocal(now).Date;
        var firstDay = todayLocal.AddDays(-(days - 1));
        var from = TurkeyTime.ToUtc(firstDay);
        var events = await db.GuidanceEvents.AsNoTracking()
            .Where(e => e.CreatedAt >= from && e.CreatedAt <= now)
            .ToListAsync(ct);
        var a = A;
        var totals = Compute(events, a);

        var byDay = events.GroupBy(e => TurkeyTime.ToLocal(e.CreatedAt).Date).ToDictionary(g => g.Key, g => g.ToList());
        var daily = new List<ImpactDailyDto>(days);
        for (var d = firstDay; d <= todayLocal; d = d.AddDays(1))
        {
            var list = byDay.TryGetValue(d, out var l) ? l : new List<GuidanceEvent>();
            var t = Compute(list, a);
            daily.Add(new ImpactDailyDto(d.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture), t.GuidedTrips,
                t.RedirectedTrips, t.NetKm, t.Co2Kg));
        }

        var names = await db.ParkingLots.AsNoTracking().ToDictionaryAsync(l => l.Code, l => l.Name, ct);
        var redirected = events.Where(e => e.Redirected).ToList();
        var byLot = names.Keys
            .Select(code => new ImpactLotDto(code, names[code],
                redirected.Count(e => e.ChosenLotCode == code),
                redirected.Count(e => e.NearestLotCode == code)))
            .Where(x => x.RedirectedTo > 0 || x.RedirectedFrom > 0)
            .OrderByDescending(x => x.RedirectedTo + x.RedirectedFrom)
            .ToList();

        var assumptions = new ImpactAssumptionsDto(a.AvoidedSearchMinutes, a.CruisingSpeedKmh,
            Math.Round(AvoidedKmPerTrip(a), 3), a.EmissionGramsPerKm, a.Co2KgPerLiter, a.FullThresholdFree, Sources);

        return new ImpactSummaryDto(days, from, now, totals.GuidedTrips, totals.RedirectedTrips, totals.DetourKm,
            totals.AvoidedSearchKm, totals.NetKm, totals.Co2Kg, totals.FuelLiters, totals.SearchMinutesAvoided,
            events.Any(e => e.IsSample), events.Any(e => !e.IsSample), assumptions, daily, byLot,
            "Tahmini değerdir, ölçülmüş emisyon azalması değildir. Hesap, yönlendirme kayıtları ve yukarıdaki varsayımlarla yapılır.");
    }
}

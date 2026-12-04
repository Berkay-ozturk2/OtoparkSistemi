using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

// ---- forecast-service (FastAPI) sözleşmesi: docs/API_SOZLESMESI.md §16.4 ----
internal sealed record ForecastServiceObservation(DateTime Time, double Occupied);

internal sealed record ForecastServiceRequest(
    string LotCode, double Capacity, DateTime Now, int UtcOffsetMinutes, List<int> Minutes, List<ForecastServiceObservation> History);

internal sealed record ForecastServicePrediction(
    int Minutes, DateTime Time, double OccupancyRate, int Occupied, double LowerRate, double UpperRate, bool Extrapolated);

internal sealed record ForecastServiceResponse(
    string LotCode, string Method, string? ModelVersion, string? DataSource, bool IsSyntheticModel,
    List<ForecastServicePrediction> Predictions);

/// <summary>
/// Tahmin servisi yanıt vermediğinde kısa süre yeniden denemeyi engeller (yol tarifi ekranı beklemesin).
/// Tekil (singleton) kaydedilir; ForecastService her istekte yeniden oluşturulur.
/// </summary>
public sealed class ForecastCircuit
{
    private long _downUntilTicks;

    public bool IsOpen(DateTime nowUtc) => nowUtc.Ticks < Interlocked.Read(ref _downUntilTicks);

    public void Trip(DateTime nowUtc, TimeSpan duration) =>
        Interlocked.Exchange(ref _downUntilTicks, (nowUtc + duration).Ticks);

    public void Reset() => Interlocked.Exchange(ref _downUntilTicks, 0);
}

/// <summary>
/// Konu 1: varış anındaki boş yer tahmini. Otoparkın son günlerdeki doluluk gözlemleri (OccupancyObservations)
/// ve anlık durumu tahmin servisine gönderilir; servis kapalıysa ya da hata verirse ANLIK BOŞ YER SAYISI döner
/// (Method = "anlik"). Tahmin edilen doluluk oranı, normal araçlar için boş yer sayısına çevrilir.
/// </summary>
public sealed class ForecastService(
    AppDbContext db,
    ParkingService parking,
    HttpClient http,
    ForecastCircuit circuit,
    IOptions<ForecastOptions> options,
    TimeProvider clock,
    ILogger<ForecastService> logger)
{
    public const int MaxMinutes = 180;
    public const string MethodCurrent = "anlik";
    private static readonly int[] OutlookMinutes = [15, 30, 45, 60];
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    private DateTime Now => clock.GetUtcNow().UtcDateTime;
    private ForecastOptions Options => options.Value;

    private sealed record LotContext(ParkingLot Lot, OccupancySnapshot Snap, List<OccupancyObservation> History, bool IsSample);

    /// <summary>Bir otopark için `minutes` dakika sonrasının tahmini (0–180).</summary>
    public async Task<ForecastDto> GetForecastAsync(string code, int minutes, CancellationToken ct = default)
    {
        var lot = await parking.ResolveLotAsync(code, ct);
        minutes = Math.Clamp(minutes, 0, MaxMinutes);
        var ctx = await LoadContextAsync(lot, ct);
        var response = await CallServiceAsync(ctx, [minutes], ct);
        return ToDto(ctx, minutes, response, await EstimateFee1hAsync(ct));
    }

    /// <summary>Tüm etkin otoparklar için aynı ufukta tahmin.</summary>
    public async Task<List<ForecastDto>> GetAllForecastsAsync(int minutes, CancellationToken ct = default)
    {
        minutes = Math.Clamp(minutes, 0, MaxMinutes);
        var fee = await EstimateFee1hAsync(ct);
        var lots = await db.ParkingLots.AsNoTracking().Where(l => l.IsActive).OrderBy(l => l.Id).ToListAsync(ct);
        var result = new List<ForecastDto>(lots.Count);
        foreach (var lot in lots)
        {
            var ctx = await LoadContextAsync(lot, ct);
            result.Add(ToDto(ctx, minutes, await CallServiceAsync(ctx, [minutes], ct), fee));
        }
        return result;
    }

    /// <summary>Akıllı ulaşım sayfası: son 24 saat + 15/30/45/60 dk tahmin + son 4 haftanın tipik gün profili.</summary>
    public async Task<LotOutlookDto> GetOutlookAsync(string code, CancellationToken ct = default)
    {
        var lot = await parking.ResolveLotAsync(code, ct);
        var ctx = await LoadContextAsync(lot, ct);
        var now = Now;
        var snap = ctx.Snap;
        var response = await CallServiceAsync(ctx, OutlookMinutes.ToList(), ct);

        var dayAgo = now.AddHours(-24);
        var history = ctx.History
            .Where(o => o.ObservedAt >= dayAgo)
            .Select(o => new OutlookPointDto(o.ObservedAt, Rate(o.Occupied, o.Capacity), o.Occupied, o.Free))
            .ToList();
        history.Add(new OutlookPointDto(now, snap.OccupancyRate, snap.Occupied, snap.Free));

        var forecast = response?.Predictions
            .OrderBy(p => p.Minutes)
            .Select(p => new OutlookForecastPointDto(p.Minutes, p.Time, p.OccupancyRate, p.LowerRate, p.UpperRate,
                PredictFree(snap.Free, snap.Occupied, snap.Total, snap.Standard.Total, p.OccupancyRate)))
            .ToList() ?? new List<OutlookForecastPointDto>();

        return new LotOutlookDto(lot.Code, lot.Name, snap.Total, now, history, forecast,
            await TypicalProfileAsync(lot.Id, now, ct),
            response?.Method ?? MethodCurrent, response != null, ctx.IsSample,
            response?.IsSyntheticModel ?? false, response?.DataSource);
    }

    /// <summary>Tahmin servisinin model üst verisi (eğitim tarihi, veri kaynağı, test hataları). Servis kapalıysa null.</summary>
    public async Task<JsonElement?> GetModelInfoAsync(CancellationToken ct = default)
    {
        if (!Options.Enabled || circuit.IsOpen(Now)) return null;
        try
        {
            using var cts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            cts.CancelAfter(Timeout);
            return await http.GetFromJsonAsync<JsonElement>("model", Json, cts.Token);
        }
        catch (Exception ex) when (!ct.IsCancellationRequested && IsTransient(ex))
        {
            Trip(ex);
            return null;
        }
    }

    /// <summary>
    /// Tahmini doluluk oranını normal araçlar için boş yere çevirir: doluluktaki değişim anlık boş sayısından
    /// düşülür ve [0, normal cep sayısı] aralığına sınırlanır (rezervasyon ve engelli cepler anlık hâliyle korunur).
    /// </summary>
    public static int PredictFree(int currentFree, int currentOccupied, int total, int standardTotal, double rate)
    {
        if (total <= 0) return 0;
        var predictedOccupied = (int)Math.Round(Math.Clamp(rate, 0d, 1d) * total, MidpointRounding.AwayFromZero);
        return Math.Clamp(currentFree - (predictedOccupied - currentOccupied), 0, Math.Max(0, standardTotal));
    }

    // ------------------------------------------------------------------ iç işler

    private TimeSpan Timeout => TimeSpan.FromSeconds(Math.Clamp(Options.TimeoutSeconds, 0.5, 30));

    private static double Rate(int occupied, int capacity) => capacity > 0 ? Math.Round(occupied / (double)capacity, 4) : 0d;

    private static bool IsTransient(Exception ex) =>
        ex is HttpRequestException or OperationCanceledException or JsonException or NotSupportedException or InvalidOperationException;

    private void Trip(Exception ex)
    {
        logger.LogWarning("Tahmin servisine ulaşılamadı ({Error}); {Seconds} sn boyunca anlık değer kullanılacak.",
            ex.GetType().Name, Options.RetryAfterSeconds);
        circuit.Trip(Now, TimeSpan.FromSeconds(Math.Max(1, Options.RetryAfterSeconds)));
    }

    private async Task<LotContext> LoadContextAsync(ParkingLot lot, CancellationToken ct)
    {
        var now = Now;
        var snap = await parking.GetLotSnapshotAsync(lot, ct);
        var since = now.AddDays(-Math.Clamp(Options.HistoryDays, 1, 60));
        var lotId = lot.Id;
        var history = await db.OccupancyObservations.AsNoTracking()
            .Where(o => o.LotId == lotId && o.ObservedAt >= since && o.ObservedAt <= now)
            .OrderBy(o => o.ObservedAt)
            .ToListAsync(ct);
        return new LotContext(lot, snap, history, history.Any(h => h.IsSample));
    }

    private async Task<ForecastServiceResponse?> CallServiceAsync(LotContext ctx, List<int> minutes, CancellationToken ct)
    {
        var now = Now;
        var snap = ctx.Snap;
        if (!Options.Enabled || snap.Total <= 0 || circuit.IsOpen(now)) return null;

        var capacity = snap.Total;
        var history = ctx.History
            .Select(o => new ForecastServiceObservation(o.ObservedAt,
                o.Capacity > 0 ? o.Occupied * (double)capacity / o.Capacity : o.Occupied))
            .ToList();
        history.Add(new ForecastServiceObservation(now, snap.Occupied));
        var request = new ForecastServiceRequest(ctx.Lot.Code, capacity, now, Options.UtcOffsetMinutes, minutes, history);

        try
        {
            using var cts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            cts.CancelAfter(Timeout);
            using var response = await http.PostAsJsonAsync("forecast", request, Json, cts.Token);
            if (!response.IsSuccessStatusCode)
            {
                logger.LogWarning("Tahmin servisi {Status} döndü ({Lot}).", (int)response.StatusCode, ctx.Lot.Code);
                if ((int)response.StatusCode >= 500) circuit.Trip(now, TimeSpan.FromSeconds(Math.Max(1, Options.RetryAfterSeconds)));
                return null;
            }
            var body = await response.Content.ReadFromJsonAsync<ForecastServiceResponse>(Json, cts.Token);
            return body is { Predictions.Count: > 0 } ? body : null;
        }
        catch (Exception ex) when (!ct.IsCancellationRequested && IsTransient(ex))
        {
            Trip(ex);
            return null;
        }
    }

    private ForecastDto ToDto(LotContext ctx, int minutes, ForecastServiceResponse? response, decimal fee)
    {
        var now = Now;
        var snap = ctx.Snap;
        var lot = ctx.Lot;
        if (response is null)
        {
            return new ForecastDto(lot.Code, lot.Name, minutes, now.AddMinutes(minutes), snap.Total, snap.Occupied,
                snap.Free, snap.Free, snap.Free, snap.Free, snap.OccupancyRate, MethodCurrent, false, ctx.IsSample,
                false, false, null, null, fee,
                "Tahmin servisine ulaşılamadı: anlık boş yer sayısı gösteriliyor.");
        }

        var p = response.Predictions.OrderBy(x => Math.Abs(x.Minutes - minutes)).First();
        var free = PredictFree(snap.Free, snap.Occupied, snap.Total, snap.Standard.Total, p.OccupancyRate);
        var low = PredictFree(snap.Free, snap.Occupied, snap.Total, snap.Standard.Total, p.UpperRate);
        var high = PredictFree(snap.Free, snap.Occupied, snap.Total, snap.Standard.Total, p.LowerRate);
        var note = response.Method switch
        {
            "model" => response.IsSyntheticModel
                ? "Tahmin, sentetik veriyle eğitilmiş başlangıç modelinden gelir; gerçek veriyle yeniden eğitilmelidir."
                : "Tahmin, otoparkın geçmiş doluluk verisiyle eğitilmiş modelden gelir.",
            "gecen-hafta" => "Model hazır değil: geçen haftanın aynı saati kullanıldı.",
            _ => "Model hazır değil: son gözlenen doluluk kullanıldı."
        };
        if (p.Extrapolated) note += " 60 dakikayı aşan süre için 60 dk tahmini gösteriliyor.";
        if (ctx.IsSample) note += " Geçmiş, demo için üretilmiş örnek veridir.";

        return new ForecastDto(lot.Code, lot.Name, minutes, now.AddMinutes(minutes), snap.Total, snap.Occupied,
            snap.Free, free, low, high, Math.Round(p.OccupancyRate, 4), response.Method, true, ctx.IsSample,
            response.IsSyntheticModel, p.Extrapolated, response.ModelVersion, response.DataSource, fee, note);
    }

    private async Task<decimal> EstimateFee1hAsync(CancellationToken ct)
    {
        var fee = await parking.GetFeeContextAsync(ct);
        return FeeCalculator.Calculate(TimeSpan.FromHours(1), fee.Tariffs, fee.Settings.FreeMinutes, fee.Settings.DailyMaxFee);
    }

    private async Task<List<TypicalHourDto>> TypicalProfileAsync(int lotId, DateTime nowUtc, CancellationToken ct)
    {
        var since = nowUtc.AddDays(-28);
        var rows = await db.OccupancyObservations.AsNoTracking()
            .Where(o => o.LotId == lotId && o.ObservedAt >= since && o.Capacity > 0)
            .Select(o => new { o.ObservedAt, o.Occupied, o.Capacity })
            .ToListAsync(ct);
        var grouped = rows
            .Select(r =>
            {
                var local = TurkeyTime.ToLocal(r.ObservedAt);
                return new
                {
                    local.Hour,
                    Weekend = local.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday,
                    Rate = r.Occupied / (double)r.Capacity
                };
            })
            .ToList();
        return Enumerable.Range(0, 24).Select(h =>
        {
            var wd = grouped.Where(x => x.Hour == h && !x.Weekend).Select(x => x.Rate).ToList();
            var we = grouped.Where(x => x.Hour == h && x.Weekend).Select(x => x.Rate).ToList();
            return new TypicalHourDto(h,
                wd.Count > 0 ? Math.Round(wd.Average(), 4) : null,
                we.Count > 0 ? Math.Round(we.Average(), 4) : null);
        }).ToList();
    }
}

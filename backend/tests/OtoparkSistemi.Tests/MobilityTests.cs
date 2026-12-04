using System.Net;
using System.Text;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Konu 1 — akıllı ulaşım: doluluk geçmişi, tahmin istemcisi (yedekli) ve tahmini etki.</summary>
public class MobilityTests : IDisposable
{
    private readonly TestDb _t = new();

    public void Dispose() => _t.Dispose();

    /// <summary>Tahmin servisini taklit eder; her isteği kaydeder.</summary>
    private sealed class FakeHandler(Func<HttpRequestMessage, string, HttpResponseMessage> respond) : HttpMessageHandler
    {
        public List<string> Bodies { get; } = new();
        public int Calls { get; private set; }

        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Calls++;
            var body = request.Content == null ? string.Empty : await request.Content.ReadAsStringAsync(cancellationToken);
            Bodies.Add(body);
            return respond(request, body);
        }
    }

    private ForecastService Forecasts(FakeHandler handler, ForecastCircuit? circuit = null) =>
        new(_t.Db, _t.Parking, new HttpClient(handler) { BaseAddress = new Uri("http://forecast.test/") },
            circuit ?? new ForecastCircuit(), Options.Create(new ForecastOptions()), _t.Clock,
            NullLogger<ForecastService>.Instance);

    private MobilityImpactService Impact(ImpactAssumptions? a = null) =>
        new(_t.Db, Options.Create(new MobilityOptions { Impact = a ?? new ImpactAssumptions() }), _t.Clock);

    private static HttpResponseMessage Json(object body) =>
        new(HttpStatusCode.OK) { Content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json") };

    private Task Enter(string plate) =>
        _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, plate, 0.95, true, false));

    // ------------------------------------------------------------------ doluluk geçmişi

    [Fact]
    public void Oturumlardan_15_dakikalik_doluluk_uretilir_ve_kapasiteyle_sinirlanir()
    {
        var t0 = new DateTime(2026, 11, 24, 8, 0, 0, DateTimeKind.Utc);
        var sessions = new List<(DateTime, DateTime?)>
        {
            (t0.AddMinutes(5), t0.AddMinutes(40)),
            (t0.AddMinutes(10), null),
            (t0.AddMinutes(20), t0.AddMinutes(25)),
            (t0.AddMinutes(20), null),
        };
        var obs = OccupancyRecorder.FromSessions(7, capacity: 2, sessions, t0, t0.AddMinutes(45));

        Assert.Equal(new[] { 0, 2, 2, 2 }, obs.Select(o => o.Occupied).ToArray()); // 08:15'te 2, 08:30'da 3 → kapasite 2
        Assert.All(obs, o =>
        {
            Assert.True(o.IsSample);
            Assert.Equal(7, o.LotId);
            Assert.Equal(o.Capacity - o.Occupied, o.Free);
        });
        Assert.Equal(t0.AddMinutes(45), obs[^1].ObservedAt);
    }

    [Fact]
    public async Task Canli_doluluk_kaydi_otopark_basina_bir_kez_yazilir()
    {
        await Enter("34ABC123");
        var added = await OccupancyRecorder.RecordAsync(_t.Db, _t.Parking, _t.Now);
        var active = await _t.Db.ParkingLots.CountAsync(l => l.IsActive);
        Assert.Equal(active, added);

        var gazi = await _t.Db.ParkingLots.SingleAsync(l => l.Code == "GAZI");
        var row = await _t.Db.OccupancyObservations.SingleAsync(o => o.LotId == gazi.Id);
        Assert.Equal(1, row.Occupied);
        Assert.False(row.IsSample);
        Assert.Equal("sistem", row.Source);

        // 5 dakika içinde ikinci kayıt yazılmaz (yeniden başlatma)
        Assert.Equal(0, await OccupancyRecorder.RecordAsync(_t.Db, _t.Parking, _t.Now.AddMinutes(2)));
        Assert.Equal(active, await OccupancyRecorder.RecordAsync(_t.Db, _t.Parking, _t.Now.AddMinutes(15)));
    }

    // ------------------------------------------------------------------ tahmin istemcisi

    [Theory]
    [InlineData(10, 8, 28, 26, 0.50, 4)]    // 14 dolu tahmini: 6 araç artış → 10 − 6 = 4
    [InlineData(10, 8, 28, 26, 0.10, 15)]   // 3 dolu tahmini: 5 azalış → 15
    [InlineData(10, 8, 28, 26, 1.00, 0)]    // tamamen dolu → 0
    [InlineData(10, 8, 28, 26, 0.00, 18)]   // boş → 18 (normal cep sınırı 26)
    [InlineData(25, 2, 28, 26, 0.00, 26)]   // üst sınır normal cep sayısı
    public void Tahmini_oran_normal_arac_bos_yerine_cevrilir(int free, int occupied, int total, int standard, double rate, int expected)
    {
        Assert.Equal(expected, ForecastService.PredictFree(free, occupied, total, standard, rate));
    }

    [Fact]
    public async Task Servis_kapaliysa_anlik_bos_sayisi_doner_ve_bir_sure_denenmez()
    {
        await Enter("34ABC123");
        var handler = new FakeHandler((_, _) => throw new HttpRequestException("bağlantı reddedildi"));
        var circuit = new ForecastCircuit();
        var svc = Forecasts(handler, circuit);

        var dto = await svc.GetForecastAsync("GAZI", 30);
        Assert.Equal(ForecastService.MethodCurrent, dto.Method);
        Assert.False(dto.ServiceAvailable);
        Assert.Equal(dto.CurrentFree, dto.PredictedFree);
        Assert.Equal(1, dto.CurrentOccupied);
        Assert.True(dto.EstimatedFee1h > 0m);

        // Devre açık: ikinci istek servise gitmeden anlık değerle döner
        var again = await Forecasts(handler, circuit).GetForecastAsync("GAZI", 15);
        Assert.Equal(ForecastService.MethodCurrent, again.Method);
        Assert.Equal(1, handler.Calls);
    }

    [Fact]
    public async Task Model_tahmini_bos_yere_cevrilir_ve_gecmis_gonderilir()
    {
        var gazi = await _t.Db.ParkingLots.SingleAsync(l => l.Code == "GAZI");
        var snap0 = await _t.Parking.GetLotSnapshotAsync(gazi);
        _t.Db.OccupancyObservations.Add(new OccupancyObservation
        {
            LotId = gazi.Id, ObservedAt = _t.Now.AddMinutes(-15), Capacity = snap0.Total, Occupied = 3,
            Free = snap0.Total - 3, IsSample = true, Source = "ornek"
        });
        await _t.Db.SaveChangesAsync();
        await Enter("34ABC123");
        await Enter("06A1234");
        var snap = await _t.Parking.GetLotSnapshotAsync(gazi);

        // Servis 30 dk sonra (dolu + 5) araç diyor
        var rate = (snap.Occupied + 5) / (double)snap.Total;
        var handler = new FakeHandler((req, _) =>
        {
            Assert.EndsWith("/forecast", req.RequestUri!.AbsolutePath);
            return Json(new
            {
                lotCode = "GAZI", method = "model", modelVersion = "hgb-1", dataSource = "sentetik (test)",
                isSyntheticModel = true,
                predictions = new[]
                {
                    new { minutes = 30, time = _t.Now.AddMinutes(30), occupancyRate = rate, occupied = snap.Occupied + 5,
                          lowerRate = rate - 0.05, upperRate = rate + 0.05, extrapolated = false }
                }
            });
        });

        var dto = await Forecasts(handler).GetForecastAsync("gazi", 30);
        Assert.Equal("model", dto.Method);
        Assert.True(dto.ServiceAvailable);
        Assert.True(dto.IsSyntheticModel);
        Assert.True(dto.IsSampleData);                       // geçmişte örnek gözlem var
        Assert.Equal(snap.Free - 5, dto.PredictedFree);
        Assert.True(dto.PredictedFreeLow <= dto.PredictedFree && dto.PredictedFree <= dto.PredictedFreeHigh);
        Assert.Contains("sentetik", dto.Note);

        using var body = JsonDocument.Parse(handler.Bodies.Single());
        var root = body.RootElement;
        Assert.Equal("GAZI", root.GetProperty("lotCode").GetString());
        Assert.Equal(snap.Total, root.GetProperty("capacity").GetDouble());
        Assert.Equal(180, root.GetProperty("utcOffsetMinutes").GetInt32());
        Assert.Equal(30, root.GetProperty("minutes")[0].GetInt32());
        Assert.Equal(2, root.GetProperty("history").GetArrayLength());   // 1 gözlem + şimdiki an
    }

    [Fact]
    public async Task Gorunum_gecmis_tahmin_ve_tipik_gun_dondurur()
    {
        var gazi = await _t.Db.ParkingLots.SingleAsync(l => l.Code == "GAZI");
        for (var i = 1; i <= 8; i++)
            _t.Db.OccupancyObservations.Add(new OccupancyObservation
            {
                LotId = gazi.Id, ObservedAt = _t.Now.AddMinutes(-15 * i), Capacity = 28, Occupied = i, Free = 26 - i
            });
        await _t.Db.SaveChangesAsync();
        var handler = new FakeHandler((_, _) => Json(new
        {
            lotCode = "GAZI", method = "gecen-hafta", isSyntheticModel = false,
            predictions = new[] { 15, 30, 45, 60 }.Select(m => new
            {
                minutes = m, time = _t.Now.AddMinutes(m), occupancyRate = 0.2, occupied = 6,
                lowerRate = 0.1, upperRate = 0.3, extrapolated = false
            })
        }));

        var outlook = await Forecasts(handler).GetOutlookAsync("GAZI");
        Assert.Equal(9, outlook.History.Count);                       // 8 gözlem + şimdi
        Assert.Equal(new[] { 15, 30, 45, 60 }, outlook.Forecast.Select(f => f.Minutes).ToArray());
        Assert.Equal(24, outlook.TypicalProfile.Count);
        Assert.Contains(outlook.TypicalProfile, h => h.Weekday.HasValue); // 25 Kasım 2026 Çarşamba
        Assert.Equal("gecen-hafta", outlook.Method);
        Assert.False(outlook.IsSampleData);
    }

    // ------------------------------------------------------------------ tahmini etki

    [Theory]
    [InlineData("AVM", "GAZI", 0, 5, true)]
    [InlineData("AVM", "GAZI", 2, 5, false)]    // en yakın dolu değil
    [InlineData("AVM", "GAZI", 0, 0, false)]    // seçilen de dolu
    [InlineData("GAZI", "GAZI", 0, 5, false)]   // aynı otopark
    public void Yonlendirme_tanimi(string chosen, string nearest, int nearestFree, int chosenFree, bool expected)
    {
        Assert.Equal(expected, MobilityImpactService.IsRedirect(chosen, nearest, nearestFree, chosenFree, 0));
    }

    [Fact]
    public void Etki_hesabi_varsayimlarla_yapilir_ve_ek_yol_dusulur()
    {
        var a = new ImpactAssumptions(); // 3 dk × 15 km/sa = 0,75 km; 107 g/km; 2,31 kg/L
        var events = new List<GuidanceEvent>
        {
            new() { Redirected = true, DetourMeters = 0 },
            new() { Redirected = true, DetourMeters = 500 },
            new() { Redirected = false, DetourMeters = 900 },   // yönlendirme değil: hesaba girmez
        };
        var t = MobilityImpactService.Compute(events, a);
        Assert.Equal(3, t.GuidedTrips);
        Assert.Equal(2, t.RedirectedTrips);
        Assert.Equal(1.5, t.AvoidedSearchKm, 3);
        Assert.Equal(0.5, t.DetourKm, 3);
        Assert.Equal(1.0, t.NetKm, 3);
        Assert.Equal(0.107, t.Co2Kg, 3);
        Assert.Equal(0.107 / 2.31, t.FuelLiters, 3);
        Assert.Equal(6, t.SearchMinutesAvoided);

        // Ek yol önlenen yoldan fazlaysa sonuç negatif (dürüst gösterim)
        var worse = MobilityImpactService.Compute(new List<GuidanceEvent> { new() { Redirected = true, DetourMeters = 2000 } }, a);
        Assert.True(worse.Co2Kg < 0);
    }

    [Fact]
    public async Task Yonlendirme_kaydi_kisisel_veri_tutmaz_ve_dogrulanir()
    {
        var svc = Impact();
        var result = await svc.RecordAsync(new GuidanceRequest("avm", "GAZI", 0, 7, 2349, 800, 12, "model"));
        Assert.True(result.Recorded);
        Assert.True(result.Redirected);

        var e = await _t.Db.GuidanceEvents.SingleAsync();
        Assert.Equal("AVM", e.ChosenLotCode);
        Assert.Equal(1500, e.DetourMeters);                          // 1549 m → 100 m'ye yuvarlanır
        Assert.Equal(0, e.CreatedAt.Minute % 15);
        Assert.Equal(0, e.CreatedAt.Second);
        Assert.False(e.IsSample);

        await Assert.ThrowsAsync<AppException>(() => svc.RecordAsync(new GuidanceRequest("YOK", "GAZI", 0, 1, 0, 0, 5, "model")));
        await Assert.ThrowsAsync<AppException>(() => svc.RecordAsync(new GuidanceRequest(null, null, null, null, null, null, null, null)));
    }

    [Fact]
    public async Task Ozet_her_gunu_icerir_ve_ornek_veriyi_isaretler()
    {
        var svc = Impact();
        await svc.RecordAsync(new GuidanceRequest("AVM", "GAZI", 0, 5, 1000, 1000, 10, "model"));
        _t.Db.GuidanceEvents.Add(new GuidanceEvent
        {
            CreatedAt = _t.Now.AddDays(-3), ChosenLotCode = "MERKEZ", NearestLotCode = "GAZI", NearestPredictedFree = 0,
            ChosenPredictedFree = 4, Redirected = true, IsSample = true, Method = "model"
        });
        await _t.Db.SaveChangesAsync();

        var summary = await svc.GetSummaryAsync(7);
        Assert.Equal(7, summary.Daily.Count);
        Assert.Equal(2, summary.RedirectedTrips);
        Assert.True(summary.HasSampleData);
        Assert.True(summary.HasRealData);
        Assert.Equal(1.5, summary.AvoidedSearchKm, 3);
        Assert.Contains(summary.ByLot, l => l.LotCode == "GAZI" && l.RedirectedFrom == 2);
        Assert.Equal(0.75, summary.Assumptions.AvoidedSearchKmPerTrip, 3);
        Assert.NotEmpty(summary.Assumptions.Sources);
        Assert.Contains("Tahmini", summary.Note);
    }

    [Fact]
    public async Task Demo_verisi_ornek_doluluk_gecmisi_ve_yonlendirme_uretir()
    {
        var demo = new DemoDataService(_t.Db, _t.Parking, _t.Clock);
        var first = await demo.GenerateAsync();
        Assert.Contains("örnek doluluk", first.Message);

        var obs = await _t.Db.OccupancyObservations.CountAsync();
        Assert.True(obs > 30 * 96);                                   // 4 otopark × 30 gün × 96
        Assert.True(await _t.Db.OccupancyObservations.AllAsync(o => o.IsSample && o.Occupied <= o.Capacity));
        Assert.True(await _t.Db.GuidanceEvents.AllAsync(g => g.IsSample));
        Assert.True(await _t.Db.GuidanceEvents.AnyAsync(g => g.Redirected));

        // İkinci üretim örnek gözlemleri çoğaltmaz (öncekiler silinir)
        await demo.GenerateAsync();
        Assert.InRange(await _t.Db.OccupancyObservations.CountAsync(), obs - 8, obs + 8);
    }
}

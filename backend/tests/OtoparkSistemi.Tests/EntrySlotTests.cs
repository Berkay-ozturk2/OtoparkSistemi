using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Kapıdan giren araçlar krokide sırayla yerleşir. GAZI: A01–A02 engelli, C06–C08 şarjlı, 28 cep.</summary>
public class EntrySlotTests : IDisposable
{
    private readonly TestDb _t = new();

    public void Dispose() => _t.Dispose();

    private Task<GateDecisionResponse> GateAsync(GateType gate, string plate, string lot = "GAZI") =>
        _t.Gate.ProcessAsync(new GateInput("kamera", gate, plate, 0.95, true, IsManual: false, LotCode: lot));

    private async Task<string?> EnterAsync(string plate, string lot = "GAZI")
    {
        var r = await GateAsync(GateType.Entry, plate, lot);
        Assert.Equal(GateDecision.Allowed, r.Decision);
        return r.SuggestedSlot;
    }

    private async Task<string[]> OccupiedAsync(string lot = "GAZI") =>
        (await _t.Parking.GetSlotsAsync(lot)).Where(s => s.IsOccupied).Select(s => s.Code).Order(StringComparer.Ordinal).ToArray();

    private async Task<int> ReserveAsync(string plate, string slot, int startsInMinutes, bool pay = true)
    {
        var driverId = (await _t.Db.Users.SingleAsync(u => u.Email == "surucu@otopark.local")).Id;
        var r = await _t.Reservations.CreateAsync(driverId, new CreateReservationRequest(plate, "GAZI", slot[..1], null,
            _t.Now.AddMinutes(startsInMinutes), _t.Now.AddMinutes(startsInMinutes + 60), slot));
        if (pay)
            await _t.Payments.PayAsync(new PayRequest(null, r.Id, new CardDto("Test Kullanıcı", "5528790000000008", "12", "2030", "123")));
        return r.Id;
    }

    [Fact]
    public async Task Araclar_a_bloktan_sirayla_dolar_cikan_aracin_yeri_bosalir_ve_yeniden_verilir()
    {
        Assert.Equal("A03", await EnterAsync("34ABC101"));
        Assert.Equal("A04", await EnterAsync("34ABC102"));
        Assert.Equal("A05", await EnterAsync("34ABC103"));
        Assert.Equal(["A03", "A04", "A05"], await OccupiedAsync());
        Assert.Equal("A04", (await _t.Parking.LocateAsync("34ABC102")).SlotCode);
        Assert.Equal(3, (await _t.Parking.GetSummaryAsync("GAZI")).Occupied); // cep ve oturum iki kez sayılmaz

        Assert.Equal(GateDecision.Allowed, (await GateAsync(GateType.Exit, "34ABC102")).Decision);
        Assert.Equal(["A03", "A05"], await OccupiedAsync());
        Assert.Equal("A04", await EnterAsync("34ABC104"));
    }

    [Fact]
    public async Task Tum_otopark_sirayla_dolar_sarjli_yerler_en_sona_kalir_engelli_yer_verilmez()
    {
        var given = new List<string?>();
        for (var i = 0; i < 26; i++) given.Add(await EnterAsync($"34ABC{100 + i}"));

        var expected = Enumerable.Range(3, 8).Select(i => $"A{i:00}")
            .Concat(Enumerable.Range(1, 10).Select(i => $"B{i:00}"))
            .Concat(Enumerable.Range(1, 8).Select(i => $"C{i:00}"));
        Assert.Equal(expected, given);
        Assert.DoesNotContain("A01", await OccupiedAsync());
        Assert.Equal(GateDecision.Denied, (await GateAsync(GateType.Entry, "34ABC999")).Decision); // yalnızca engelli yer kaldı
        Assert.Equal("A01", await EnterAsync("06ENG061")); // izinli araç
        Assert.Empty(await _t.Db.Violations.ToListAsync());
    }

    [Fact]
    public async Task Sarjli_yerler_diger_bloklardan_da_sonra_gelir()
    {
        foreach (var s in await _t.Db.ParkingSlots.Where(s => s.Zone!.Lot!.Code == "GAZI" && (s.Code == "A03" || s.Code == "A05")).ToListAsync())
            s.HasCharger = true;
        await _t.Db.SaveChangesAsync();
        Assert.Equal(["A04", "A06"], new List<string?> { await EnterAsync("34ABC101"), await EnterAsync("34ABC102") });
    }

    [Fact]
    public async Task Rezerve_yerler_atlanir()
    {
        await ReserveAsync("06AAA101", "A03", 10);             // krokide rezerve
        await ReserveAsync("06AAA102", "A04", 300);            // 5 saat sonra: henüz yeşil
        await ReserveAsync("06AAA103", "A05", 20, pay: false); // ödeme bekliyor
        Assert.Equal("A06", await EnterAsync("34ABC101"));
        Assert.Equal("A03", await EnterAsync("06AAA101"));     // rezervasyonlu araç kendi yerine
        Assert.Equal(["A03", "A06"], await OccupiedAsync());
    }

    [Fact]
    public async Task Rezervasyonun_yerinde_baska_arac_kayitliysa_siradaki_yer_verilir()
    {
        await ReserveAsync("06AAA101", "A03", 10);
        var walkIn = await EnterAsync("34ABC101");
        Assert.Equal("A04", walkIn);
        // Görevli aracı rezerve yere taşımış olsun
        var a03 = (await _t.Parking.GetSlotsAsync("GAZI")).Single(s => s.Code == "A03");
        await new SlotAssignmentService(_t.Db, _t.Parking, new NullRealtimeNotifier(), _t.Audit, _t.Clock).AssignAsync(a03.Id, "34ABC101", null);

        var r = await GateAsync(GateType.Entry, "06AAA101");
        Assert.Equal("A04", r.SuggestedSlot);
        Assert.Contains("park yeriniz: A04", r.Message);
        Assert.Equal(["A03", "A04"], await OccupiedAsync());
    }

    [Fact]
    public async Task Diger_otoparklarda_da_sirayla_ve_yalnizca_o_otoparkta()
    {
        Assert.Equal("A-04", await EnterAsync("34ABC101", "AVM"));   // A-01–A-03 engelli
        Assert.Equal("ZM-03", await EnterAsync("34ABC102", "MERKEZ")); // zemin kattan başlar
        Assert.Equal("A-05", await EnterAsync("34ABC103", "AVM"));
        Assert.Empty(await OccupiedAsync());
        Assert.Equal(["A-04", "A-05"], await OccupiedAsync("AVM"));
    }

    [Fact]
    public async Task Manuel_giris_ve_cikis_da_krokiyi_gunceller()
    {
        var manual = new GateInput("manuel", GateType.Entry, "34ABC101", 1, true, IsManual: true);
        await _t.Gate.ProcessAsync(manual);
        Assert.Equal(["A03"], await OccupiedAsync());
        await _t.Gate.ProcessAsync(manual with { Gate = GateType.Exit });
        Assert.Empty(await OccupiedAsync());
    }
}

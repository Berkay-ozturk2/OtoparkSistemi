using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Rezervasyonda cep ataması: otomatik (ücretsiz) ve sürücünün seçtiği (yer seçim ücretli).</summary>
public class ReservationSlotTests : IDisposable
{
    private readonly TestDb _t = new();

    public void Dispose() => _t.Dispose();

    private static CardDto GoodCard => new("Test Kullanıcı", "5528790000000008", "12", "2030", "123");

    private async Task<int> DriverIdAsync() =>
        (await _t.Db.Users.SingleAsync(u => u.Email == "surucu@otopark.local")).Id;

    /// <summary>Ödenmiş sayılsın: bir hesap aynı anda yalnızca bir ödenmemiş rezervasyon tutabilir.</summary>
    private Task ConfirmAsync(int id) => _t.Db.Reservations.Where(r => r.Id == id)
        .ExecuteUpdateAsync(s => s.SetProperty(r => r.Status, ReservationStatus.Confirmed));

    [Fact]
    public async Task Otomatik_atamada_her_rezervasyona_ayri_cep_verilir_ucret_eklenmez()
    {
        var driverId = await DriverIdAsync();
        var start = _t.Now.AddHours(1);
        var end = _t.Now.AddHours(3);

        var quote = await _t.Reservations.QuoteAsync("GAZI", "B", SlotType.Standard, start, end);
        Assert.True(quote.Available);
        Assert.Equal(40m, quote.Amount); // 2 saat × 20 TL, yer seçim ücreti yok
        Assert.Equal(0m, quote.SlotFee);
        Assert.Equal(15m, quote.SelectionFee); // arayüzde "+15 TL" göstermek için

        var r1 = await _t.Reservations.CreateAsync(driverId, new CreateReservationRequest("34ABC101", "GAZI", "B", null, start, end));
        await ConfirmAsync(r1.Id);
        var r2 = await _t.Reservations.CreateAsync(driverId, new CreateReservationRequest("34ABC102", "GAZI", "B", null, start, end));

        Assert.Equal("B01", r1.SlotCode);
        Assert.Equal("B02", r2.SlotCode);
        Assert.False(r1.SlotChosen);
        Assert.Equal(0m, r1.SlotSelectionFee);
        Assert.Equal(40m, r1.Amount);
    }

    [Fact]
    public async Task Secilen_cep_ucretlidir_ve_ayni_aralikta_baskasina_verilmez()
    {
        var driverId = await DriverIdAsync();
        var start = _t.Now.AddHours(1);
        var end = _t.Now.AddHours(3);

        var quote = await _t.Reservations.QuoteAsync("GAZI", "B", SlotType.Standard, start, end, "b05");
        Assert.True(quote.Available);
        Assert.Equal("B05", quote.SlotCode);
        Assert.Equal(40m, quote.BaseAmount);
        Assert.Equal(15m, quote.SlotFee);
        Assert.Equal(55m, quote.Amount);

        var chosen = await _t.Reservations.CreateAsync(driverId,
            new CreateReservationRequest("34ABC201", "GAZI", "B", null, start, end, "B05"));
        Assert.Equal("B05", chosen.SlotCode);
        Assert.True(chosen.SlotChosen);
        Assert.Equal(15m, chosen.SlotSelectionFee);
        Assert.Equal(55m, chosen.Amount);

        await ConfirmAsync(chosen.Id);

        // Aynı cep, çakışan aralık → seçilemez
        var again = await _t.Reservations.QuoteAsync("GAZI", "B", SlotType.Standard, start.AddMinutes(30), end, "B05");
        Assert.False(again.Available);
        var ex = await Assert.ThrowsAsync<AppException>(() => _t.Reservations.CreateAsync(driverId,
            new CreateReservationRequest("34ABC202", "GAZI", "B", null, start.AddMinutes(30), end, "B05")));
        Assert.Equal(409, ex.StatusCode);

        // Seçenek listesinde B05 dolu görünür
        var options = await _t.Reservations.GetSlotOptionsAsync("GAZI", "B", SlotType.Standard, start, end);
        Assert.False(options.Single(o => o.Code == "B05").Available);
        Assert.True(options.Single(o => o.Code == "B01").Available);

        // Otomatik atama seçilmiş cebi atlar
        var auto = await _t.Reservations.CreateAsync(driverId, new CreateReservationRequest("34ABC203", "GAZI", "B", null, start, end));
        Assert.NotEqual("B05", auto.SlotCode);

        // Çakışmayan aralıkta aynı cep yeniden seçilebilir
        var later = await _t.Reservations.QuoteAsync("GAZI", "B", SlotType.Standard, end, end.AddHours(1), "B05");
        Assert.True(later.Available);
    }

    [Fact]
    public async Task Engelli_cebi_normal_rezervasyonda_secilemez()
    {
        var start = _t.Now.AddHours(1);
        var end = _t.Now.AddHours(2);

        // A01, A02 engelli park yeri
        var quote = await _t.Reservations.QuoteAsync("GAZI", "A", SlotType.Standard, start, end, "A01");
        Assert.False(quote.Available);
        Assert.Contains("engelli", quote.Message);

        var options = await _t.Reservations.GetSlotOptionsAsync("GAZI", "A", SlotType.Standard, start, end);
        Assert.DoesNotContain(options, o => o.Code == "A01" || o.Code == "A02");
    }

    [Fact]
    public async Task Onayli_rezervasyonun_cebi_krokide_ayrilmis_gorunur_ve_giriste_bildirilir()
    {
        var driverId = await DriverIdAsync();
        var r = await _t.Reservations.CreateAsync(driverId,
            new CreateReservationRequest("06 ABC 123", "GAZI", "B", null, _t.Now.AddMinutes(10), _t.Now.AddMinutes(130), "B07"));
        var pay = await _t.Payments.PayAsync(new PayRequest(null, r.Id, GoodCard));
        Assert.Equal(PaymentStatus.Success, pay.Status);

        var slots = await _t.Parking.GetSlotsAsync("GAZI");
        Assert.True(slots.Single(s => s.Code == "B07").IsReserved);

        var entry = await _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, "06ABC123", 0.95, true, IsManual: false));
        Assert.Equal(GateDecision.Allowed, entry.Decision);
        Assert.Equal("B07", entry.SuggestedSlot);
        Assert.Contains("park yeriniz: B07", entry.Message);
    }

    [Fact]
    public async Task Yer_secim_ucreti_cikista_park_ucretinden_dusulmez()
    {
        var driverId = await DriverIdAsync();
        var r = await _t.Reservations.CreateAsync(driverId,
            new CreateReservationRequest("06 ABC 123", "GAZI", "B", null, _t.Now.AddMinutes(10), _t.Now.AddMinutes(130), "B03"));
        Assert.Equal(55m, r.Amount); // 40 TL rezervasyon + 15 TL yer seçimi
        await _t.Payments.PayAsync(new PayRequest(null, r.Id, GoodCard));
        await _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, "06ABC123", 0.95, true, IsManual: false));

        var session = await _t.Db.ParkingSessions.Include(s => s.Reservation).SingleAsync();
        var ctx = await _t.Parking.GetFeeContextAsync();
        var charge = _t.Parking.ComputeCharge(session, ctx, _t.Now);
        Assert.Equal(40m, charge.Prepaid); // yalnızca rezervasyon ücreti düşülür
    }

    [Fact]
    public async Task Giren_rezervasyonlu_aracin_cebi_cikisa_kadar_bos_gorunmez()
    {
        var r = await PaidReservationAsync("B05", _t.Now.AddMinutes(10));
        await _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, "06ABC123", 0.95, true, IsManual: false));

        Assert.Equal("B05", (await _t.Parking.LocateAsync("06ABC123")).SlotCode);
        Assert.True((await _t.Parking.GetSlotsAsync("GAZI")).Single(s => s.Code == "B05").IsOccupied);

        // Kamera cebi yanlışlıkla boş bildirse de başkasına önerilmez
        var lot = await _t.Parking.ResolveLotAsync("GAZI");
        await _t.Parking.ApplySlotStatesAsync(lot, new[] { ("B05", false, (double?)0.9) });
        Assert.True((await _t.Parking.GetSlotsAsync("GAZI")).Single(s => s.Code == "B05").IsReserved);

        _t.Clock.Advance(TimeSpan.FromMinutes(30));
        Assert.Equal(GateDecision.Allowed,
            (await _t.Gate.ProcessAsync(new GateInput("cikis-1", GateType.Exit, "06ABC123", 0.95, true, IsManual: false))).Decision);
        var slot = (await _t.Parking.GetSlotsAsync("GAZI")).Single(s => s.Code == "B05");
        Assert.False(slot.IsOccupied || slot.IsReserved);
        Assert.Equal(ReservationStatus.Completed, (await _t.Db.Reservations.SingleAsync(x => x.Id == r)).Status);
    }

    [Fact]
    public async Task Baslamadan_iptal_edilen_odenmis_rezervasyon_iade_edilir_ve_gelirden_cikar()
    {
        var driverId = await DriverIdAsync();
        var reports = new ReportService(_t.Db, _t.Clock);
        var id = await PaidReservationAsync("B05", _t.Now.AddHours(3));
        Assert.Equal(55m, (await reports.GetRevenueAsync(_t.Now.AddDays(-1), _t.Now.AddDays(1), null)).Total);

        var cancelled = await _t.Reservations.CancelAsync(driverId, id);
        Assert.Equal(ReservationStatus.Cancelled, cancelled.Status);
        Assert.NotNull(cancelled.RefundedAt);
        Assert.Equal(PaymentStatus.Refunded, (await _t.Db.Payments.SingleAsync()).Status);
        Assert.Equal(0m, (await reports.GetRevenueAsync(_t.Now.AddDays(-1), _t.Now.AddDays(1), null)).Total);
    }

    [Fact]
    public async Task Baslangictan_sonra_iptalde_iade_yapilmaz()
    {
        var id = await PaidReservationAsync("B05", _t.Now.AddMinutes(10));
        _t.Clock.Advance(TimeSpan.FromMinutes(20));
        Assert.Null((await _t.Reservations.CancelAsync(await DriverIdAsync(), id)).RefundedAt);
        Assert.Equal(PaymentStatus.Success, (await _t.Db.Payments.SingleAsync()).Status);
    }

    private async Task<int> PaidReservationAsync(string slot, DateTime start)
    {
        var r = await _t.Reservations.CreateAsync(await DriverIdAsync(),
            new CreateReservationRequest("06 ABC 123", "GAZI", "B", null, start, start.AddHours(2), slot));
        Assert.Equal(PaymentStatus.Success, (await _t.Payments.PayAsync(new PayRequest(null, r.Id, GoodCard))).Status);
        return r.Id;
    }
}

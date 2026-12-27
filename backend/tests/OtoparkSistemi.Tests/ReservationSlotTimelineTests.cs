using OtoparkSistemi.Api.BackgroundServices;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;
using Microsoft.EntityFrameworkCore;

namespace OtoparkSistemi.Tests;

/// <summary>Rezervasyonun cebi krokide saate göre değişir: boş → rezerve (30 dk kala) → dolu (saati gelince) → boş (bitince).</summary>
public class ReservationSlotTimelineTests : IDisposable
{
    private readonly TestDb _t = new();
    private readonly SlotRecorder _notifier = new();

    public void Dispose() => _t.Dispose();

    /// <summary>Yalnızca yayınlanan cepleri tutar.</summary>
    private sealed class SlotRecorder : NullRealtimeNotifier, IRealtimeNotifier
    {
        public List<SlotDto> Slots { get; } = [];

        Task IRealtimeNotifier.SlotsUpdatedAsync(IReadOnlyList<SlotDto> slots)
        {
            Slots.AddRange(slots);
            return Task.CompletedTask;
        }
    }

    private async Task ReserveAsync(string plate, string slot, int startsInMinutes)
    {
        var driverId = (await _t.Db.Users.SingleAsync(u => u.Email == "surucu@otopark.local")).Id;
        var r = await _t.Reservations.CreateAsync(driverId, new CreateReservationRequest(plate, "GAZI", "B", null,
            _t.Now.AddMinutes(startsInMinutes), _t.Now.AddMinutes(startsInMinutes + 60), slot));
        await _t.Payments.PayAsync(new PayRequest(null, r.Id, new CardDto("Test Kullanıcı", "5528790000000008", "12", "2030", "123")));
    }

    private async Task<(bool Occupied, bool Reserved)> StateAsync(string code)
    {
        var s = (await _t.Parking.GetSlotsAsync("GAZI")).Single(x => x.Code == code);
        return (s.IsOccupied, s.IsReserved);
    }

    private async Task<int> TickAsync(int minutes)
    {
        var from = _t.Now;
        _t.Clock.Advance(TimeSpan.FromMinutes(minutes));
        _t.Db.ChangeTracker.Clear();
        await ReservationExpiryWorker.ApplyAsync(_t.Db, _t.Now);
        _notifier.Slots.Clear();
        await ReservationExpiryWorker.BroadcastDueSlotsAsync(_t.Db, _t.Parking, _notifier, from, _t.Now);
        return _notifier.Slots.Count;
    }

    [Fact]
    public async Task Saati_gelince_dolu_bitince_bos_olur_ve_her_gecis_yayinlanir()
    {
        await ReserveAsync("06ABC123", "B07", 40);
        var empty = await _t.Parking.GetSummaryAsync("GAZI");
        Assert.Equal((false, false), await StateAsync("B07"));

        Assert.Equal(1, await TickAsync(15)); // 25 dk kala
        Assert.Equal((false, true), await StateAsync("B07"));
        Assert.True(Assert.Single(_notifier.Slots).IsReserved);
        Assert.Equal(0, await TickAsync(10)); // değişiklik yok → yayın yok

        Assert.Equal(1, await TickAsync(15)); // başlangıç saati
        Assert.Equal((true, false), await StateAsync("B07"));
        Assert.True(Assert.Single(_notifier.Slots).IsOccupied);
        var started = await _t.Parking.GetSummaryAsync("GAZI");
        Assert.Equal((empty.Occupied + 1, 0, empty.Free - 1), (started.Occupied, started.Reserved, started.Free));
        Assert.False((await _t.Db.ParkingSlots.SingleAsync(s => s.Code == "B07" && s.Zone!.Lot!.Code == "GAZI")).IsOccupied); // kamera kaydı bozulmaz

        Assert.Equal(1, await TickAsync(60)); // araç hiç gelmedi, süre bitti
        Assert.Equal((false, false), await StateAsync("B07"));
        Assert.Equal(empty.Free, (await _t.Parking.GetSummaryAsync("GAZI")).Free);
    }

    [Fact]
    public async Task Gec_gelen_arac_dolu_gorunen_kendi_cebine_alinir_ve_iki_kez_sayilmaz()
    {
        await ReserveAsync("06ABC123", "B07", 10);
        await TickAsync(20);
        var before = await _t.Parking.GetSummaryAsync("GAZI");

        var entry = await _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, "06ABC123", 0.95, true, IsManual: false));
        Assert.Equal(GateDecision.Allowed, entry.Decision);
        Assert.Equal("B07", entry.SuggestedSlot);
        Assert.Equal((true, false), await StateAsync("B07"));
        var after = await _t.Parking.GetSummaryAsync("GAZI");
        Assert.Equal((before.Occupied, before.Free), (after.Occupied, after.Free));
    }

    [Fact]
    public async Task Cepte_baska_arac_varsa_rezervasyona_baska_yer_tutulur()
    {
        await ReserveAsync("06ABC123", "B07", 10);
        var lot = await _t.Parking.ResolveLotAsync("GAZI");
        await _t.Parking.ApplySlotStatesAsync(lot, new[] { ("B07", true, (double?)0.9) });
        await TickAsync(20);

        var summary = await _t.Parking.GetSummaryAsync("GAZI");
        Assert.Equal((1, 1), (summary.Occupied, summary.Reserved));
        Assert.Single((await _t.Parking.GetSlotsAsync("GAZI")).Where(s => s.IsOccupied));
        Assert.Single((await _t.Parking.GetSlotsAsync("GAZI")).Where(s => s.IsReserved));
    }

    [Fact]
    public async Task Cep_ayrintisi_beklenen_rezervasyonu_gosterir()
    {
        await ReserveAsync("06ABC123", "B07", 10);
        await TickAsync(20);
        var slot = (await _t.Parking.GetSlotsAsync("GAZI")).Single(s => s.Code == "B07");
        var service = new SlotAssignmentService(_t.Db, _t.Parking, _notifier, _t.Audit, _t.Clock);

        var detail = await service.GetDetailAsync(slot.Id);
        Assert.True(detail.IsOccupied);
        Assert.Null(detail.Plate);
        Assert.Equal("06ABC123", detail.ReservedPlate);
        Assert.Equal(TimeSpan.FromMinutes(60), detail.ReservedUntil - detail.ReservedFrom);

        await _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, "06ABC123", 0.95, true, IsManual: false));
        detail = await service.GetDetailAsync(slot.Id);
        Assert.Equal("06ABC123", detail.Plate);
        Assert.Null(detail.ReservedPlate);
    }
}

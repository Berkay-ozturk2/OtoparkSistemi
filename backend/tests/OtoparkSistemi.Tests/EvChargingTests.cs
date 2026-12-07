using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>
/// Konu 1: elektrikli araç şarj yerleri — Otopark Yönetmeliği md. 5(1)(j) ve 6(5) (en az %10, yukarı yuvarlanır,
/// en az 1) ve Bina Yangın Yönetmeliği kapalı otopark kat sınırı (dışarıya açılan kat %20, diğer katlar %10).
/// </summary>
public class EvChargingTests : IDisposable
{
    private readonly TestDb _t = new();

    public void Dispose() => _t.Dispose();

    private Task<List<ParkingSlot>> ChargerSlotsAsync(string lotCode) =>
        _t.Db.ParkingSlots.AsNoTracking()
            .Where(s => s.HasCharger && s.Zone!.Lot!.Code == lotCode)
            .OrderBy(s => s.Code)
            .ToListAsync();

    private async Task<(ParkingLot Lot, List<(ParkingSlot Slot, int Floor)> Slots)> LoadLotAsync(string code)
    {
        var lot = await _t.Db.ParkingLots.AsNoTracking()
            .Include(l => l.Zones).ThenInclude(z => z.Slots)
            .SingleAsync(l => l.Code == code);
        return (lot, lot.Zones.SelectMany(z => z.Slots.Select(s => (s, z.Floor))).ToList());
    }

    [Theory]
    [InlineData(0, 0)]
    [InlineData(1, 1)]   // en az 1
    [InlineData(10, 1)]
    [InlineData(19, 2)]  // %5 kuralı (md. 5(1)(j)) de karşılanır: 19 × %5 = 0,95 → 1
    [InlineData(28, 3)]  // 2,8 → 3
    [InlineData(60, 6)]
    [InlineData(96, 10)] // 9,6 → 10
    [InlineData(100, 10)]
    [InlineData(144, 15)] // 14,4 → 15
    public void Required_count_is_ten_percent_rounded_up(int capacity, int expected) =>
        Assert.Equal(expected, EvCharging.RequiredForCapacity(capacity));

    [Theory]
    [InlineData(1, 1)]
    [InlineData(20, 1)]
    [InlineData(28, 2)]
    [InlineData(60, 3)]
    [InlineData(96, 5)]
    [InlineData(144, 8)]
    public void Ten_percent_rule_also_meets_five_percent_rule(int capacity, int fivePercent) =>
        Assert.True(EvCharging.RequiredForCapacity(capacity) >= Math.Max(1, fivePercent));

    [Theory]
    [InlineData("GAZI", 3)]
    [InlineData("HASTANE", 6)]
    [InlineData("MERKEZ", 10)]
    [InlineData("AVM", 15)]
    public async Task Seeded_lots_meet_regulation_on_standard_slots(string lot, int expected)
    {
        var slots = await ChargerSlotsAsync(lot);
        Assert.Equal(expected, slots.Count);
        Assert.All(slots, s => Assert.Equal(SlotType.Standard, s.Type));
        Assert.All(slots, s => Assert.True(s.IsActive));
        Assert.Equal(EvCharging.PreferredSlots[lot].OrderBy(c => c, StringComparer.Ordinal), slots.Select(s => s.Code).OrderBy(c => c, StringComparer.Ordinal));
    }

    [Fact]
    public async Task Enclosed_lot_respects_floor_caps()
    {
        // MERKEZ kapalı, 3 kat × 32 cep: zemin (sokağa açılan) en çok 6, B1 ve K1 en çok 3
        var (lot, slots) = await LoadLotAsync("MERKEZ");
        var perFloor = slots.Where(x => x.Slot.HasCharger).GroupBy(x => x.Floor).ToDictionary(g => g.Key, g => g.Count());
        Assert.Equal(6, perFloor[0]);
        Assert.Equal(2, perFloor[-1]);
        Assert.Equal(2, perFloor[1]);
        Assert.Equal(6, EvCharging.FloorCap(true, 0, 32));
        Assert.Equal(3, EvCharging.FloorCap(true, -1, 32));

        // Zemin kat dolu → yönetici yeni şarj yeri ekleyemez; B1'de yer var
        var zm01 = slots.Single(x => x.Slot.Code == "ZM-01");
        Assert.NotNull(EvCharging.CheckCanAdd(lot, slots, zm01.Slot, zm01.Floor));
        var b101 = slots.Single(x => x.Slot.Code == "B1-01");
        Assert.Null(EvCharging.CheckCanAdd(lot, slots, b101.Slot, b101.Floor));
    }

    [Fact]
    public async Task Open_lot_has_no_floor_cap()
    {
        var (lot, slots) = await LoadLotAsync("AVM");
        Assert.False(EvCharging.IsEnclosed(lot, slots.Select(x => x.Floor)));
        var a05 = slots.Single(x => x.Slot.Code == "A-05");
        Assert.Null(EvCharging.CheckCanAdd(lot, slots, a05.Slot, a05.Floor));
    }

    [Fact]
    public async Task Lot_summary_reports_required_count()
    {
        var lots = (await _t.Parking.GetLotsAsync()).ToDictionary(l => l.Code);
        Assert.Equal((3, 3), (lots["GAZI"].EvTotal, lots["GAZI"].EvRequired));
        Assert.Equal((6, 6), (lots["HASTANE"].EvTotal, lots["HASTANE"].EvRequired));
        Assert.Equal((10, 10), (lots["MERKEZ"].EvTotal, lots["MERKEZ"].EvRequired));
        Assert.Equal((15, 15), (lots["AVM"].EvTotal, lots["AVM"].EvRequired));
    }

    [Fact]
    public async Task Chargers_are_extra_info_and_do_not_change_capacity()
    {
        var lots = await _t.Parking.GetLotsAsync();
        var gazi = lots.Single(l => l.Code == "GAZI");
        Assert.Equal(28, gazi.TotalSlots);
        Assert.Equal(26, gazi.FreeSlots);
        Assert.Equal(3, gazi.EvTotal);
        Assert.Equal(3, gazi.EvFree);

        var summary = await _t.Parking.GetSummaryAsync("GAZI");
        Assert.Equal((3, 3), (summary.EvTotal, summary.EvFree));

        var zoneC = (await _t.Parking.GetZonesAsync("GAZI")).Single(z => z.Code == "C");
        Assert.Equal((3, 3), (zoneC.EvTotal, zoneC.EvFree));
    }

    [Fact]
    public async Task Slot_dtos_carry_charger_flag()
    {
        var slots = (await _t.Parking.GetSlotsAsync("GAZI")).ToDictionary(s => s.Code);
        Assert.True(slots["C06"].HasCharger);
        Assert.True(slots["C08"].HasCharger);
        Assert.False(slots["C05"].HasCharger);
        Assert.False(slots["A03"].HasCharger);
    }

    [Fact]
    public async Task Charger_slots_are_suggested_last_and_counted_when_occupied()
    {
        var lot = await _t.Parking.ResolveLotAsync("GAZI");
        var zone = (await _t.Parking.GetLotSnapshotAsync(lot)).Zones.Single(z => z.Zone.Code == "C");
        Assert.Equal("C01", OccupancySnapshot.FirstFreeSlotCode(zone, SlotType.Standard));

        // C01–C05 dolar: geriye yalnızca şarjlı cepler kalır → onlar önerilir
        var states = Enumerable.Range(1, 5).Select(i => ($"C{i:00}", true, (double?)0.9)).ToList();
        await _t.Parking.ApplySlotStatesAsync(lot, states);
        var snap = await _t.Parking.GetLotSnapshotAsync(lot);
        zone = snap.Zones.Single(z => z.Zone.Code == "C");
        Assert.Equal("C06", OccupancySnapshot.FirstFreeSlotCode(zone, SlotType.Standard));

        // Şarjlı cep dolunca boş şarj yeri azalır
        await _t.Parking.ApplySlotStatesAsync(lot, new[] { ("C06", true, (double?)0.9) });
        snap = await _t.Parking.GetLotSnapshotAsync(lot);
        Assert.Equal((3, 2), (snap.EvTotal, snap.EvFree));
    }

    [Fact]
    public async Task Database_without_chargers_is_filled_to_regulation_once()
    {
        await _t.Db.ParkingSlots.ExecuteUpdateAsync(u => u.SetProperty(s => s.HasCharger, false));
        await _t.Db.Settings.ExecuteUpdateAsync(u => u.SetProperty(s => s.EvPolicyVersion, 0));
        _t.Db.ChangeTracker.Clear();

        var assigned = await EvCharging.EnsurePolicyAsync(_t.Db, NullLogger.Instance);
        Assert.Equal(3 + 6 + 10 + 15, assigned);
        Assert.Equal(EvCharging.PolicyVersion, (await _t.Db.Settings.AsNoTracking().SingleAsync()).EvPolicyVersion);

        // Sürüm güncel: yöneticinin kaldırdığı yer geri eklenmez (panelde eksik görünür, elle tamamlanır)
        var c06 = await _t.Db.ParkingSlots.FirstAsync(s => s.Code == "C06" && s.Zone!.Lot!.Code == "GAZI");
        c06.HasCharger = false;
        await _t.Db.SaveChangesAsync();
        Assert.Equal(0, await EvCharging.EnsurePolicyAsync(_t.Db, NullLogger.Instance));
        Assert.Equal(2, (await ChargerSlotsAsync("GAZI")).Count);
    }

    [Fact]
    public async Task Old_three_five_seven_assignment_is_topped_up_keeping_existing_slots()
    {
        // 3/5/7 dönemindeki atama: HASTANE Z10–Z14, MERKEZ ZM-12–ZM-16, AVM F-18–F-24
        string[] old = ["C06", "C07", "C08", "Z10", "Z11", "Z12", "Z13", "Z14",
                        "ZM-12", "ZM-13", "ZM-14", "ZM-15", "ZM-16",
                        "F-18", "F-19", "F-20", "F-21", "F-22", "F-23", "F-24"];
        await _t.Db.ParkingSlots.ExecuteUpdateAsync(u => u.SetProperty(s => s.HasCharger, s => old.Contains(s.Code)));
        await _t.Db.Settings.ExecuteUpdateAsync(u => u.SetProperty(s => s.EvPolicyVersion, 1));
        _t.Db.ChangeTracker.Clear();

        var added = await EvCharging.EnsurePolicyAsync(_t.Db, NullLogger.Instance);
        Assert.Equal(1 + 5 + 8, added);
        Assert.Contains("Z09", (await ChargerSlotsAsync("HASTANE")).Select(s => s.Code));
        Assert.Equal(EvCharging.PreferredSlots["MERKEZ"].OrderBy(c => c, StringComparer.Ordinal),
            (await ChargerSlotsAsync("MERKEZ")).Select(s => s.Code));
        Assert.Equal(15, (await ChargerSlotsAsync("AVM")).Count);
    }

    [Fact]
    public async Task Complete_tops_up_a_single_lot()
    {
        await _t.Db.ParkingSlots.Where(s => s.Zone!.Lot!.Code == "HASTANE")
            .ExecuteUpdateAsync(u => u.SetProperty(s => s.HasCharger, false));
        _t.Db.ChangeTracker.Clear();
        var lot = await _t.Db.ParkingLots.Include(l => l.Zones).ThenInclude(z => z.Slots).SingleAsync(l => l.Code == "HASTANE");

        var added = EvCharging.Complete(lot);
        Assert.Equal(6, added.Count);
        Assert.Empty(EvCharging.Complete(lot)); // zaten tamam
    }

    [Fact]
    public void Unknown_multi_floor_lot_is_treated_as_enclosed_and_spreads_over_floors()
    {
        var lot = new ParkingLot
        {
            Code = "YENI",
            MapWidth = 1000,
            MapHeight = 400,
            DecorJson = LotJson.Serialize(new List<MapDecorDto> { new("entry", 940, 180, 50, 40, "Giriş") })
        };
        var ground = new Zone { Code = "Z", Floor = 0 };
        var upper = new Zone { Code = "U", Floor = 1 };
        for (var i = 0; i < 10; i++)
            ground.Slots.Add(new ParkingSlot { Code = $"Z{i:00}", MapX = 40 + i * 90, MapY = 60, MapW = 80, MapH = 120, IsActive = true });
        for (var i = 0; i < 20; i++)
            upper.Slots.Add(new ParkingSlot { Code = $"U{i:00}", MapX = 40 + i * 45, MapY = 60, MapW = 40, MapH = 120, IsActive = true });
        ground.Slots[9].Type = SlotType.Disabled; // girişe en yakın cep engelli: şarj yeri olamaz
        lot.Zones.AddRange(new[] { ground, upper });

        var picked = EvCharging.PickAdditional(lot, lot.Zones.SelectMany(z => z.Slots.Select(s => (s, z.Floor))));

        // 30 cep → 3; zemin kat (10 cep) en çok %20 = 2, kalan 1 üst kata (20 cep, en çok %10 = 2)
        Assert.Equal(new[] { "Z08", "Z07", "U19" }, picked.Select(s => s.Code));
    }

    [Fact]
    public void Unknown_single_floor_lot_uses_slots_nearest_to_entry()
    {
        var lot = new ParkingLot
        {
            Code = "ACIK",
            MapWidth = 1000,
            MapHeight = 400,
            DecorJson = LotJson.Serialize(new List<MapDecorDto> { new("entry", 940, 180, 50, 40, "Giriş") })
        };
        var zone = new Zone { Code = "Z", Floor = 0 };
        for (var i = 0; i < 25; i++)
            zone.Slots.Add(new ParkingSlot { Code = $"Z{i:00}", MapX = 40 + i * 36, MapY = 60, MapW = 30, MapH = 120, IsActive = true });
        lot.Zones.Add(zone);

        var picked = EvCharging.PickAdditional(lot, lot.Zones.SelectMany(z => z.Slots.Select(s => (s, z.Floor))));

        Assert.Equal(new[] { "Z24", "Z23", "Z22" }, picked.Select(s => s.Code)); // 25 cep → 3, açık otoparkta kat sınırı yok
    }
}

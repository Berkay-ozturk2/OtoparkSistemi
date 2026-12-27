using System.Reflection;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Controllers;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Görevli ve yönetici rezervasyon listesi: dönem, otopark ve plaka süzgeçleri; değişiklik yapmaz.</summary>
public class StaffReservationListTests : IDisposable
{
    private readonly TestDb _t = new(); // saat: 25.11.2026 11.00 (Türkiye)

    public void Dispose() => _t.Dispose();

    private static DateTime Local(int day, int hour, int minute = 0) => TurkeyTime.ToUtc(new DateTime(2026, 11, day, hour, minute, 0));

    private async Task AddAsync(string plate, DateTime start, DateTime end, string lot = "GAZI",
        ReservationStatus status = ReservationStatus.Confirmed)
    {
        var slot = await _t.Db.ParkingSlots.Include(s => s.Zone)
            .Where(s => s.Zone!.Lot!.Code == lot).OrderBy(s => s.Code).FirstAsync();
        _t.Db.Reservations.Add(new Reservation
        {
            Plate = plate, ZoneId = slot.ZoneId, SlotId = slot.Id, StartTime = start, EndTime = end,
            Amount = 40m, Status = status, CreatedAt = _t.Now
        });
        await _t.Db.SaveChangesAsync();
    }

    private async Task<string[]> PlatesAsync(ReservationPeriod? period, string? plate = null, int? lotId = null) =>
        (await _t.Reservations.GetForStaffAsync(lotId, period, plate)).Select(r => r.Plate).ToArray();

    [Fact]
    public async Task Donemler_turkiye_gunune_gore_ayrilir_ve_cakismaz()
    {
        await AddAsync("34DUN001", Local(24, 10), Local(24, 23, 59));
        await AddAsync("34GEC002", Local(24, 22), Local(25, 6));       // gece: dün başladı, bugün bitti
        await AddAsync("34BUG004", Local(25, 23, 30), Local(26, 2));
        await AddAsync("34BUG003", Local(25, 0), Local(25, 2));        // UTC'ye göre dün
        await AddAsync("34YAR006", Local(27, 9), Local(27, 10));
        await AddAsync("34YAR005", Local(26, 0), Local(26, 1));        // UTC'ye göre bugün

        Assert.Equal(["34GEC002", "34BUG003", "34BUG004"], await PlatesAsync(ReservationPeriod.Today));
        Assert.Equal(["34YAR005", "34YAR006"], await PlatesAsync(ReservationPeriod.Upcoming));
        Assert.Equal(["34DUN001"], await PlatesAsync(ReservationPeriod.Past));
        Assert.Equal("34YAR006", (await PlatesAsync(null))[0]); // dönemsiz: yeniden eskiye
        Assert.Equal(6, (await PlatesAsync(null)).Length);
    }

    [Fact]
    public async Task Tum_durumlar_ayrintilariyla_listelenir()
    {
        foreach (var (status, i) in Enum.GetValues<ReservationStatus>().Select((s, i) => (s, i)))
            await AddAsync($"34ABC10{i}", Local(25, 12 + i), Local(25, 13 + i), status: status);

        var list = await _t.Reservations.GetForStaffAsync(null, ReservationPeriod.Today, null);

        Assert.Equal(Enum.GetValues<ReservationStatus>(), list.Select(r => r.Status));
        Assert.All(list, r =>
        {
            Assert.Equal("GAZI", r.LotCode);
            Assert.False(string.IsNullOrEmpty(r.LotName));
            Assert.False(string.IsNullOrEmpty(r.SlotCode));
            Assert.Equal(40m, r.Amount);
        });
    }

    [Fact]
    public async Task Plaka_ve_otopark_suzgeci()
    {
        await AddAsync("34ABC123", Local(25, 12), Local(25, 13));
        await AddAsync("06ABC999", Local(25, 14), Local(25, 15), "AVM");
        await AddAsync("ANON:ABC123", Local(20, 14), Local(20, 15));
        var avm = await _t.Db.ParkingLots.SingleAsync(l => l.Code == "AVM");

        Assert.Equal(["34ABC123"], await PlatesAsync(null, " 34 abc 1"));
        Assert.Equal(["06ABC999", "34ABC123"], await PlatesAsync(null, "abc")); // anonim kayıt eşleşmez
        Assert.Equal(["06ABC999"], await PlatesAsync(null, null, avm.Id));
        Assert.Empty(await PlatesAsync(null, "--")); // plaka karakteri yok: tüm liste dökülmez
    }

    [Fact]
    public async Task Uc_nokta_donemi_dogrular_ve_yalniz_personele_aciktir()
    {
        await AddAsync("34ABC123", Local(25, 12), Local(25, 13));
        await AddAsync("06ABC999", Local(25, 14), Local(25, 15), "AVM");
        var controller = new OperatorController(_t.Db, _t.Gate, _t.Parking, _t.Payments, _t.Audit,
            new NullRealtimeNotifier(), new AgentStatusStore(), new VehicleOwnership(_t.Db, _t.Clock), _t.Clock);

        var result = await controller.Reservations("avm", "today", null, _t.Reservations, default);
        var list = Assert.IsType<List<ReservationDto>>(Assert.IsType<OkObjectResult>(result.Result).Value);
        Assert.Equal("06ABC999", Assert.Single(list).Plate);

        var bad = await Assert.ThrowsAsync<AppException>(() => controller.Reservations(null, "dün", null, _t.Reservations, default));
        Assert.Equal(400, bad.StatusCode);
        var lot = await Assert.ThrowsAsync<AppException>(() => controller.Reservations("YOK", null, null, _t.Reservations, default));
        Assert.Equal(404, lot.StatusCode);
        Assert.Equal("Operator,Admin", typeof(OperatorController).GetCustomAttribute<AuthorizeAttribute>()!.Roles);
    }
}

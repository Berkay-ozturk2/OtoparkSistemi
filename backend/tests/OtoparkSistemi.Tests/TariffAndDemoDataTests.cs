using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Controllers;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Hubs;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Çakışan tarife dilimi kabul edilmez; demo verisi yeniden üretilince gelir katlanmaz.</summary>
public sealed class TariffAndDemoDataTests : IDisposable
{
    private readonly TestDb _t = new();
    private readonly AdminController _admin;

    public TariffAndDemoDataTests() =>
        _admin = new AdminController(_t.Db, _t.Parking, null!, _t.Permits, _t.Audit, new NullRealtimeNotifier(), _t.Anonymizer,
            new HubConnectionRegistry(), _t.Clock)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext
                {
                    User = new ClaimsPrincipal(new ClaimsIdentity([new Claim("sub", "999999"), new Claim("email", "admin@test.co")], "test"))
                }
            }
        };

    public void Dispose() => _t.Dispose();

    private async Task<int> SetTariffsAsync(params (int Min, int Max)[] ranges)
    {
        await _t.Db.Tariffs.ExecuteDeleteAsync();
        _t.Db.ChangeTracker.Clear();
        foreach (var (min, max) in ranges)
            _t.Db.Tariffs.Add(new Tariff { Name = $"{min}-{max}", MinMinutes = min, MaxMinutes = max, Price = max, IsActive = true });
        await _t.Db.SaveChangesAsync();
        return _t.Db.Tariffs.Max(t => t.Id);
    }

    [Theory]
    [InlineData(30, 90)]   // iki dilime birden biner
    [InlineData(0, 60)]    // aynısı
    [InlineData(10, 20)]   // içinde
    [InlineData(0, 500)]   // kapsar
    public async Task Aktif_dilimle_cakisan_tarife_eklenemez(int min, int max)
    {
        await SetTariffsAsync((0, 60), (60, 120));
        var ex = await Assert.ThrowsAsync<AppException>(() => _admin.CreateTariff(new TariffRequest("Yeni", min, max, 10m, true), default));
        Assert.Equal(409, ex.StatusCode);
        Assert.Contains("0-60", ex.Message);
        Assert.Equal(2, await _t.Db.Tariffs.CountAsync());
    }

    [Fact]
    public async Task Bitisik_ve_pasif_dilim_eklenir_ama_cakisan_pasif_dilim_acilamaz()
    {
        await SetTariffsAsync((0, 60), (60, 120));
        await _admin.CreateTariff(new TariffRequest("Bitişik", 120, 180, 10m, true), default);
        await _admin.CreateTariff(new TariffRequest("Pasif", 30, 90, 10m, false), default);
        var passive = await _t.Db.Tariffs.AsNoTracking().SingleAsync(t => t.Name == "Pasif");

        var ex = await Assert.ThrowsAsync<AppException>(() => _admin.UpdateTariff(passive.Id, new TariffRequest("Pasif", 30, 90, 10m, true), default));
        Assert.Equal(409, ex.StatusCode);
        Assert.False((await _t.Db.Tariffs.AsNoTracking().SingleAsync(t => t.Id == passive.Id)).IsActive);
    }

    [Fact]
    public async Task Dilim_kendisiyle_cakismaz_komsusuna_tasamaz()
    {
        var last = await SetTariffsAsync((0, 60), (60, 120));
        await _admin.UpdateTariff(last, new TariffRequest("60-120", 60, 150, 25m, null), default);
        Assert.Equal(150, (await _t.Db.Tariffs.AsNoTracking().SingleAsync(t => t.Id == last)).MaxMinutes);
        await Assert.ThrowsAsync<AppException>(() => _admin.UpdateTariff(last, new TariffRequest("60-120", 59, 150, 25m, null), default));
    }

    [Fact]
    public async Task Demo_verisi_ikinci_kez_uretilince_eskisinin_yerine_gecer_gercek_kayitlar_kalir()
    {
        // Gerçek araç: girdi, ödedi, çıktı
        await _t.Gate.ProcessAsync(new GateInput(null, GateType.Entry, "34REA123", 1d, true, IsManual: false));
        _t.Clock.Advance(TimeSpan.FromHours(1));
        var real = await _t.Db.ParkingSessions.SingleAsync();
        await _t.Payments.CashPaymentAsync(real.Id, "o@test.co");
        await _t.Gate.ProcessAsync(new GateInput(null, GateType.Exit, "34REA123", 1d, true, IsManual: false));

        var demo = new DemoDataService(_t.Db, _t.Parking, _t.Clock);
        await demo.GenerateAsync();
        // Görevli bir demo aracından ücret alıp çıkardı: artık gerçek işlem kaydı
        _t.Db.ChangeTracker.Clear();
        var touched = await _t.Db.ParkingSessions.OrderBy(s => s.EntryTime).FirstAsync(s => s.Status == SessionStatus.Active);
        await _t.Payments.CashPaymentAsync(touched.Id, "o@test.co");
        // Mahremiyet yayını demo oturumlarına da sıra numarası yazar; yine de demo sayılmalıdır
        await _t.Db.ParkingSessions.Where(s => s.Status == SessionStatus.Completed).ExecuteUpdateAsync(s => s.SetProperty(x => x.DailyEntryRank, 1));
        _t.Db.ChangeTracker.Clear();

        var second = await demo.GenerateAsync();

        Assert.Equal(second.Payments, await _t.Db.Payments.CountAsync(p => p.TransactionId!.StartsWith("DEMO-")));
        Assert.Equal(second.Sessions + second.ActiveSessions + second.AbandonedSessions + 2, await _t.Db.ParkingSessions.CountAsync());
        Assert.True(await _t.Db.ParkingSessions.AnyAsync(s => s.Id == real.Id));
        Assert.True(await _t.Db.ParkingSessions.AnyAsync(s => s.Id == touched.Id));
        Assert.Equal(2, await _t.Db.Payments.CountAsync(p => !p.TransactionId!.StartsWith("DEMO-") && p.SessionId != null));
    }
}

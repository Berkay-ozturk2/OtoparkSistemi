using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class TariffTests
{
    [Fact]
    public async Task EditorBlocksOverlapsAndGapsAndCalculatesWithTheDraft()
    {
        var api = new MockApiClient();
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        var editor = new TariffViewModel(api, true, CancellationToken.None);
        await editor.RefreshCommand.ExecuteAsync(null);

        editor.Rows[1].Start = "59";
        await editor.SaveCommand.ExecuteAsync(null);
        Assert.Contains("çakışıyor", editor.Error);
        editor.Rows[1].Start = "61";
        await editor.SaveCommand.ExecuteAsync(null);
        Assert.Contains("boş kaldı", editor.Error);
        editor.Rows[1].Start = "60";
        editor.Rows[1].Price = "48,50";
        await editor.CalculateCommand.ExecuteAsync(null);
        Assert.Contains("48,50 TL", editor.Estimate);
        Assert.Single(await api.GetTariffHistoryAsync());
        await editor.SaveCommand.ExecuteAsync(null);
        Assert.Null(editor.Error);
        Assert.Equal(48.50m, (await api.GetTariffConfigurationAsync()).Slices[1].Price);
        Assert.Contains(await api.GetAuditLogsAsync(), entry => entry.Action == "Tarife sürümü kaydedildi");
    }

    [Fact]
    public async Task FutureVersionActivatesAtMidnightInTurkey()
    {
        var clock = new MutableClock { Now = new(2026, 12, 1, 20, 59, 0, TimeSpan.Zero) };
        var api = new MockApiClient(clock);
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        var baseline = await api.GetTariffConfigurationAsync();
        var effective = new DateOnly(2026, 12, 2);
        await api.SaveTariffConfigurationAsync(baseline, baseline with { DailyMaxFee = 120m, EffectiveFrom = effective });

        Assert.Equal(100m, (await api.GetTariffConfigurationAsync()).DailyMaxFee);
        var history = (await api.GetTariffHistoryAsync())[0];
        Assert.Equal(effective, history.EffectiveFrom);
        Assert.Equal("Tarife sürümü zamanlandı", history.Action);
        clock.Now = clock.Now.AddMinutes(1);
        Assert.Equal(120m, (await api.GetTariffConfigurationAsync()).DailyMaxFee);
    }

    [Theory]
    [InlineData(900, 0)]
    [InlineData(901, 30)]
    [InlineData(3600, 30)]
    [InlineData(3601, 45)]
    [InlineData(86400, 100)]
    [InlineData(90000, 130)]
    public void PricingMatchesInclusiveBoundariesAndFullDays(int seconds, int expected)
    {
        Tariff[] slices = [new(1, "İlk saat", 0, 60, 30m, true), new(2, "Sonrası", 60, 1440, 45m, true)];
        Assert.Equal((decimal)expected, TariffPricing.Calculate(TimeSpan.FromSeconds(seconds), slices, 15, 100m));
    }

    private sealed class MutableClock : TimeProvider
    {
        public DateTimeOffset Now { get; set; }
        public override DateTimeOffset GetUtcNow() => Now;
    }
}

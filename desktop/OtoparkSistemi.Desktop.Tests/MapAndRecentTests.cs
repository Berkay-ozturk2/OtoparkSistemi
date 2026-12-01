using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class MapAndRecentTests
{
    [Fact]
    public async Task MapShowsZonesAndOnlyAssignedVehicleDetails()
    {
        var api = new MockApiClient();
        await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var map = new MapViewModel(api, UserRole.Operator, true, CancellationToken.None);
        await map.ActivateCommand.ExecuteAsync(null);
        Assert.Equal(24, map.VisibleSpots.Count);
        Assert.True(map.VisibleSpots.Single(tile => tile.Spot.Code == "B03").IsOverdue);
        map.SelectedZone = map.Zones.Single(zone => zone.Code == "A");
        Assert.Equal(12, map.VisibleSpots.Count);
        Assert.All(map.VisibleSpots, tile => Assert.Equal("A", tile.Spot.ZoneCode));
        await map.InspectCommand.ExecuteAsync(map.VisibleSpots.Single(tile => tile.Spot.Code == "A02"));
        Assert.Equal("06ABC123", map.Detail?.Plate);
        await map.InspectCommand.ExecuteAsync(map.VisibleSpots.Single(tile => tile.Spot.Code == "A01"));
        Assert.Null(map.Detail?.Plate);
    }

    [Fact]
    public async Task RecentFiltersMatchDateSourceAndSpacedPlate()
    {
        var api = new MockApiClient();
        await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var recent = new RecentViewModel(api, true, CancellationToken.None);
        await recent.RefreshCommand.ExecuteAsync(null);
        recent.Date = null;
        Assert.Equal(3, recent.Rows.Count);
        recent.Source = recent.Sources.Single(source => source.Value == OperationSource.Manual);
        var manual = Assert.Single(recent.Rows);
        Assert.Equal(MockApiClient.OperatorEmail, manual.Actor);
        recent.Date = DateTime.MinValue;
        Assert.Empty(recent.Rows);
        recent.Date = null;
        recent.Source = recent.Sources[0];
        recent.Plate = "06 ABC 1";
        var row = Assert.Single(recent.Rows);
        Assert.Equal("A02", row.Spot);
        Assert.Contains("TL", row.Fee);
    }
}

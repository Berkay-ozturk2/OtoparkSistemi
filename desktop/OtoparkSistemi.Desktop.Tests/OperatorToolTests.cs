using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class OperatorToolTests
{
    [Fact]
    public async Task QueueValidatesDraftsAndRecordsTheRejectionReason()
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var shell = new ShellViewModel(user, true, api, new MockRealtimeService(api), _ => { });
        shell.SelectedPage = Assert.Single(shell.Pages, page => page.Label == "Onay Kuyruğu");
        var queue = shell.Queue;
        var first = queue.Items[0];
        queue.Selected = first;
        queue.Plate = "99 ABC 123";
        await queue.ApproveCommand.ExecuteAsync(null);
        Assert.Contains("Geçerli", queue.Error);
        await queue.RejectCommand.ExecuteAsync(null);
        Assert.Contains("gerekçe", queue.Error);
        Assert.Contains(first, queue.Items);
        queue.Reason = "Görüntü bulanık";
        await queue.RejectCommand.ExecuteAsync(null);
        Assert.DoesNotContain(first, queue.Items);
        queue.Selected = Assert.Single(queue.Items);
        queue.Plate = "06 YZ 991";
        await queue.ApproveCommand.ExecuteAsync(null);
        Assert.Empty(queue.Items);
        Assert.Contains(await api.GetActiveSessionsAsync(), session => session.Plate == "06YZ991");
        await shell.SignOutCommand.ExecuteAsync(null);
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        Assert.Contains(await api.GetAuditLogsAsync(), entry => entry.Details?.Contains("Görüntü bulanık") == true);
    }

    [Fact]
    public async Task ManualLookupShowsFeeAndSpotRestrictionAndPosAllowsExit()
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var shell = new ShellViewModel(user, true, api, new MockRealtimeService(api), _ => { });
        shell.SelectedPage = Assert.Single(shell.Pages, page => page.Label == "Manuel İşlem");
        var manual = shell.Manual;
        manual.Plate = "06 ABC 123";
        await manual.FindCommand.ExecuteAsync(null);
        Assert.Equal("06ABC123", manual.ActiveSession?.Plate);
        Assert.Contains("Ödenecek tutar", manual.VehicleStatus);
        manual.SelectedSpot = manual.Spots.First(spot => spot.Type == SlotType.Disabled);
        await manual.AssignCommand.ExecuteAsync(null);
        Assert.Contains("engelli park yerine atanamaz", manual.Error);
        await manual.ExitCommand.ExecuteAsync(null);
        Assert.Contains("ödeme gerekli", manual.Error);
        await manual.PosCommand.ExecuteAsync(null);
        Assert.True(manual.ActiveSession?.IsPaid);
        await manual.ExitCommand.ExecuteAsync(null);
        Assert.Null(manual.Error);
        Assert.Null(manual.ActiveSession);
        await shell.SignOutCommand.ExecuteAsync(null);
    }
}

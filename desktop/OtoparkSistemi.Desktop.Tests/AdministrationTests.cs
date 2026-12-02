using System.Text;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class AdministrationTests
{
    [Fact]
    public async Task AbandonedThresholdNotificationAndCloseShareTheSessionState()
    {
        var api = await LoginAdminAsync();
        var model = new AbandonedViewModel(api, true, CancellationToken.None);
        await model.RefreshCommand.ExecuteAsync(null);
        Assert.Single(model.Rows);
        model.Threshold = "32";
        await model.SaveThresholdCommand.ExecuteAsync(null);
        Assert.Empty(model.Rows);
        Assert.False((await api.GetSpotDetailAsync(15)).IsOverdue);
        model.Threshold = "24";
        await model.SaveThresholdCommand.ExecuteAsync(null);
        var row = Assert.Single(model.Rows);
        model.Selected = row;
        await model.NotifyCommand.ExecuteAsync(null);

        api.Logout();
        await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(3));
        AbandonedNotified? notice = null;
        await foreach (var update in new MockRealtimeService(api, TimeSpan.FromMilliseconds(5)).WatchAsync(timeout.Token))
        {
            if (update is not AbandonedNotified delivered) continue;
            notice = delivered;
            break;
        }
        Assert.Equal(row.Vehicle.Id, notice?.SessionId);
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        await model.CloseAsync(row);
        Assert.Empty(model.Rows);
        Assert.Null((await api.GetSpotDetailAsync(15)).SessionId);
    }

    [Fact]
    public async Task SpotTypeChangesLayoutAndAuditCsvHonorsCurrentFilter()
    {
        var api = await LoginAdminAsync();
        var model = new LotStructureViewModel(api, CancellationToken.None);
        await model.RefreshCommand.ExecuteAsync(null);
        model.Selected = model.Spots.Single(item => item.Code == "A01");
        model.Type = SlotType.Standard;
        await model.SaveCommand.ExecuteAsync(null);
        Assert.Equal(SlotType.Standard, (await api.GetLayoutAsync("GAZI")).Slots.Single(item => item.Code == "A01").Type);

        var audit = new AuditLogViewModel(api, CancellationToken.None);
        await audit.RefreshCommand.ExecuteAsync(null);
        audit.Search = "A01";
        Assert.Single(audit.Rows);
        var csv = Encoding.UTF8.GetString(audit.CreateCsv());
        Assert.Contains("Cep güncellendi", csv);
        Assert.DoesNotContain("Oturum açıldı", csv);
    }

    [Fact]
    public async Task DeleteRequestRequiresNoteAndConfirmationBeforeAnonymizing()
    {
        var api = await LoginAdminAsync();
        var model = new PrivacyViewModel(api, CancellationToken.None);
        await model.RefreshCommand.ExecuteAsync(null);
        var row = Assert.Single(model.Rows);
        model.Selected = row;
        model.Status = PrivacyRequestStatus.Resolved;
        await model.SaveAsync(_ => throw new InvalidOperationException("No confirmation without a note."));
        Assert.Contains("sonuç notu", model.Error);
        model.Note = "Talep tamamlandı.";
        await model.SaveAsync(_ => false);
        Assert.Equal(PrivacyRequestStatus.Open, (await api.GetPrivacyRequestsAsync())[0].Status);
        await model.SaveAsync(_ => true);
        var updated = Assert.Single(await api.GetPrivacyRequestsAsync());
        Assert.Equal(PrivacyRequestStatus.Resolved, updated.Status);
        Assert.Equal("Talep tamamlandı.", updated.Note);
        Assert.DoesNotContain(await api.GetRecentOperationsAsync(), item => item.Plate == row.Request.Plate);
    }

    private static async Task<MockApiClient> LoginAdminAsync()
    {
        var api = new MockApiClient();
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        return api;
    }
}

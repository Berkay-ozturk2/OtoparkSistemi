using System.Net;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class StaffWorkspaceTests
{
    [Theory]
    [InlineData(MockApiClient.OperatorEmail, UserRole.Operator, "Canlı Operasyon", 6)]
    [InlineData(MockApiClient.AdminEmail, UserRole.Admin, "Gösterge Paneli", 14)]
    public async Task LoginOpensTheRoleMenuAndSignOutStopsTheSession(
        string email, UserRole role, string initialPage, int pageCount)
    {
        var api = new MockApiClient();
        var realtime = new MockRealtimeService(api);
        ShellViewModel? workspace = null;
        var signedOut = false;
        var login = new LoginViewModel(api, true, user =>
        {
            workspace = new ShellViewModel(user, true, api, realtime, _ => signedOut = true);
            workspace.StartRealtime();
        }) { Email = email };

        await login.SubmitAsync(MockApiClient.DemoPassword);

        Assert.NotNull(workspace);
        Assert.Equal(role, workspace.User.Role);
        Assert.Equal(initialPage, workspace.SelectedPage?.Label);
        Assert.Equal(pageCount, workspace.Pages.Count);
        Assert.Contains(workspace.Pages, page => page.Label == "Onay Kuyruğu");
        Assert.Contains(workspace.Pages, page => page.Label == "Canlı Operasyon");
        Assert.Equal(RealtimeState.Connected, workspace.ConnectionState);
        Assert.Equal(role == UserRole.Admin, workspace.Pages.Any(page => page.Label == "Kullanıcılar"));
        await workspace.SignOutCommand.ExecuteAsync(null);
        Assert.True(signedOut);
        Assert.Equal(RealtimeState.Disconnected, workspace.ConnectionState);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Assert.ThrowsAsync<ApiException>(() => api.GetMeAsync())).StatusCode);
    }

    [Fact]
    public async Task LiveOperationsApprovesAndCarriesAPlateToManualWithoutSubmittingIt()
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var workspace = new ShellViewModel(user, true, api, new MockRealtimeService(api), _ => { });
        try
        {
            workspace.StartRealtime();
            var screen = Assert.IsType<LiveOperationsViewModel>(workspace.ActiveTool);
            var lot = Assert.IsType<ParkingLotSummary>(screen.Map.SelectedLot);
            Assert.NotEmpty(screen.Map.VisibleSpots);
            Assert.Equal(lot.Code, screen.SelectedCamera?.LotCode);
            Assert.All(screen.Queue.Items, item => Assert.Equal(lot.Code, item.LotCode));

            var pending = screen.Queue.Items[0];
            screen.Queue.Selected = pending;
            screen.Queue.Plate = "06 QZ 442";
            await screen.Queue.ApproveCommand.ExecuteAsync(null);
            Assert.DoesNotContain(screen.Queue.Items, item => item.Id == pending.Id);
            Assert.NotNull(screen.Queue.Message);

            screen.Queue.Selected = Assert.Single(screen.Queue.Items);
            screen.Queue.Plate = "34 QZ 443";
            await screen.OpenManualCommand.ExecuteAsync(null);
            var manual = Assert.IsType<ManualViewModel>(workspace.ActiveTool);
            Assert.Equal(lot.Code, manual.SelectedLot?.Code);
            Assert.Equal("34 QZ 443", manual.Plate);
            Assert.Null(manual.ActiveSession);
            Assert.Single(await api.GetReviewQueueAsync(lot.Code));
        }
        finally
        {
            await workspace.SignOutCommand.ExecuteAsync(null);
        }
    }

    [Fact]
    public async Task LiveOperationsFindsAnActivePlateAndClearsTheResultWhenTheInputChanges()
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var workspace = new ShellViewModel(user, true, api, new MockRealtimeService(api), _ => { });
        try
        {
            var screen = Assert.IsType<LiveOperationsViewModel>(workspace.ActiveTool);
            screen.SearchPlate = "06 abc 123";
            await screen.SearchCommand.ExecuteAsync(null);
            Assert.Equal("06ABC123", screen.LastSearchedPlate);
            Assert.StartsWith("Araç içeride", screen.Message);

            screen.SearchPlate = "35 xyz 789";
            Assert.Null(screen.LastSearchedPlate);
            await screen.SearchCommand.ExecuteAsync(null);
            Assert.Equal("Bu plakaya ait açık giriş bulunamadı.", screen.Message);
            await screen.OpenSearchedPlateCommand.ExecuteAsync(null);
            var manual = Assert.IsType<ManualViewModel>(workspace.ActiveTool);
            Assert.Equal("35XYZ789", manual.Plate);
            Assert.Equal(screen.Map.SelectedLot?.Code, manual.SelectedLot?.Code);
        }
        finally
        {
            await workspace.SignOutCommand.ExecuteAsync(null);
        }
    }

    [Fact]
    public async Task QuickLoginSavesOnlyAnOptedInSuccessfulTestAccountLogin()
    {
        var api = new MockApiClient();
        var stored = new List<(string Email, string Password)>();
        var login = new LoginViewModel(api, false, _ => { })
        {
            QuickLoginAccounts = [new("Görevli", MockApiClient.OperatorEmail, null)],
            SaveQuickLoginPassword = (email, password) => stored.Add((email, password)),
            Email = MockApiClient.OperatorEmail
        };

        Assert.True(login.CanSaveQuickLoginPassword);
        await login.SubmitAsync(MockApiClient.DemoPassword);
        Assert.Empty(stored);

        login.SavePasswordForQuickLogin = true;
        await login.SubmitAsync("hatalı-parola");
        Assert.Empty(stored);

        await login.SubmitAsync(MockApiClient.DemoPassword);
        Assert.Equal((MockApiClient.OperatorEmail, MockApiClient.DemoPassword), Assert.Single(stored));

        login.Email = MockApiClient.AdminEmail;
        Assert.False(login.SavePasswordForQuickLogin);
        Assert.False(login.CanSaveQuickLoginPassword);
    }

    [Fact]
    public async Task LoginShowsValidationAndDriverErrorsWithoutOpeningWorkspace()
    {
        var api = new MockApiClient();
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        await api.CreateUserAsync(new("Örnek Sürücü", "surucu@example.test", null, MockApiClient.DemoPassword, UserRole.Driver));
        api.Logout();
        var login = new LoginViewModel(api, true, _ => Assert.Fail("Giriş ekranı açık kalmalı."));

        await login.SubmitAsync("");
        Assert.Equal("E-posta ve parolanızı girin.", login.ErrorMessage);
        login.Email = "surucu@example.test";
        await login.SubmitAsync("hatalı");
        Assert.Equal("E-posta veya parola hatalı.", login.ErrorMessage);
        await login.SubmitAsync(MockApiClient.DemoPassword);
        Assert.Contains("Sürücüler web sitesini kullanmalıdır.", login.ErrorMessage);
        Assert.False(login.IsBusy);
    }
}

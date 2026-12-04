using System.Net;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class StaffWorkspaceTests
{
    [Theory]
    [InlineData(MockApiClient.OperatorEmail, UserRole.Operator, "Canlı Kamera", 5)]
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
        Assert.Equal(RealtimeState.Connected, workspace.ConnectionState);
        Assert.Equal(role == UserRole.Admin, workspace.Pages.Any(page => page.Label == "Kullanıcılar"));
        Assert.Equal(role == UserRole.Admin, workspace.Pages.Any(page => page.Label == "Veri Mahremiyeti"));
        await workspace.SignOutCommand.ExecuteAsync(null);
        Assert.True(signedOut);
        Assert.Equal(RealtimeState.Disconnected, workspace.ConnectionState);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Assert.ThrowsAsync<ApiException>(() => api.GetMeAsync())).StatusCode);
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

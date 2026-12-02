using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class UsersTests
{
    [Fact]
    public async Task StaffListExcludesDriversAndProvidesSearchAndSuccessfulLogin()
    {
        var (api, admin, users) = await CreateAsync();
        await api.CreateUserAsync(new("Örnek Sürücü", "driver@example.test", null, "Random-local-test", UserRole.Driver));
        await users.RefreshCommand.ExecuteAsync(null);
        Assert.DoesNotContain(users.Rows, row => row.Account.Role == UserRole.Driver);
        Assert.NotNull(users.Rows.Single(row => row.Account.Id == admin.Id).LastLogin);
        users.RoleFilter = users.RoleFilters.Single(item => item.Value == UserRole.Operator);
        Assert.Equal(2, users.Rows.Count);
        users.Search = "operator2@";
        Assert.Single(users.Rows);
    }

    [Fact]
    public async Task CreateRequiresConfirmationAndReturnsPasswordOnce()
    {
        var (api, _, users) = await CreateAsync();
        users.FullName = "Örnek Personel";
        users.Email = "new-staff@example.test";
        Assert.Null(await users.SaveAsync(_ => false));
        Assert.DoesNotContain(await api.GetUsersAsync(), user => user.Email == users.Email);

        var credential = Assert.IsType<CreatedStaffCredential>(await users.SaveAsync(change => change.Existing is null));
        Assert.Equal(24, credential.Password.Length);
        Assert.Null(await users.SaveAsync(_ => true));
        api.Logout();
        Assert.Equal(UserRole.Operator, (await api.LoginAsync(credential.Email, credential.Password)).Role);
    }

    [Fact]
    public async Task AdminCannotDemoteSelfButCanConfirmOtherStatusAndRoleChanges()
    {
        var (api, admin, users) = await CreateAsync();
        users.Selected = users.Rows.Single(row => row.Account.Id == admin.Id);
        Assert.False(users.CanEditStatus);
        users.Role = UserRole.Operator;
        await users.SaveAsync(_ => throw new InvalidOperationException("Invalid change should not open confirmation."));
        Assert.Contains("Kendi hesabınızı", users.Error);

        users.Selected = users.Rows.Single(row => row.Account.Email == MockApiClient.OperatorEmail);
        users.Role = UserRole.Admin;
        users.IsActive = false;
        await users.SaveAsync(_ => false);
        Assert.True((await api.GetUsersAsync()).Single(row => row.Email == MockApiClient.OperatorEmail).IsActive);
        await users.SaveAsync(_ => true);
        var updated = (await api.GetUsersAsync()).Single(row => row.Email == MockApiClient.OperatorEmail);
        Assert.False(updated.IsActive);
        Assert.Equal(UserRole.Admin, updated.Role);
        users.IsActive = true;
        await users.SaveAsync(_ => true);
        Assert.True((await api.GetUsersAsync()).Single(row => row.Email == MockApiClient.OperatorEmail).IsActive);
    }

    private static async Task<(MockApiClient Api, User Admin, UsersViewModel Users)> CreateAsync()
    {
        var api = new MockApiClient();
        var admin = await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        var users = new UsersViewModel(api, admin.Id, CancellationToken.None);
        await users.RefreshCommand.ExecuteAsync(null);
        return (api, admin, users);
    }
}

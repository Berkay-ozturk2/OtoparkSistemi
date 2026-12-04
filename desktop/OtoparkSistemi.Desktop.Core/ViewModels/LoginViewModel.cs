using System.Net;
using CommunityToolkit.Mvvm.ComponentModel;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed record QuickLoginAccount(string Label, string Email, string? Password);

public sealed partial class LoginViewModel(
    IApiClient api, bool useMock, Action<User> openWorkspace, CancellationToken appStopping = default) : ObservableObject
{
    [ObservableProperty]
    private string _email = "";

    [ObservableProperty]
    private bool _rememberMe;

    [ObservableProperty]
    private bool _isBusy;

    [ObservableProperty]
    private string? _errorMessage;

    public bool UseMock { get; } = useMock;
    public IReadOnlyList<QuickLoginAccount> QuickLoginAccounts { get; init; } = [];
    public bool HasQuickLoginAccounts => QuickLoginAccounts.Count > 0;

    public Task SubmitAsync(string password) => RunAsync(async () =>
    {
        if (string.IsNullOrWhiteSpace(Email) || string.IsNullOrWhiteSpace(password))
        {
            ErrorMessage = "E-posta ve parolanızı girin.";
            return;
        }

        var user = await api.LoginAsync(Email, password, RememberMe, appStopping);
        OpenWorkspace(user);
    });

    public Task RestoreSessionAsync() => RunAsync(async () =>
    {
        try
        {
            OpenWorkspace(await api.GetMeAsync(appStopping));
        }
        catch (ApiException exception) when (exception.StatusCode == HttpStatusCode.Unauthorized)
        {
            // Kayıtlı oturum bulunmadığında giriş formu hazır kalır.
        }
        catch (ApiException exception) when (exception.StatusCode is HttpStatusCode.Forbidden or HttpStatusCode.NotFound)
        {
            api.Logout();
            throw;
        }
    });

    private void OpenWorkspace(User user)
    {
        appStopping.ThrowIfCancellationRequested();
        if (user.Role is not (UserRole.Operator or UserRole.Admin))
            throw new ApiException(HttpStatusCode.Forbidden, User.StaffOnlyMessage);
        openWorkspace(user);
    }

    private async Task RunAsync(Func<Task> authenticate)
    {
        if (IsBusy || appStopping.IsCancellationRequested)
            return;

        ErrorMessage = null;
        IsBusy = true;
        try
        {
            await authenticate();
        }
        catch (ApiException exception)
        {
            ErrorMessage = exception.Message;
        }
        catch (OperationCanceledException) when (appStopping.IsCancellationRequested)
        {
        }
        finally
        {
            IsBusy = false;
        }
    }
}

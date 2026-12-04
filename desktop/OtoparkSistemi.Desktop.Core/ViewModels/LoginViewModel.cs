using System.Net;
using CommunityToolkit.Mvvm.ComponentModel;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed record QuickLoginAccount(string Label, string Email, string? Password)
{
    public string PasswordStatus => string.IsNullOrEmpty(Password) ? "İlk girişte parolayı girin" : "Parola hazır";
}

public sealed partial class LoginViewModel(
    IApiClient api, bool useMock, Action<User> openWorkspace, CancellationToken appStopping = default) : ObservableObject
{
    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(CanSaveQuickLoginPassword))]
    private string _email = "";

    [ObservableProperty]
    private bool _rememberMe;

    [ObservableProperty]
    private bool _savePasswordForQuickLogin;

    [ObservableProperty]
    private bool _isBusy;

    [ObservableProperty]
    private string? _errorMessage;

    public bool UseMock { get; } = useMock;
    public IReadOnlyList<QuickLoginAccount> QuickLoginAccounts { get; init; } = [];
    public Action<string, string>? SaveQuickLoginPassword { get; init; }
    public bool HasQuickLoginAccounts => QuickLoginAccounts.Count > 0;
    public bool CanSaveQuickLoginPassword => SaveQuickLoginPassword is not null && MatchesQuickLoginAccount(Email);

    partial void OnEmailChanged(string value) => SavePasswordForQuickLogin = false;

    private bool MatchesQuickLoginAccount(string email) =>
        QuickLoginAccounts.Any(account => string.Equals(account.Email, email.Trim(), StringComparison.OrdinalIgnoreCase));

    public Task SubmitAsync(string password) => RunAsync(async () =>
    {
        if (string.IsNullOrWhiteSpace(Email) || string.IsNullOrWhiteSpace(password))
        {
            ErrorMessage = "E-posta ve parolanızı girin.";
            return;
        }

        var email = Email.Trim();
        var saveForQuickLogin = SavePasswordForQuickLogin && CanSaveQuickLoginPassword;
        var user = await api.LoginAsync(email, password, RememberMe, appStopping);
        if (saveForQuickLogin && user.Role is (UserRole.Operator or UserRole.Admin) &&
            string.Equals(user.Email, email, StringComparison.OrdinalIgnoreCase) &&
            !appStopping.IsCancellationRequested)
            SaveQuickLoginPassword?.Invoke(user.Email, password);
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

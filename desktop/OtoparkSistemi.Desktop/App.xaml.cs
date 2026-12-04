using System.IO;
using System.Windows;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.Camera;
using OtoparkSistemi.Desktop.Core.Navigation;
using OtoparkSistemi.Desktop.Core.ViewModels;
using OtoparkSistemi.Desktop.Services;

namespace OtoparkSistemi.Desktop;

public partial class App : Application
{
    private IHost? _host;

    protected override async void OnStartup(StartupEventArgs e)
    {
        base.OnStartup(e);

        try
        {
            // Tek dosyalı yayında BaseDirectory, gömülü bağımlılıkların açıldığı klasördür.
            var processPath = Environment.ProcessPath;
            var contentRoot = string.Equals(Path.GetFileName(processPath), "dotnet.exe", StringComparison.OrdinalIgnoreCase)
                ? AppContext.BaseDirectory
                : Path.GetDirectoryName(processPath) ?? AppContext.BaseDirectory;
            var builder = Host.CreateApplicationBuilder(new HostApplicationBuilderSettings
            {
                Args = e.Args,
                ContentRootPath = contentRoot
            });

            builder.Services.AddDesktopClients(builder.Configuration);
            builder.Services.AddSingleton<INavigationService, NavigationService>();
            builder.Services.AddSingleton<MainWindow>();

            _host = builder.Build();
            await _host.StartAsync();

            var services = _host.Services;
            var navigation = services.GetRequiredService<INavigationService>();
            var api = services.GetRequiredService<IApiClient>();
            var realtime = services.GetRequiredService<IRealtimeService>();
            var appStopping = services.GetRequiredService<IHostApplicationLifetime>().ApplicationStopping;
            var useMock = builder.Configuration.GetValue("UseMock", false);
            var cameraStream = services.GetService<MjpegStreamService>();
            var isCloudTest = !useMock && string.Equals(builder.Configuration["ApiBaseUrl"]?.Trim().TrimEnd('/'),
                "https://sharkpark-api-test.onrender.com", StringComparison.OrdinalIgnoreCase);
            var quickLoginStore = isCloudTest
                ? new DpapiQuickLoginStore(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "OtoparkSistemi"))
                : null;

            void StoreTestPassword(string email, string password)
            {
                if (quickLoginStore?.TrySavePassword(email, password) == true) return;
                MessageBox.Show("Giriş başarılı. Hızlı giriş parolası bu Windows hesabına kaydedilemedi.",
                    "Otopark Sistemi", MessageBoxButton.OK, MessageBoxImage.Warning);
            }

            LoginViewModel ShowLogin(string? error)
            {
                var login = new LoginViewModel(api, useMock, OpenWorkspace, appStopping)
                {
                    ErrorMessage = error,
                    QuickLoginAccounts = useMock ? DemoAccounts : quickLoginStore?.LoadAccounts() ?? [],
                    SaveQuickLoginPassword = quickLoginStore is null ? null : StoreTestPassword
                };
                navigation.NavigateTo(login);
                return login;
            }

            void OpenWorkspace(User user)
            {
                var shell = new ShellViewModel(user, useMock, api, realtime, error => ShowLogin(error), appStopping, cameraStream);
                navigation.NavigateTo(shell);
                shell.StartRealtime();
            }

            var initialLogin = ShowLogin(null);

            MainWindow = services.GetRequiredService<MainWindow>();
            MainWindow.Show();
            await initialLogin.RestoreSessionAsync();
        }
        catch (Exception exception)
        {
            MessageBox.Show($"Uygulama başlatılamadı.\n\n{exception.Message}", "Otopark Sistemi",
                MessageBoxButton.OK, MessageBoxImage.Error);
            Shutdown(1);
        }
    }

    private static readonly IReadOnlyList<QuickLoginAccount> DemoAccounts =
    [
        new("Görevli", MockApiClient.OperatorEmail, MockApiClient.DemoPassword),
        new("Yönetici", MockApiClient.AdminEmail, MockApiClient.DemoPassword)
    ];

    protected override void OnExit(ExitEventArgs e)
    {
        try
        {
            using var host = _host;
            host?.StopAsync(TimeSpan.FromSeconds(5)).GetAwaiter().GetResult();
        }
        finally
        {
            base.OnExit(e);
        }
    }
}

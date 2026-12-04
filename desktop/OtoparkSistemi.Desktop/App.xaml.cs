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
            var quickLoginAccounts = GetQuickLoginAccounts(builder.Configuration, useMock);

            LoginViewModel ShowLogin(string? error)
            {
                var login = new LoginViewModel(api, useMock, OpenWorkspace, appStopping)
                {
                    ErrorMessage = error,
                    QuickLoginAccounts = quickLoginAccounts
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

    private static IReadOnlyList<QuickLoginAccount> GetQuickLoginAccounts(IConfiguration config, bool useMock)
    {
        if (useMock)
        {
            return
            [
                new("Görevli", MockApiClient.OperatorEmail, MockApiClient.DemoPassword),
                new("Yönetici", MockApiClient.AdminEmail, MockApiClient.DemoPassword)
            ];
        }

        if (!string.Equals(config["ApiBaseUrl"]?.Trim().TrimEnd('/'), "https://sharkpark-api-test.onrender.com",
                StringComparison.OrdinalIgnoreCase))
            return [];

        var settingsPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "OtoparkSistemi", "quick-login.json");
        IConfiguration? localSettings = null;
        try
        {
            localSettings = new ConfigurationBuilder().AddJsonFile(settingsPath, optional: true).Build();
        }
        catch (Exception exception) when (exception is IOException or InvalidDataException or UnauthorizedAccessException)
        {
            // Yerel hızlı giriş ayarı okunamadığında normal giriş kullanılabilir.
        }

        return
        [
            new("Görevli", "operator@otopark.local", localSettings?["OperatorPassword"]),
            new("Yönetici", "admin@otopark.local", localSettings?["AdminPassword"])
        ];
    }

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

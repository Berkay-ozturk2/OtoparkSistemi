using System.Windows;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using OtoparkSistemi.Desktop.Core.Navigation;
using OtoparkSistemi.Desktop.Services;
using OtoparkSistemi.Desktop.ViewModels;

namespace OtoparkSistemi.Desktop;

public partial class App : Application
{
    private IHost? _host;

    protected override async void OnStartup(StartupEventArgs e)
    {
        base.OnStartup(e);

        try
        {
            var builder = Host.CreateApplicationBuilder(new HostApplicationBuilderSettings
            {
                Args = e.Args,
                ContentRootPath = AppContext.BaseDirectory
            });

            builder.Services.AddDesktopClients(builder.Configuration);
            builder.Services.AddSingleton<INavigationService, NavigationService>();
            builder.Services.AddTransient<ThemePreviewViewModel>();
            builder.Services.AddSingleton<MainWindow>();

            _host = builder.Build();
            await _host.StartAsync();

            var services = _host.Services;
            var navigation = services.GetRequiredService<INavigationService>();
            navigation.NavigateTo(services.GetRequiredService<ThemePreviewViewModel>());

            MainWindow = services.GetRequiredService<MainWindow>();
            MainWindow.Show();
        }
        catch (Exception exception)
        {
            MessageBox.Show($"Uygulama başlatılamadı.\n\n{exception.Message}", "Otopark Sistemi",
                MessageBoxButton.OK, MessageBoxImage.Error);
            Shutdown(1);
        }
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

using System.Net.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Services;

internal static class DesktopClientRegistration
{
    public static void AddDesktopClients(this IServiceCollection services, IConfiguration configuration)
    {
        if (configuration.GetValue("UseMock", true))
        {
            services.AddSingleton<MockApiClient>();
            services.AddSingleton<IApiClient>(provider => provider.GetRequiredService<MockApiClient>());
            services.AddSingleton<IRealtimeService, MockRealtimeService>();
            return;
        }

        var apiAddress = ReadApiAddress(configuration["ApiBaseUrl"]);
        services.AddSingleton(_ => new HttpClient(new HttpClientHandler { AllowAutoRedirect = false })
        {
            BaseAddress = apiAddress,
            Timeout = TimeSpan.FromSeconds(20)
        });
        services.AddSingleton<IAccessTokenStore>(_ => new DpapiTokenStore(apiAddress));
        services.AddSingleton<IApiClient, ApiClient>();
        services.AddSingleton<IRealtimeService>(provider => new SignalRRealtimeService(
            new Uri(apiAddress, "hubs/parking"), provider.GetRequiredService<IAccessTokenStore>()));
    }

    private static Uri ReadApiAddress(string? configuredAddress)
    {
        if (!Uri.TryCreate(configuredAddress?.Trim() ?? "http://localhost:5080", UriKind.Absolute, out var uri)
            || uri.Scheme is not ("http" or "https")
            || !string.IsNullOrEmpty(uri.UserInfo) || !string.IsNullOrEmpty(uri.Query) || !string.IsNullOrEmpty(uri.Fragment))
            throw new InvalidOperationException("ApiBaseUrl geçerli bir sunucu adresi olmalıdır.");
        return new Uri(uri.AbsoluteUri.TrimEnd('/') + "/");
    }
}

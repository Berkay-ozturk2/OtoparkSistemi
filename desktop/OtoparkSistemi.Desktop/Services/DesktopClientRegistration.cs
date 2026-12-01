using System.Net.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.Camera;

namespace OtoparkSistemi.Desktop.Services;

internal static class DesktopClientRegistration
{
    public static void AddDesktopClients(this IServiceCollection services, IConfiguration configuration)
    {
        if (configuration.GetValue("UseMock", false))
        {
            services.AddSingleton<MockApiClient>();
            services.AddSingleton<IApiClient>(provider => provider.GetRequiredService<MockApiClient>());
            services.AddSingleton<IRealtimeService, MockRealtimeService>();
            return;
        }

        var apiAddress = ReadAddress(configuration["ApiBaseUrl"], "http://localhost:5080", "ApiBaseUrl");
        var visionAddress = ReadAddress(configuration["VisionBaseUrl"], "http://localhost:8000", "VisionBaseUrl");
        services.AddSingleton(_ => new HttpClient(new HttpClientHandler { AllowAutoRedirect = false })
        {
            BaseAddress = apiAddress,
            Timeout = TimeSpan.FromSeconds(20)
        });
        services.AddSingleton<IAccessTokenStore>(_ => new DpapiTokenStore(apiAddress));
        services.AddSingleton<IApiClient, ApiClient>();
        services.AddSingleton<IRealtimeService>(provider => new SignalRRealtimeService(
            new Uri(apiAddress, "hubs/parking"), provider.GetRequiredService<IAccessTokenStore>()));
        services.AddKeyedSingleton<HttpClient>("Vision", (_, _) => new HttpClient(new HttpClientHandler
        {
            AllowAutoRedirect = false
        })
        {
            BaseAddress = visionAddress,
            Timeout = Timeout.InfiniteTimeSpan
        });
        services.AddSingleton(provider => new MjpegStreamService(provider.GetRequiredKeyedService<HttpClient>("Vision")));
    }

    private static Uri ReadAddress(string? configuredAddress, string defaultAddress, string setting)
    {
        if (!Uri.TryCreate(configuredAddress?.Trim() ?? defaultAddress, UriKind.Absolute, out var uri)
            || uri.Scheme is not ("http" or "https")
            || !string.IsNullOrEmpty(uri.UserInfo) || !string.IsNullOrEmpty(uri.Query) || !string.IsNullOrEmpty(uri.Fragment))
            throw new InvalidOperationException($"{setting} geçerli bir sunucu adresi olmalıdır.");
        return new Uri(uri.AbsoluteUri.TrimEnd('/') + "/");
    }
}

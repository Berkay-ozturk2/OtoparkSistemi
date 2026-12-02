using System.Net;
using System.Net.Http.Json;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class ApiClientTests
{
    [Fact]
    public async Task LoginMatchesServerContractAndThenSendsBearerToken()
    {
        var store = new TestTokenStore();
        using var http = CreateHttp(async (request, ct) =>
        {
            if (request.RequestUri!.AbsolutePath == "/api/auth/login")
            {
                Assert.Equal(HttpMethod.Post, request.Method);
                Assert.Null(request.Headers.Authorization);
                var body = await request.Content!.ReadFromJsonAsync<Dictionary<string, string>>(cancellationToken: ct);
                Assert.Equal(2, body!.Count);
                Assert.Equal("gorevli@example.test", body["email"]);
                Assert.Equal("test-password", body["password"]);
                return Json(HttpStatusCode.OK, new { token = "example-token", user = Profile("Operator") });
            }
            Assert.Equal("/api/auth/me", request.RequestUri.AbsolutePath);
            Assert.Equal("Bearer", request.Headers.Authorization?.Scheme);
            Assert.Equal("example-token", request.Headers.Authorization?.Parameter);
            return Json(HttpStatusCode.OK, Profile("Operator"));
        });

        var api = new ApiClient(http, store);
        var user = await api.LoginAsync(" gorevli@example.test ", "test-password", rememberMe: true);
        Assert.Equal(UserRole.Operator, user.Role);
        Assert.True(store.RememberMe);
        Assert.Equal(user, await api.GetMeAsync());
    }

    [Fact]
    public async Task DriverLoginIsRejectedBeforeTokenIsSaved()
    {
        var store = new TestTokenStore();
        using var http = CreateHttp((_, _) =>
            Task.FromResult(Json(HttpStatusCode.OK, new { token = "driver-token", user = Profile("Driver") })));
        var api = new ApiClient(http, store);

        var exception = await Assert.ThrowsAsync<ApiException>(() => api.LoginAsync("surucu@example.test", "test-password", true));
        Assert.Equal(HttpStatusCode.Forbidden, exception.StatusCode);
        Assert.Null(store.Read());
    }

    [Fact]
    public async Task ExpiredSessionIsClearedWithoutRetry()
    {
        var requests = 0;
        var store = new TestTokenStore();
        store.Save("expired-token", true);
        using var http = CreateHttp((_, _) =>
        {
            requests++;
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.Unauthorized));
        });
        var api = new ApiClient(http, store);

        var exception = await Assert.ThrowsAsync<ApiException>(() => api.GetMeAsync());
        Assert.Equal(HttpStatusCode.Unauthorized, exception.StatusCode);
        Assert.Equal("Oturumunuz sona erdi. Yeniden giriş yapın.", exception.Message);
        Assert.Null(store.Read());
        Assert.Equal(1, requests);
    }

    [Fact]
    public async Task LayoutReadsBackendFloorAndSlotTypes()
    {
        const string json = """
            {"lot":{"id":1,"code":"GAZI","name":"Gazi","mapWidth":1000,"mapHeight":600,
                    "floors":[{"floor":-1,"name":"Bodrum"}],"decor":[],"isActive":true},
             "zones":[{"id":1,"code":"A","name":"A Bölgesi","floor":-1}],
             "slots":[{"id":1,"code":"A01","lotCode":"GAZI","zoneCode":"A","floor":-1,"type":"Disabled",
                       "isOccupied":false,"isReserved":false,"hasViolation":false,"isActive":true,
                       "updatedAt":"2026-11-30T10:00:00Z","mapX":10,"mapY":20,"mapW":40,"mapH":80}]}
            """;
        using var http = CreateHttp((request, _) =>
        {
            Assert.Equal("/api/parking/lots/GAZI/layout", request.RequestUri!.AbsolutePath);
            Assert.Null(request.Headers.Authorization);
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent(json, System.Text.Encoding.UTF8, "application/json")
            });
        });

        var api = new ApiClient(http, new TestTokenStore());
        var layout = await api.GetLayoutAsync("GAZI");
        Assert.Equal(-1, Assert.Single(layout.Lot.Floors).FloorNumber);
        Assert.Equal(SlotType.Disabled, Assert.Single(layout.Slots).Type);
    }

    [Fact]
    public async Task StartupRestoresAValidRememberedStaffSession()
    {
        var store = new TestTokenStore();
        store.Save("remembered-token", true);
        using var http = CreateHttp((request, _) =>
        {
            Assert.Equal("/api/auth/me", request.RequestUri!.AbsolutePath);
            Assert.Equal("remembered-token", request.Headers.Authorization?.Parameter);
            return Task.FromResult(Json(HttpStatusCode.OK, Profile("Admin")));
        });
        User? restored = null;
        var login = new LoginViewModel(new ApiClient(http, store), false, user => restored = user);

        await login.RestoreSessionAsync();

        Assert.Equal(UserRole.Admin, restored?.Role);
        Assert.Null(login.ErrorMessage);
    }

    [Fact]
    public async Task LoginExplainsWhenTheApiCannotBeReached()
    {
        using var http = CreateHttp((_, _) => throw new HttpRequestException("Bağlantı reddedildi"));
        var login = new LoginViewModel(new ApiClient(http, new TestTokenStore()), false,
            _ => Assert.Fail("Giriş ekranı açık kalmalı.")) { Email = "gorevli@example.test" };

        await login.SubmitAsync("test-password");

        Assert.Equal("Otopark sunucusuna bağlanılamadı.", login.ErrorMessage);
        Assert.False(login.IsBusy);
    }

    private static object Profile(string role) => new
    {
        id = 1, fullName = "Örnek Görevli", email = "gorevli@example.test", phone = "", role
    };

    private static HttpResponseMessage Json(HttpStatusCode code, object body) => new(code) { Content = JsonContent.Create(body) };

    private static HttpClient CreateHttp(Func<HttpRequestMessage, CancellationToken, Task<HttpResponseMessage>> send) =>
        new(new TestHandler(send)) { BaseAddress = new Uri("http://localhost:5080") };

    private sealed class TestHandler(Func<HttpRequestMessage, CancellationToken, Task<HttpResponseMessage>> send) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            send(request, cancellationToken);
    }

    private sealed class TestTokenStore : IAccessTokenStore
    {
        private string? _token;
        public bool RememberMe { get; private set; }
        public string? Read() => _token;

        public void Save(string token, bool rememberMe)
        {
            _token = token;
            RememberMe = rememberMe;
        }

        public void Clear(string? expectedToken = null)
        {
            if (expectedToken is null || _token == expectedToken)
                _token = null;
        }
    }
}

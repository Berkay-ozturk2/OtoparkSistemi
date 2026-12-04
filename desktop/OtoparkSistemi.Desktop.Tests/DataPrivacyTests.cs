using System.Net;
using System.Net.Http.Json;
using System.Text;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

/// <summary>Masaüstü "Veri Mahremiyeti" sayfası: anonimleştirme durumu, eski özet temizliği, DP yayını ve açık veri.</summary>
public class DataPrivacyTests
{
    // 30.11.2026 13:00 Türkiye saati: son tamamlanmış gün 29.11.2026.
    private static readonly DateTimeOffset Now = new(2026, 11, 30, 10, 0, 0, TimeSpan.Zero);

    [Fact]
    public async Task AdminEndpointsAndOpenDataMatchServerContract()
    {
        var store = new TestTokenStore();
        store.Save("admin-token", false);
        var seen = new List<string>();
        using var http = CreateHttp((request, _) =>
        {
            seen.Add($"{request.Method} {request.RequestUri!.PathAndQuery}");
            return Task.FromResult(request.RequestUri!.AbsolutePath switch
            {
                "/api/admin/privacy/status" => Json(new
                {
                    anonymizationMode = "Hmac", hmacKeyConfigured = false, hmacKeyEphemeral = true, legacyHashRecords = 3,
                    hmacRecords = 12, tokenRecords = 2, dpEnabled = true, dpEpsilon = 1.0, dpContributionBound = 2,
                    dpNoiseScale = 2.0, dpExpectedAbsoluteErrorPerHour = 1.92, dpPublishedDays = 30,
                    dpLastPublishedDate = "2026-11-29", dpProtectedUnit = "Araç-gün", dpMechanism = "Ayrık Laplace"
                }),
                "/api/admin/privacy/legacy-migration" => Json(new { tokenizedPlates = 3, maskedAuditLogs = 5, message = "Tamam" }),
                "/api/admin/privacy/dp-releases/publish" => Json(new { publishedDays = 1, dates = new[] { "2026-11-29" }, message = "1 gün yayımlandı" }),
                "/api/open/entries/hourly" => Json(new
                {
                    protectedUnit = "Araç-gün", mechanism = "Ayrık Laplace", note = "Gürültülü", from = "2026-11-24", to = "2026-11-24",
                    items = new[]
                    {
                        new
                        {
                            lotCode = "GAZI", date = "2026-11-24",
                            counts = new[] { 0, 2, 1, 0, 0, 0, 2, 5, 12, 9, 4, 3, 5, 4, 3, 2, 6, 10, 11, 7, 3, 1, 0, 0 },
                            noisyCounts = new long[] { -1, 2, 1, 0, -3, 0, 2, 5, 12, 9, 4, 3, 5, 4, 3, 2, 6, 10, 11, 7, 3, 1, 0, -2 },
                            total = 90, noisyTotal = 84L, epsilon = 1.0, contributionBound = 2, noiseScale = 2.0,
                            expectedAbsoluteErrorPerHour = 1.92, publishedAt = "2026-11-25T00:15:00Z"
                        }
                    }
                }),
                _ => new HttpResponseMessage(HttpStatusCode.NotFound)
            });
        });
        var api = new ApiClient(http, store);

        var status = await api.GetPrivacyStatusAsync();
        Assert.Equal(3, status.LegacyHashRecords);
        Assert.True(status.HmacKeyEphemeral);
        Assert.Equal(3, (await api.MigrateLegacyPlatesAsync()).TokenizedPlates);
        Assert.Equal(new[] { "2026-11-29" }, (await api.PublishDpReleasesAsync()).Dates);

        store.Clear();
        var open = await api.GetOpenHourlyEntriesAsync("GAZI", new DateOnly(2026, 11, 24), new DateOnly(2026, 11, 24));
        var day = Assert.Single(open.Items);
        Assert.Equal(24, day.Counts.Count);
        Assert.Equal(-1, day.NoisyCounts[0]);
        Assert.Equal(84, day.NoisyTotal);
        Assert.Equal(new DateTimeOffset(2026, 11, 25, 0, 15, 0, TimeSpan.Zero), day.PublishedAt);

        Assert.Equal(new[]
        {
            "GET /api/admin/privacy/status",
            "POST /api/admin/privacy/legacy-migration",
            "POST /api/admin/privacy/dp-releases/publish",
            "GET /api/open/entries/hourly?lot=GAZI&from=2026-11-24&to=2026-11-24"
        }, seen);
    }

    [Fact]
    public void SummaryWarnsAboutLegacyHashesAndEphemeralKey()
    {
        var status = new PrivacyStatus("Hmac", false, true, 3, 12, 2, true, 1.0, 2, 2.0, 1.92, 30, "2026-11-29",
            "Araç-gün", "Ayrık Laplace");
        var summary = PrivacySummary.From(status);
        Assert.Equal("Geçici", summary.Key);
        Assert.Contains("HASH:", summary.Warning);
        Assert.Contains("Privacy__PlateHmacKey", summary.Warning);
        Assert.Equal("Son yayın 29.11.2026", summary.PublishedDetail);

        var healthy = PrivacySummary.From(status with { HmacKeyConfigured = true, HmacKeyEphemeral = false, LegacyHashRecords = 0 });
        Assert.Null(healthy.Warning);
        Assert.Equal("Tanımlı", healthy.Key);
        Assert.Contains("Silme", PrivacySummary.From(status with { AnonymizationMode = "Delete", LegacyHashRecords = 0 }).Mode);
        Assert.Null(PrivacySummary.From(status with { AnonymizationMode = "Delete", LegacyHashRecords = 0 }).Warning);
    }

    [Fact]
    public async Task LegacyMigrationNeedsConfirmationAndClearsWarning()
    {
        var api = await LoginAdminAsync();
        var model = CreateModel(api);
        await model.RefreshCommand.ExecuteAsync(null);
        Assert.True(model.Summary!.HasLegacy);
        Assert.NotNull(model.Summary.Warning);

        await model.MigrateLegacyAsync(_ => false);
        Assert.True((await api.GetPrivacyStatusAsync()).LegacyHashRecords > 0);

        var asked = -1;
        await model.MigrateLegacyAsync(pending => { asked = pending; return true; });
        Assert.True(asked > 0);
        Assert.Equal(0, model.Summary!.LegacyRecords);
        Assert.Null(model.Summary.Warning);
        Assert.Contains("eski özet", model.Message);
        Assert.Contains(await api.GetAuditLogsAsync(), log => log.Action == "Eski plaka özetleri temizlendi");
    }

    [Fact]
    public async Task PublishingAddsOnlyPendingDaysAndNeverRegeneratesNoise()
    {
        var api = await LoginAdminAsync();
        var model = CreateModel(api);
        model.From = new DateTime(2026, 11, 1);
        model.Through = new DateTime(2026, 11, 30);
        await model.RefreshCommand.ExecuteAsync(null);
        var before = model.Days.Count;
        var published = model.Days.Select(row => row.Day).ToDictionary(day => day.Date);
        Assert.DoesNotContain(model.Days, row => row.Day.Date == "2026-11-29");

        await model.PublishCommand.ExecuteAsync(null);
        Assert.Equal("1 gün yayımlandı (ε = 1, k = 2).", model.Message);
        Assert.Equal(before + 1, model.Days.Count);
        Assert.Equal("2026-11-29", model.Days[0].Day.Date);
        foreach (var row in model.Days.Where(row => published.ContainsKey(row.Day.Date)))
            Assert.Equal(published[row.Day.Date].NoisyCounts, row.Day.NoisyCounts);

        await model.PublishCommand.ExecuteAsync(null);
        Assert.Equal("Yeni yayımlanacak gün yok.", model.Message);
        Assert.Equal(before + 1, model.Days.Count);
        Assert.Equal(before + 1, (await api.GetPrivacyStatusAsync()).DpPublishedDays);
    }

    [Fact]
    public async Task OpenDataIsAggregateAndConsistent()
    {
        var api = await LoginAdminAsync();
        api.Logout();
        var data = await api.GetOpenHourlyEntriesAsync(null, new DateOnly(2026, 11, 1), new DateOnly(2026, 11, 30));
        Assert.NotEmpty(data.Items);
        foreach (var day in data.Items)
        {
            Assert.Equal(24, day.Counts.Count);
            Assert.Equal(24, day.NoisyCounts.Count);
            Assert.Equal(day.NoisyCounts.Select(value => (int)Math.Max(0, value)), day.Counts);
            Assert.Equal(day.Counts.Sum(), day.Total);
            Assert.Equal(day.NoisyCounts.Sum(), day.NoisyTotal);
            Assert.Equal(2, day.ContributionBound);
            Assert.Equal(1.92, day.ExpectedAbsoluteErrorPerHour);
        }
        Assert.Empty((await api.GetOpenHourlyEntriesAsync("BASKA", new DateOnly(2026, 11, 1), new DateOnly(2026, 11, 30))).Items);
        Assert.Equal(HttpStatusCode.BadRequest, (await Assert.ThrowsAsync<ApiException>(() =>
            api.GetOpenHourlyEntriesAsync(null, new DateOnly(2026, 11, 30), new DateOnly(2026, 11, 1)))).StatusCode);
    }

    [Fact]
    public async Task OpenDataPreviewBuildsChartsCsvAndValidatesDates()
    {
        var api = await LoginAdminAsync();
        var model = CreateModel(api);
        model.From = new DateTime(2026, 11, 20);
        model.Through = new DateTime(2026, 11, 28);
        await model.RefreshCommand.ExecuteAsync(null);

        Assert.True(model.HasOpenData);
        Assert.Equal(9, model.Days.Count);
        Assert.Equal(24, model.AveragePlot!.Points.Count);
        Assert.Equal("2026-11-28", model.Days[0].Day.Date);
        Assert.Contains("28.11.2026", model.DayPlot!.Title);
        Assert.Equal(2, model.Lots.Count);

        var csv = Encoding.UTF8.GetString(model.BuildCsv()!);
        Assert.Contains("\"2026-11-20\";\"GAZI\";\"00:00\"", csv);
        Assert.Equal(9 * 24, csv.Split("\r\n").Count(line => line.StartsWith("\"2026-11-", StringComparison.Ordinal)));
        Assert.DoesNotContain("\"Plaka\"", csv);
        Assert.Equal("sharkpark-acik-veri-20261120-20261128", model.CsvFileName);

        model.From = new DateTime(2026, 11, 29);
        await model.LoadOpenDataCommand.ExecuteAsync(null);
        Assert.Equal("Başlangıç tarihi bitiş tarihinden sonra olamaz.", model.Error);
    }

    [Fact]
    public async Task DeletedPlatesBecomeRandomTokensAndAreShownAsAnonymous()
    {
        var api = await LoginAdminAsync();
        Assert.Equal(0, (await api.GetPrivacyStatusAsync()).TokenRecords);
        var request = Assert.Single(await api.GetPrivacyRequestsAsync());
        await api.UpdatePrivacyRequestAsync(request.Id, PrivacyRequestStatus.Resolved, "Silindi");

        var operation = Assert.Single(await api.GetRecentOperationsAsync(), item => PlateText.IsAnonymized(item.Plate));
        Assert.StartsWith("ANON:", operation.Plate);
        Assert.Equal(29, operation.Plate.Length);
        Assert.Equal(1, (await api.GetPrivacyStatusAsync()).TokenRecords);

        var recent = new RecentViewModel(api, true, CancellationToken.None) { Date = null };
        await recent.RefreshCommand.ExecuteAsync(null);
        Assert.Contains(recent.Rows, row => row.Plate == PlateText.Anonymous);
        Assert.DoesNotContain(recent.Rows, row => row.Plate.Contains(':'));
        recent.Plate = "anonim";
        Assert.Single(recent.Rows);

        Assert.Equal("Anonim", PlateText.Display("HMAC:0123456789abcdef01234567"));
        Assert.Equal("Anonim", PlateText.Display("HASH:0123456789abcdef"));
        Assert.Equal("06ABC123", PlateText.Display("06ABC123"));
        Assert.Equal("", PlateText.Display(null));
    }

    private static DataPrivacyViewModel CreateModel(IApiClient api) => new(api, CancellationToken.None, new FixedClock());

    private static async Task<MockApiClient> LoginAdminAsync()
    {
        var api = new MockApiClient(new FixedClock());
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        return api;
    }

    private static HttpResponseMessage Json(object body) => new(HttpStatusCode.OK) { Content = JsonContent.Create(body) };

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
        public string? Read() => _token;
        public void Save(string token, bool rememberMe) => _token = token;
        public void Clear(string? expectedToken = null) => _token = null;
    }

    private sealed class FixedClock : TimeProvider
    {
        public override DateTimeOffset GetUtcNow() => Now;
    }
}

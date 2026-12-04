using System.Globalization;
using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed class ApiClient(HttpClient http, IAccessTokenStore tokens) : IApiClient
{
    private const string Auth = "api/auth/";
    private const string Parking = "api/parking/";
    private const string Operator = "api/operator/";
    private const string Admin = "api/admin/";
    private const string Open = "api/open/";

    public static void ConfigureJson(JsonSerializerOptions options) =>
        options.Converters.Add(new JsonStringEnumConverter(allowIntegerValues: false));

    private static JsonSerializerOptions CreateJsonOptions()
    {
        var options = new JsonSerializerOptions(JsonSerializerDefaults.Web);
        ConfigureJson(options);
        return options;
    }

    private static readonly JsonSerializerOptions Json = CreateJsonOptions();

    public async Task<User> LoginAsync(string email, string password, bool rememberMe = false, CancellationToken ct = default)
    {
        var result = await ReadAsync<LoginResponse>(HttpMethod.Post, Auth + "login", ct,
            new { email = email.Trim(), password }, authenticated: false).ConfigureAwait(false);
        var user = RequireDesktopRole(result.User);
        if (string.IsNullOrWhiteSpace(result.Token))
            throw new ApiException(HttpStatusCode.BadGateway, "Sunucu oturum anahtarı göndermedi.");

        ct.ThrowIfCancellationRequested();
        tokens.Save(result.Token, rememberMe);
        return user;
    }

    public async Task<User> GetMeAsync(CancellationToken ct = default) =>
        RequireDesktopRole(await GetAsync<User>(Auth + "me", ct).ConfigureAwait(false));

    public void Logout() => tokens.Clear();

    public Task<IReadOnlyList<ParkingLotSummary>> GetLotsAsync(CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<ParkingLotSummary>>(Parking + "lots", ct, authenticated: false);

    public Task<ParkingLayout> GetLayoutAsync(string lotCode, CancellationToken ct = default) =>
        GetAsync<ParkingLayout>(Parking + $"lots/{Uri.EscapeDataString(lotCode)}/layout", ct, authenticated: false);

    public Task<SpotDetail> GetSpotDetailAsync(int id, CancellationToken ct = default) =>
        GetAsync<SpotDetail>(Operator + $"slots/{id}/detail", ct);

    public Task<IReadOnlyList<ParkingViolation>> GetOpenViolationsAsync(CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<ParkingViolation>>(Operator + "violations?status=Open", ct);

    public async Task<IReadOnlyList<RecentOperation>> GetRecentOperationsAsync(CancellationToken ct = default)
    {
        var events = await GetGateEventsAsync(limit: 500, ct: ct).ConfigureAwait(false);
        return events.Where(item => item.Decision == GateDecision.Allowed).Select(item =>
            new RecentOperation(item.Plate, item.CreatedAt, item.Gate == GateType.Entry ? item.CreatedAt : null,
                item.Gate == GateType.Exit ? item.CreatedAt : null, null, null,
                item.IsManual ? OperationSource.Manual : OperationSource.Camera, null,
                item.Gate == GateType.Entry ? "Giriş" : "Çıkış")).ToArray();
    }

    public Task<ParkingSummary> GetSummaryAsync(string? lotCode = null, CancellationToken ct = default) =>
        GetAsync<ParkingSummary>(Query(Parking + "summary", ("lot", lotCode)), ct, authenticated: false);

    public Task<ParkingSpot> OverrideSpotAsync(string spotCode, bool occupied, string? lotCode = null, CancellationToken ct = default) =>
        ReadAsync<ParkingSpot>(HttpMethod.Post, Query(Operator + $"slots/{Uri.EscapeDataString(spotCode)}/override", ("lot", lotCode)),
            ct, new { occupied });

    public Task<IReadOnlyList<PlateReadEvent>> GetReviewQueueAsync(string? lotCode = null, CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<PlateReadEvent>>(Query(Operator + "review-queue", ("lot", lotCode)), ct);

    public Task<GateResult> ResolveReviewAsync(int id, bool approve, string? correctedPlate = null, CancellationToken ct = default, string? reason = null) =>
        ReadAsync<GateResult>(HttpMethod.Post, Operator + $"review-queue/{id}/resolve", ct, new { correctedPlate, approve });

    public Task<GateResult> ManualPassageAsync(GateType gate, string plate, string? lotCode = null, CancellationToken ct = default) =>
        ReadAsync<GateResult>(HttpMethod.Post, Operator + (gate == GateType.Entry ? "manual-entry" : "manual-exit"),
            ct, new { plate, lotCode });

    public Task OpenSimulatedBarrierAsync(GateType gate, string reason, string? lotCode = null, CancellationToken ct = default) =>
        Task.FromException(new ApiException(HttpStatusCode.NotImplemented,
            "Sunucu, gerekçeli manuel bariyer açmayı desteklemiyor."));

    public Task<IReadOnlyList<GateEvent>> GetGateEventsAsync(string? lotCode = null, int limit = 50, CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<GateEvent>>(Query(Operator + "gate-events", ("lot", lotCode), ("limit", FormatLimit(limit))), ct);

    public Task<IReadOnlyList<ParkingSession>> GetActiveSessionsAsync(string? lotCode = null, CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<ParkingSession>>(Query(Operator + "sessions/active", ("lot", lotCode)), ct);

    public Task<Payment> TakeCashPaymentAsync(int sessionId, CancellationToken ct = default) =>
        ReadAsync<Payment>(HttpMethod.Post, Operator + $"sessions/{sessionId}/cash-payment", ct);

    public Task<Payment> TakePosPaymentAsync(int sessionId, CancellationToken ct = default) =>
        Task.FromException<Payment>(new ApiException(HttpStatusCode.NotImplemented, "Sunucu gişede POS kaydını desteklemiyor."));

    public async Task AssignSpotAsync(int spotId, string plate, CancellationToken ct = default)
    {
        using var response = await SendAsync(HttpMethod.Post, Operator + $"slots/{spotId}/assign", ct, new { plate })
            .ConfigureAwait(false);
    }

    public Task<IReadOnlyList<CameraAgent>> GetAgentsAsync(CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<CameraAgent>>(Operator + "agents", ct);

    public Task<IReadOnlyList<Tariff>> GetTariffsAsync(CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<Tariff>>(Admin + "tariffs", ct);

    public Task<Tariff> SaveTariffAsync(int? id, SaveTariff tariff, CancellationToken ct = default) =>
        id.HasValue ? ReadAsync<Tariff>(HttpMethod.Put, Admin + $"tariffs/{id}", ct, tariff)
                    : ReadAsync<Tariff>(HttpMethod.Post, Admin + "tariffs", ct, tariff);

    public Task DeleteTariffAsync(int id, CancellationToken ct = default) => DeleteAsync(Admin + $"tariffs/{id}", ct);

    public async Task<TariffConfiguration> GetTariffConfigurationAsync(CancellationToken ct = default)
    {
        var tariffs = GetTariffsAsync(ct);
        var settings = GetAsync<TariffSettings>(Admin + "settings", ct);
        await Task.WhenAll(tariffs, settings).ConfigureAwait(false);
        var rules = await settings.ConfigureAwait(false);
        return new(await tariffs.ConfigureAwait(false), rules.DailyMaxFee, rules.FreeMinutes, null);
    }

    public async Task SaveTariffConfigurationAsync(TariffConfiguration baseline, TariffConfiguration draft, CancellationToken ct = default)
    {
        TariffPricing.Validate(draft);
        if (draft.EffectiveFrom is not null)
            throw TariffPricing.Invalid("Sunucu tarife geçerlilik tarihi kabul etmiyor.");
        var current = await GetTariffConfigurationAsync(ct).ConfigureAwait(false);
        if (current.DailyMaxFee != baseline.DailyMaxFee || !current.Slices.SequenceEqual(baseline.Slices))
            throw new ApiException(HttpStatusCode.Conflict, "Tarifeler başka bir oturumda değişti. Güncel tarifeleri yükleyin.");

        try
        {
            foreach (var slice in draft.Slices)
            {
                if (current.Slices.Contains(slice)) continue;
                await SaveTariffAsync(slice.Id > 0 ? slice.Id : null,
                    new SaveTariff(slice.Name, slice.MinMinutes, slice.MaxMinutes, slice.Price, slice.IsActive), ct).ConfigureAwait(false);
            }
            if (draft.DailyMaxFee != current.DailyMaxFee)
                await ReadAsync<TariffSettings>(HttpMethod.Put, Admin + "settings", ct,
                    new { dailyMaxFee = draft.DailyMaxFee }).ConfigureAwait(false);
            var retained = draft.Slices.Select(slice => slice.Id).ToHashSet();
            foreach (var removed in current.Slices.Where(slice => !retained.Contains(slice.Id)))
                await DeleteTariffAsync(removed.Id, ct).ConfigureAwait(false);
        }
        catch (ApiException exception)
        {
            throw new ApiException(exception.StatusCode,
                $"{exception.Message} Sunucu bazı değişiklikleri kaydetmiş olabilir. Tekrar kaydetmeden önce güncel tarifeleri yükleyin.", exception);
        }
    }

    public async Task<IReadOnlyList<TariffHistoryEntry>> GetTariffHistoryAsync(CancellationToken ct = default) =>
        (await GetAuditLogsAsync(1000, ct).ConfigureAwait(false))
            .Where(entry => entry.Action.StartsWith("Tarife ", StringComparison.OrdinalIgnoreCase))
            .Select(entry => new TariffHistoryEntry(entry.CreatedAt, null, entry.Action, entry.UserEmail, entry.Details ?? "")).ToArray();

    private sealed record TariffSettings(decimal DailyMaxFee, int FreeMinutes);

    public Task<IReadOnlyList<AdminUser>> GetUsersAsync(CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<AdminUser>>(Admin + "users", ct);

    public Task<AdminUser> CreateUserAsync(CreateUser user, CancellationToken ct = default) =>
        ReadAsync<AdminUser>(HttpMethod.Post, Admin + "users", ct, user);

    public Task<AdminUser> UpdateUserAsync(int id, UpdateUser user, CancellationToken ct = default) =>
        ReadAsync<AdminUser>(HttpMethod.Put, Admin + $"users/{id}", ct, user);

    public Task DeleteUserAsync(int id, CancellationToken ct = default) => DeleteAsync(Admin + $"users/{id}", ct);

    public Task<IReadOnlyList<AbandonedVehicle>> GetAbandonedVehiclesAsync(string? lotCode = null, CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<AbandonedVehicle>>(Query(Admin + "abandoned", ("lot", lotCode)), ct);

    public async Task<int> GetAbandonedThresholdAsync(CancellationToken ct = default) =>
        (await GetAsync<AbandonedSettings>(Admin + "settings", ct).ConfigureAwait(false)).AbandonedThresholdHours;

    public async Task<int> SaveAbandonedThresholdAsync(int hours, CancellationToken ct = default) =>
        (await ReadAsync<AbandonedSettings>(HttpMethod.Put, Admin + "settings", ct,
            new { abandonedThresholdHours = hours }).ConfigureAwait(false)).AbandonedThresholdHours;

    public Task NotifyAbandonedAsync(int sessionId, CancellationToken ct = default) =>
        Task.FromException(new ApiException(HttpStatusCode.NotImplemented, "Sunucu operatör bildirimi uç noktası sunmuyor."));

    public Task CloseAbandonedAsync(int sessionId, CancellationToken ct = default) =>
        Task.FromException(new ApiException(HttpStatusCode.NotImplemented, "Sunucu terk edilmiş araç oturumunu doğrudan kapatmayı desteklemiyor."));

    public Task<ParkingSpot> UpdateSpotTypeAsync(int id, SlotType type, CancellationToken ct = default) =>
        ReadAsync<ParkingSpot>(HttpMethod.Put, Admin + $"slots/{id}", ct, new { type });

    private sealed record AbandonedSettings(int AbandonedThresholdHours);

    public Task<OccupancyReport> GetOccupancyReportAsync(DateTimeOffset? from = null, DateTimeOffset? to = null,
        string? lotCode = null, CancellationToken ct = default) =>
        GetAsync<OccupancyReport>(Query(Admin + "reports/occupancy", ("lot", lotCode), ("from", FormatDate(from)), ("to", FormatDate(to))), ct);

    public Task<RevenueReport> GetRevenueReportAsync(DateTimeOffset? from = null, DateTimeOffset? to = null,
        ReportPeriod groupBy = ReportPeriod.Day, string? lotCode = null, CancellationToken ct = default) =>
        GetAsync<RevenueReport>(Query(Admin + "reports/revenue", ("lot", lotCode), ("from", FormatDate(from)), ("to", FormatDate(to)),
            ("groupBy", groupBy.ToString().ToLowerInvariant())), ct);

    public Task<IReadOnlyList<AuditLog>> GetAuditLogsAsync(int limit = 100, CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<AuditLog>>(Query(Admin + "audit-logs", ("limit", FormatLimit(limit))), ct);

    public Task<IReadOnlyList<PrivacyRequest>> GetPrivacyRequestsAsync(CancellationToken ct = default) =>
        GetAsync<IReadOnlyList<PrivacyRequest>>(Admin + "privacy-requests", ct);

    public Task<PrivacyRequest> UpdatePrivacyRequestAsync(int id, PrivacyRequestStatus status, string? note, CancellationToken ct = default) =>
        ReadAsync<PrivacyRequest>(HttpMethod.Put, Admin + $"privacy-requests/{id}", ct, new { status, note });

    public Task<PrivacyStatus> GetPrivacyStatusAsync(CancellationToken ct = default) =>
        GetAsync<PrivacyStatus>(Admin + "privacy/status", ct);

    public Task<LegacyMigrationResult> MigrateLegacyPlatesAsync(CancellationToken ct = default) =>
        ReadAsync<LegacyMigrationResult>(HttpMethod.Post, Admin + "privacy/legacy-migration", ct);

    public Task<DpPublishResult> PublishDpReleasesAsync(CancellationToken ct = default) =>
        ReadAsync<DpPublishResult>(HttpMethod.Post, Admin + "privacy/dp-releases/publish", ct);

    /// <summary>Herkese açık uç nokta: oturum anahtarı gönderilmez. Tarihler Türkiye günüdür (yyyy-MM-dd).</summary>
    public Task<OpenHourlyEntries> GetOpenHourlyEntriesAsync(string? lotCode, DateOnly from, DateOnly to, CancellationToken ct = default) =>
        GetAsync<OpenHourlyEntries>(Query(Open + "entries/hourly", ("lot", lotCode), ("from", OpenDataDay.ToKey(from)),
            ("to", OpenDataDay.ToKey(to))), ct, authenticated: false);

    private Task<T> GetAsync<T>(string path, CancellationToken ct, bool authenticated = true) =>
        ReadAsync<T>(HttpMethod.Get, path, ct, authenticated: authenticated);

    private async Task<T> ReadAsync<T>(HttpMethod method, string path, CancellationToken ct, object? body = null, bool authenticated = true)
    {
        using var response = await SendAsync(method, path, ct, body, authenticated).ConfigureAwait(false);
        try
        {
            return await response.Content.ReadFromJsonAsync<T>(Json, ct).ConfigureAwait(false)
                ?? throw new ApiException(HttpStatusCode.BadGateway, "Sunucu boş bir yanıt gönderdi.");
        }
        catch (JsonException exception)
        {
            throw new ApiException(HttpStatusCode.BadGateway, "Sunucu yanıtı okunamadı.", exception);
        }
        catch (NotSupportedException exception)
        {
            throw new ApiException(HttpStatusCode.BadGateway, "Sunucu yanıtının biçimi desteklenmiyor.", exception);
        }
    }

    private async Task DeleteAsync(string path, CancellationToken ct)
    {
        using var response = await SendAsync(HttpMethod.Delete, path, ct).ConfigureAwait(false);
    }

    private async Task<HttpResponseMessage> SendAsync(HttpMethod method, string path, CancellationToken ct, object? body = null,
        bool authenticated = true)
    {
        ct.ThrowIfCancellationRequested();
        using var request = new HttpRequestMessage(method, path);
        var token = authenticated ? tokens.Read() : null;
        if (authenticated)
        {
            if (string.IsNullOrEmpty(token))
                throw new ApiException(HttpStatusCode.Unauthorized, "Devam etmek için giriş yapın.");
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
        }
        if (body is not null)
            request.Content = JsonContent.Create(body, options: Json);

        HttpResponseMessage response;
        try
        {
            response = await http.SendAsync(request, ct).ConfigureAwait(false);
        }
        catch (HttpRequestException exception)
        {
            throw new ApiException(HttpStatusCode.ServiceUnavailable, "Otopark sunucusuna bağlanılamadı.", exception);
        }
        catch (OperationCanceledException exception) when (!ct.IsCancellationRequested)
        {
            throw new ApiException(HttpStatusCode.GatewayTimeout, "Sunucunun yanıt süresi aşıldı.", exception);
        }

        if (response.IsSuccessStatusCode)
            return response;

        using (response)
        {
            if (response.StatusCode == HttpStatusCode.Unauthorized && token is not null)
            {
                tokens.Clear(token);
                throw new ApiException(response.StatusCode, "Oturumunuz sona erdi. Yeniden giriş yapın.");
            }

            var message = response.StatusCode switch
            {
                HttpStatusCode.Unauthorized => "E-posta veya parola hatalı.",
                HttpStatusCode.Forbidden => "Bu işlem için yetkiniz yok.",
                _ when (int)response.StatusCode >= 500 => "Otopark sunucusunda bir hata oluştu.",
                _ => await ReadErrorAsync(response, ct).ConfigureAwait(false) ?? "İstek gerçekleştirilemedi."
            };
            throw new ApiException(response.StatusCode, message);
        }
    }

    private static async Task<string?> ReadErrorAsync(HttpResponseMessage response, CancellationToken ct)
    {
        try
        {
            var error = await response.Content.ReadFromJsonAsync<ErrorResponse>(Json, ct).ConfigureAwait(false);
            return string.IsNullOrWhiteSpace(error?.Message) ? null : error.Message;
        }
        catch (Exception exception) when (exception is JsonException or NotSupportedException)
        {
            return null;
        }
    }

    private static User RequireDesktopRole(User? user) =>
        user?.Role is UserRole.Admin or UserRole.Operator
            ? user
            : throw new ApiException(HttpStatusCode.Forbidden, User.StaffOnlyMessage);

    private static string FormatLimit(int value) => value.ToString(CultureInfo.InvariantCulture);
    private static string? FormatDate(DateTimeOffset? value) => value?.UtcDateTime.ToString("O", CultureInfo.InvariantCulture);

    private static string Query(string path, params (string Name, string? Value)[] filters)
    {
        var query = string.Join("&", filters.Where(filter => !string.IsNullOrWhiteSpace(filter.Value))
            .Select(filter => $"{filter.Name}={Uri.EscapeDataString(filter.Value!)}"));
        return query.Length == 0 ? path : $"{path}?{query}";
    }

    private sealed record LoginResponse(string Token, User User);
    private sealed record ErrorResponse(string Message);
}

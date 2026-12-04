using System.Globalization;
using System.Net;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed partial class MockApiClient
{
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);

    public Task<IReadOnlyList<Tariff>> GetTariffsAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<Tariff>>(ct, () => _tariffs.Values.OrderBy(t => t.MinMinutes).ThenBy(t => t.Id).ToArray(), UserRole.Admin);

    public Task<Tariff> SaveTariffAsync(int? id, SaveTariff tariff, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            if (string.IsNullOrWhiteSpace(tariff.Name) || tariff.MinMinutes < 0
                || tariff.MaxMinutes <= tariff.MinMinutes || tariff.Price < 0)
                throw BadRequest("Tarife adı, süre aralığı ve ücret geçerli olmalıdır.");

            var previous = id.HasValue ? _tariffs.GetValueOrDefault(id.Value) ?? throw Missing("Tarife") : null;
            var updated = new Tariff(id ?? _nextTariffId++, tariff.Name.Trim(), tariff.MinMinutes, tariff.MaxMinutes,
                tariff.Price, tariff.IsActive ?? previous?.IsActive ?? true);
            _tariffs[updated.Id] = updated;
            Audit(id.HasValue ? "Tarife güncellendi" : "Tarife eklendi", updated.Name);
            return updated;
        }, UserRole.Admin);

    public async Task DeleteTariffAsync(int id, CancellationToken ct = default) =>
        await Access(ct, () =>
        {
            if (!_tariffs.Remove(id, out var tariff))
                throw Missing("Tarife");
            return Audit("Tarife silindi", tariff.Name);
        }, UserRole.Admin);

    public Task<IReadOnlyList<AdminUser>> GetUsersAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<AdminUser>>(ct, () => _accounts.Values.OrderBy(a => a.Profile.Id).Select(a => a.Profile).ToArray(), UserRole.Admin);

    public Task<AdminUser> CreateUserAsync(CreateUser user, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var email = user.Email.Trim().ToLowerInvariant();
            if (string.IsNullOrWhiteSpace(user.FullName) || !email.Contains('@') || user.Password.Length < 6)
                throw BadRequest("Geçerli bir ad, e-posta ve en az 6 karakterli parola giriniz.");
            if (_accounts.Values.Any(a => a.Profile.Email == email))
                throw new ApiException(HttpStatusCode.Conflict, "Bu e-posta adresi zaten kayıtlı.");

            var profile = new AdminUser(_nextAccountId++, user.FullName.Trim(), email, user.Phone?.Trim() ?? "",
                user.Role, true, Now);
            _accounts.Add(profile.Id, new(profile, user.Password));
            Audit("Kullanıcı oluşturuldu", profile.Email);
            return profile;
        }, UserRole.Admin);

    public Task<AdminUser> UpdateUserAsync(int id, UpdateUser user, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var account = _accounts.GetValueOrDefault(id) ?? throw Missing("Kullanıcı");
            var old = account.Profile;
            var profile = old with
            {
                FullName = string.IsNullOrWhiteSpace(user.FullName) ? old.FullName : user.FullName.Trim(),
                Phone = user.Phone?.Trim() ?? old.Phone,
                Role = user.Role ?? old.Role,
                IsActive = user.IsActive ?? old.IsActive
            };
            if (id == _currentUserId && (!profile.IsActive || profile.Role != UserRole.Admin))
                throw BadRequest("Kendi hesabınızı pasifleştiremez veya yönetici rolünüzü kaldıramazsınız.");
            _accounts[id] = account with { Profile = profile };
            Audit("Kullanıcı güncellendi", profile.Email);
            return profile;
        }, UserRole.Admin);

    public async Task DeleteUserAsync(int id, CancellationToken ct = default) =>
        await Access(ct, () =>
        {
            if (id == _currentUserId)
                throw BadRequest("Kendi hesabınızı silemezsiniz.");
            if (!_accounts.Remove(id, out var account))
                throw Missing("Kullanıcı");
            return Audit("Kullanıcı silindi", account.Profile.Email);
        }, UserRole.Admin);

    public Task<IReadOnlyList<AbandonedVehicle>> GetAbandonedVehiclesAsync(string? lotCode = null, CancellationToken ct = default) =>
        Access<IReadOnlyList<AbandonedVehicle>>(ct, () => _sessions.Where(s => s.Status == SessionStatus.Active
                && IsAbandoned(s)).OrderBy(s => s.EntryTime).Select(WithFee)
            .Select(s => new AbandonedVehicle(s.Id, s.Plate, s.LotCode, s.LotName, s.ZoneCode, s.EntryTime, s.ExitTime,
                s.DurationMinutes, s.Fee, s.PaidAmount, s.IsPaid, s.Status, s.IsDisabledPermit,
                Math.Round((Now - s.EntryTime).TotalHours - _abandonedThreshold, 1))).ToArray(), UserRole.Admin, lotCode);

    public Task<IReadOnlyList<AuditLog>> GetAuditLogsAsync(int limit = 100, CancellationToken ct = default) =>
        Access<IReadOnlyList<AuditLog>>(ct, () => _audit.AsEnumerable().Reverse().Take(Math.Clamp(limit, 1, 1000)).ToArray(), UserRole.Admin);

    public Task<IReadOnlyList<PrivacyRequest>> GetPrivacyRequestsAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<PrivacyRequest>>(ct, () => _privacy.Values.OrderByDescending(p => p.Id).ToArray(), UserRole.Admin);

    public Task<PrivacyRequest> UpdatePrivacyRequestAsync(int id, PrivacyRequestStatus status, string? note, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var request = _privacy.GetValueOrDefault(id) ?? throw Missing("KVKK talebi");
            var updated = request with
            {
                Status = status, Note = string.IsNullOrWhiteSpace(note) ? request.Note : note.Trim(),
                ResolvedAt = status == PrivacyRequestStatus.Open ? null : Now
            };
            if (status == PrivacyRequestStatus.Resolved && request.Type == PrivacyRequestType.Delete && request.Plate is string plate)
            {
                for (var i = 0; i < _sessions.Count; i++)
                    if (_sessions[i].Plate == plate && _sessions[i].Status == SessionStatus.Completed)
                        _sessions[i] = _sessions[i] with { Plate = NewAnonymousToken() };
                for (var i = 0; i < _gateEvents.Count; i++)
                    if (_gateEvents[i].Plate == plate)
                        _gateEvents[i] = _gateEvents[i] with { Plate = NewAnonymousToken() };
            }
            _privacy[id] = updated;
            Audit("KVKK talebi güncellendi", $"Kayıt #{id}");
            return updated;
        }, UserRole.Admin);

    public Task<OccupancyReport> GetOccupancyReportAsync(DateTimeOffset? from = null, DateTimeOffset? to = null,
        string? lotCode = null, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var (start, end, days) = ReportRange(from, to);
            var now = Now;
            var overlapping = _sessions.Where(s => s.EntryTime < end && (s.ExitTime ?? now) > start).ToArray();
            var entries = overlapping.Where(s => s.EntryTime >= start).ToArray();
            var hourly = Enumerable.Range(0, 24).Select(hour =>
            {
                var samples = days.Select(day => new DateTimeOffset(day.AddHours(hour).AddMinutes(30), TurkeyOffset))
                    .Where(sample => sample >= start && sample < end && sample < now);
                var average = samples.Select(sample => Math.Min(1d, (double)overlapping.Count(
                    s => s.EntryTime <= sample && (s.ExitTime ?? now) > sample) / _spots.Length)).DefaultIfEmpty().Average();
                return new HourlyOccupancy(hour, entries.Count(s => s.EntryTime.ToOffset(TurkeyOffset).Hour == hour), Math.Round(average, 3));
            }).ToArray();
            var daily = days.Select(day =>
            {
                var items = entries.Where(s => s.EntryTime.ToOffset(TurkeyOffset).Date == day).ToArray();
                var peak = items.GroupBy(s => s.EntryTime.ToOffset(TurkeyOffset).Hour).OrderByDescending(g => g.Count())
                    .ThenBy(g => g.Key).Select(g => (int?)g.Key).FirstOrDefault();
                return new DailyOccupancy(FormatDay(day), items.Length, AverageDuration(items), peak);
            }).ToArray();
            return new OccupancyReport(start, end, entries.Length, AverageDuration(entries), hourly, daily);
        }, UserRole.Admin, lotCode);

    public Task<RevenueReport> GetRevenueReportAsync(DateTimeOffset? from = null, DateTimeOffset? to = null,
        ReportPeriod groupBy = ReportPeriod.Day, string? lotCode = null, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var (start, end, days) = ReportRange(from, to);
            var payments = _payments.Where(p => p.CreatedAt >= start && p.CreatedAt < end).ToArray();
            var periods = payments.ToLookup(p => PeriodKey(p.CreatedAt.ToOffset(TurkeyOffset).Date, groupBy));
            var series = days.Select(day => PeriodKey(day, groupBy)).Distinct()
                .Select(key => new RevenueSeries(key, periods[key].Sum(p => p.Amount), periods[key].Count())).ToArray();
            var methods = Enum.GetValues<PaymentMethod>()
                .Select(method => new RevenueByMethod(method, payments.Where(p => p.Method == method).Sum(p => p.Amount))).ToArray();
            var total = payments.Sum(p => p.Amount);
            var average = payments.Length == 0 ? 0m : Math.Round(total / payments.Length, 2, MidpointRounding.AwayFromZero);
            return new RevenueReport(start, end, total, payments.Length, average, series, methods);
        }, UserRole.Admin, lotCode);

    private AuditLog Audit(string action, string? details = null)
    {
        var entry = new AuditLog(_audit.Count + 1, CurrentUser()?.Email, action, details, null, Now);
        _audit.Add(entry);
        return entry;
    }

    private (DateTimeOffset Start, DateTimeOffset End, DateTime[] Days) ReportRange(DateTimeOffset? from, DateTimeOffset? to)
    {
        var end = (to ?? Now).ToUniversalTime();
        var start = (from ?? end.AddDays(-30)).ToUniversalTime();
        if (end <= start || end - start > TimeSpan.FromDays(366))
            throw BadRequest("Rapor tarih aralığı geçerli ve en fazla 366 gün olmalıdır.");
        var first = start.ToOffset(TurkeyOffset).Date;
        var last = end.AddTicks(-1).ToOffset(TurkeyOffset).Date;
        return (start, end, Enumerable.Range(0, (last - first).Days + 1).Select(day => first.AddDays(day)).ToArray());
    }

    private static double AverageDuration(IEnumerable<ParkingSession> sessions) => Math.Round(sessions
        .Where(s => s.ExitTime.HasValue).Select(s => (s.ExitTime!.Value - s.EntryTime).TotalMinutes).DefaultIfEmpty().Average(), 1);

    private static string FormatDay(DateTime day) => day.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);

    private static string PeriodKey(DateTime day, ReportPeriod groupBy) => groupBy switch
    {
        ReportPeriod.Day => FormatDay(day),
        ReportPeriod.Week => FormatDay(day.AddDays(-(((int)day.DayOfWeek + 6) % 7))),
        ReportPeriod.Month => day.ToString("yyyy-MM", CultureInfo.InvariantCulture),
        _ => throw BadRequest("Rapor gruplaması gün, hafta veya ay olmalıdır.")
    };
}

using System.Net;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed partial class MockApiClient : IApiClient
{
    private const string LotCode = "GAZI";
    public const string DemoPassword = "Test123!";
    public const string AdminEmail = "admin@otopark.local";
    public const string OperatorEmail = "operator@otopark.local";
    private readonly object _sync = new();
    private readonly TimeProvider _clock;
    private readonly ParkingLot _lot = new(1, LotCode, "Gazi Teknoloji Fakültesi Otoparkı", null, "Örnek otopark",
        1000, 600, Array.AsReadOnly<Floor>([new(0, "Zemin")]),
        Array.AsReadOnly<MapDecoration>([new("road", 70, 240, 860, 120, null, 0),
            new("entry", 25, 260, 45, 80, "Giriş", 0), new("exit", 930, 260, 45, 80, "Çıkış", 0)]),
        true, null, null);
    private readonly Zone[] _zones = [new(1, "A", "A Bölgesi", 0), new(2, "B", "B Bölgesi", 0)];
    private readonly Dictionary<int, Account> _accounts;
    private readonly Dictionary<int, Tariff> _tariffs = new()
    {
        [1] = new(1, "İlk saat", 0, 60, 30m, true),
        [2] = new(2, "İki saate kadar", 60, 120, 45m, true),
        [3] = new(3, "Günlük", 120, 1440, 100m, true)
    };
    private readonly ParkingSpot[] _spots;
    private readonly Dictionary<int, int> _assignedSpots = new() { [1] = 2, [2] = 15 };
    private readonly List<ParkingSession> _sessions;
    private readonly List<PlateReadEvent> _reviews = [];
    private readonly List<GateEvent> _gateEvents = [];
    private readonly List<DemoPayment> _payments;
    private readonly List<AuditLog> _audit = [];
    private readonly Dictionary<int, PrivacyRequest> _privacy;
    private int? _currentUserId;
    private int _nextAccountId = 4;
    private int _nextTariffId = 4;
    private int _nextSessionId = 4;
    private int _nextReviewId = 1;
    private int _nextGateId = 1;
    private int _nextPaymentId = 2;
    private int _tick;
    private string? _simulatedPlate;
    private DateTimeOffset Now => _clock.GetUtcNow();

    public MockApiClient(TimeProvider? clock = null)
    {
        _clock = clock ?? TimeProvider.System;
        var now = Now;
        _tariffEffectiveFrom = TariffToday;
        _tariffHistory.Add(new(now, _tariffEffectiveFrom, "Başlangıç tarifesi", null, DescribeTariff(CurrentTariffs())));
        _accounts = new Dictionary<int, Account>
        {
            [1] = new(new(1, "Örnek Yönetici", AdminEmail, "", UserRole.Admin, true, now), DemoPassword),
            [2] = new(new(2, "Örnek Görevli", OperatorEmail, "", UserRole.Operator, true, now), DemoPassword),
            [3] = new(new(3, "İkinci Görevli", "operator2@otopark.local", "", UserRole.Operator, true, now), DemoPassword)
        };
        _spots = Enumerable.Range(1, 24).Select(id =>
        {
            var zone = _zones[(id - 1) / 12];
            var number = (id - 1) % 12 + 1;
            return new ParkingSpot(id, $"{zone.Code}{number:00}", LotCode, zone.Code, zone.Floor,
                id is 1 or 12 or 13 ? SlotType.Disabled : SlotType.Standard, id is 2 or 13 or 15, id == 14,
                id == 13, true, now, 80 + (number - 1) * 70, zone.Code == "A" ? 120 : 380, 55, 110);
        }).ToArray();
        _sessions =
        [
            NewSession(1, "06ABC123", "A", now.AddMinutes(-35)),
            NewSession(2, "34DEF456", "B", now.AddHours(-30)),
            NewSession(3, "35XYZ789", "A", now.AddHours(-4)) with
            {
                Status = SessionStatus.Completed, ExitTime = now.AddHours(-3), DurationMinutes = 60,
                Fee = 30m, PaidAmount = 30m, IsPaid = true
            }
        ];
        _payments = [new(PaymentMethod.Card, 30m, now.AddHours(-3))];
        _privacy = new Dictionary<int, PrivacyRequest>
        {
            [1] = new(1, "Örnek Sürücü", "surucu@example.test", "35XYZ789", PrivacyRequestType.Delete,
                "Tamamlanan park kaydımın silinmesini istiyorum.", PrivacyRequestStatus.Open, null, now, null)
        };
        AddPlateRead("06AB123", now.AddMinutes(-2));
        AddPlateRead("34KLM987", now.AddMinutes(-1));
    }

    public Task<User> LoginAsync(string email, string password, bool rememberMe = false, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var account = _accounts.Values.FirstOrDefault(a => string.Equals(a.Profile.Email, email.Trim(),
                StringComparison.OrdinalIgnoreCase));
            if (account is null || !account.Profile.IsActive || account.Password != password)
                throw new ApiException(HttpStatusCode.Unauthorized, "E-posta veya parola hatalı.");
            if (account.Profile.Role is not (UserRole.Admin or UserRole.Operator))
                throw new ApiException(HttpStatusCode.Forbidden, User.StaffOnlyMessage);
            _currentUserId = account.Profile.Id;
            Audit("Oturum açıldı");
            return ToUser(account.Profile);
        });

    public Task<User> GetMeAsync(CancellationToken ct = default) => Access(ct, () => ToUser(RequireUser()));

    public void Logout()
    {
        lock (_sync)
            _currentUserId = null;
    }

    public Task<IReadOnlyList<ParkingLotSummary>> GetLotsAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<ParkingLotSummary>>(ct, () =>
        {
            var counts = Summary();
            return [new(_lot.Id, _lot.Code, _lot.Name, _lot.Address, _lot.Description, _lot.Floors,
                counts.Total, counts.Free, counts.DisabledTotal, counts.DisabledFree, counts.OccupancyRate,
                _lot.IsActive, _lot.MapWidth, _lot.MapHeight, _lot.Latitude, _lot.Longitude)];
        });

    public Task<ParkingLayout> GetLayoutAsync(string lotCode, CancellationToken ct = default) =>
        Access(ct, () => new ParkingLayout(_lot, _zones.ToArray(), _spots.ToArray()), lotCode: lotCode);

    public Task<ParkingSummary> GetSummaryAsync(string? lotCode = null, CancellationToken ct = default) =>
        Access(ct, Summary, lotCode: lotCode);

    public Task<ParkingSpot> OverrideSpotAsync(string spotCode, bool occupied, string? lotCode = null, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var index = Array.FindIndex(_spots, spot => string.Equals(spot.Code, spotCode.Trim(), StringComparison.OrdinalIgnoreCase));
            if (index < 0)
                throw Missing("Park cebi");
            var spot = SetOccupied(index, occupied);
            Audit("Cep durumu güncellendi", spot.Code);
            return spot;
        }, UserRole.Operator, lotCode);

    public Task<IReadOnlyList<PlateReadEvent>> GetReviewQueueAsync(string? lotCode = null, CancellationToken ct = default) =>
        Access<IReadOnlyList<PlateReadEvent>>(ct, () => _reviews.ToArray(), UserRole.Operator, lotCode);

    public Task<GateResult> ResolveReviewAsync(int id, bool approve, string? correctedPlate = null, CancellationToken ct = default, string? reason = null) =>
        Access(ct, () =>
        {
            var review = _reviews.Find(item => item.Id == id) ?? throw Missing("Onay kaydı");
            GateResult result;
            if (approve)
            {
                var plate = NormalizePlate(string.IsNullOrWhiteSpace(correctedPlate) ? review.PlateRead : correctedPlate);
                result = ProcessPassage(review.Gate, plate, review.CameraId, review.Confidence, isManual: true).Result;
            }
            else
            {
                var index = _gateEvents.FindIndex(item => item.Id == review.GateEventId);
                const string message = "Geçiş görevli tarafından reddedildi.";
                _gateEvents[index] = _gateEvents[index] with { Decision = GateDecision.Denied, Message = message };
                result = new(review.GateEventId, GateDecision.Denied, message, null, null, 0m, null, false, LotCode, null);
            }
            _reviews.Remove(review);
            Audit(approve ? "Onay kaydı sonuçlandırıldı" : "Onay kaydı reddedildi",
                string.IsNullOrWhiteSpace(reason) ? $"Kayıt #{id}" : $"Kayıt #{id} · {reason.Trim()}");
            return result;
        }, UserRole.Operator);

    public Task<GateResult> ManualPassageAsync(GateType gate, string plate, string? lotCode = null, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var result = ProcessPassage(gate, NormalizePlate(plate), "manuel", 1, isManual: true).Result;
            Audit(gate == GateType.Entry ? "Manuel giriş" : "Manuel çıkış", result.Message);
            return result;
        }, UserRole.Operator, lotCode);

    public async Task OpenSimulatedBarrierAsync(GateType gate, string reason, string? lotCode = null, CancellationToken ct = default) =>
        await Access(ct, () =>
        {
            var direction = gate switch
            {
                GateType.Entry => "Giriş",
                GateType.Exit => "Çıkış",
                _ => throw BadRequest("Geçerli bir bariyer seçin.")
            };
            if (string.IsNullOrWhiteSpace(reason))
                throw BadRequest("Bariyeri açmak için bir gerekçe yazın.");
            if (reason.Trim().Length > 240)
                throw BadRequest("Açma gerekçesi en fazla 240 karakter olabilir.");
            return Audit("Örnek bariyer manuel açıldı", $"{LotCode} · {direction} · {reason.Trim()}");
        }, UserRole.Operator, lotCode).ConfigureAwait(false);

    public Task<IReadOnlyList<GateEvent>> GetGateEventsAsync(string? lotCode = null, int limit = 50, CancellationToken ct = default) =>
        Access<IReadOnlyList<GateEvent>>(ct, () => _gateEvents.AsEnumerable().Reverse().Take(Math.Clamp(limit, 1, 500)).ToArray(),
            UserRole.Operator, lotCode);

    public Task<IReadOnlyList<ParkingSession>> GetActiveSessionsAsync(string? lotCode = null, CancellationToken ct = default) =>
        Access<IReadOnlyList<ParkingSession>>(ct, () => _sessions.Where(s => s.Status == SessionStatus.Active)
            .OrderByDescending(s => s.EntryTime).Select(WithFee).ToArray(), UserRole.Operator, lotCode);

    public Task<Payment> TakeCashPaymentAsync(int sessionId, CancellationToken ct = default) =>
        TakeCounterPaymentAsync(sessionId, PaymentMethod.Cash, ct);

    public Task<Payment> TakePosPaymentAsync(int sessionId, CancellationToken ct = default) =>
        TakeCounterPaymentAsync(sessionId, PaymentMethod.Card, ct);

    public async Task AssignSpotAsync(int spotId, string plate, CancellationToken ct = default) =>
        await Access(ct, () =>
        {
            var index = Array.FindIndex(_spots, s => s.Id == spotId && s.IsActive);
            if (index < 0)
                throw Missing("Park cebi");
            var normalized = NormalizePlate(plate);
            var session = _sessions.Find(s => s.Status == SessionStatus.Active && s.Plate == normalized) ?? throw Missing("Aktif park oturumu");
            var spot = _spots[index];
            if (spot.Type == SlotType.Disabled && !session.IsDisabledPermit)
                throw new ApiException(HttpStatusCode.UnprocessableEntity, "Geçerli engelli izni olmayan araç engelli park yerine atanamaz.");
            if (_assignedSpots.Any(pair => pair.Value == spotId && pair.Key != session.Id))
                throw new ApiException(HttpStatusCode.Conflict, "Seçili cep başka bir araca atanmış.");
            if (_assignedSpots.TryGetValue(session.Id, out var previous) && previous != spotId)
                SetOccupied(Array.FindIndex(_spots, s => s.Id == previous), false);
            _assignedSpots[session.Id] = spotId;
            var origin = _sessionOrigin.GetValueOrDefault(session.Id);
            _sessionOrigin[session.Id] = (spot.Code, origin.Source, origin.Actor);
            SetOccupied(index, true);
            return Audit("Araç cebe atandı", $"{normalized} · {spot.Code}");
        }, UserRole.Operator).ConfigureAwait(false);

    private Task<Payment> TakeCounterPaymentAsync(int sessionId, PaymentMethod method, CancellationToken ct) =>
        Access(ct, () =>
        {
            var index = _sessions.FindIndex(s => s.Id == sessionId && s.Status == SessionStatus.Active);
            if (index < 0)
                throw Missing("Aktif park oturumu");
            var session = WithFee(_sessions[index]);
            var amount = Math.Max(0m, session.Fee - session.PaidAmount);
            if (amount == 0m)
                throw BadRequest("Bu oturum için tahsil edilecek ücret yok.");
            var id = _nextPaymentId++;
            _payments.Add(new(method, amount, Now));
            _sessions[index] = session with { PaidAmount = session.PaidAmount + amount, IsPaid = true };
            var label = method == PaymentMethod.Cash ? "nakit" : "POS";
            Audit("Gişe ödemesi alındı", $"Oturum #{sessionId} · {label}");
            return new Payment(id, PaymentStatus.Success, amount, $"Örnek {label} ödeme kaydedildi.", $"ornek-{id}");
        }, UserRole.Operator);

    public Task<IReadOnlyList<CameraAgent>> GetAgentsAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<CameraAgent>>(ct, Agents, UserRole.Operator);

    private CameraAgent[] Agents() =>
    [
        new("giris-1", "Gate", "Running", 4.2, null, Now, true, LotCode),
        new("cikis-1", "Gate", "Running", 4.1, null, Now, true, LotCode),
        new("doluluk-1", "Occupancy", "Running", 2.0, null, Now, true, LotCode)
    ];

    private T WithLock<T>(CancellationToken ct, Func<T> action, UserRole? requiredRole = null, string? lotCode = null)
    {
        lock (_sync)
        {
            ct.ThrowIfCancellationRequested();
            ActivateDueTariffs();
            if (requiredRole is not null)
                RequireUser(adminOnly: requiredRole == UserRole.Admin);
            if (!string.IsNullOrWhiteSpace(lotCode) && !string.Equals(lotCode.Trim(), LotCode, StringComparison.OrdinalIgnoreCase))
                throw Missing("Otopark");
            return action();
        }
    }

    private async Task<T> Access<T>(CancellationToken ct, Func<T> action, UserRole? requiredRole = null, string? lotCode = null) =>
        await Task.FromResult(WithLock(ct, action, requiredRole, lotCode)).ConfigureAwait(false);

    private AdminUser? CurrentUser() =>
        _currentUserId is int id && _accounts.TryGetValue(id, out var account) && account.Profile.IsActive
        && account.Profile.Role is UserRole.Admin or UserRole.Operator ? account.Profile : null;

    private AdminUser RequireUser(bool adminOnly = false)
    {
        var user = CurrentUser() ?? throw new ApiException(HttpStatusCode.Unauthorized, "Devam etmek için giriş yapın.");
        if (adminOnly && user.Role != UserRole.Admin)
            throw new ApiException(HttpStatusCode.Forbidden, "Bu işlem için yönetici yetkisi gerekli.");
        return user;
    }

    private static User ToUser(AdminUser profile) => new(profile.Id, profile.FullName, profile.Email, profile.Phone, profile.Role);
    private static ApiException Missing(string item) => new(HttpStatusCode.NotFound, $"{item} bulunamadı.");
    private static ApiException BadRequest(string message) => new(HttpStatusCode.BadRequest, message);
    private sealed record Account(AdminUser Profile, string Password);
    private sealed record DemoPayment(PaymentMethod Method, decimal Amount, DateTimeOffset CreatedAt);
}

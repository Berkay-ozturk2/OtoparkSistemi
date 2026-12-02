namespace OtoparkSistemi.Desktop.Core.Api;

public sealed partial class MockApiClient
{
    internal IReadOnlyList<ParkingUpdate> AdvanceSimulation(CancellationToken ct) =>
        WithLock<IReadOnlyList<ParkingUpdate>>(ct, () =>
        {
            var tick = ++_tick;
            var sensor = _spots[23];
            var changed = _assignedSpots.ContainsValue(sensor.Id)
                ? new List<ParkingSpot>()
                : new List<ParkingSpot> { SetOccupied(23, !sensor.IsOccupied) };
            var updates = new List<ParkingUpdate>();
            if (CurrentUser()?.Role == UserRole.Operator && _abandonedNotices.Count > 0)
            {
                updates.AddRange(_abandonedNotices.Values);
                _abandonedNotices.Clear();
            }
            if (CurrentUser() is not null)
            {
                if (_simulatedPlate is string plate)
                {
                    var passage = ProcessPassage(GateType.Exit, plate, "cikis-1", 0.96, isManual: false);
                    if (passage.ChangedSpot is not null)
                        changed.Add(passage.ChangedSpot);
                    updates.Add(passage.Update);
                    _simulatedPlate = null;
                }
                else if (tick % 3 == 1)
                {
                    var passage = ProcessPassage(GateType.Entry, $"06DM{tick % 900 + 100:000}", "giris-1", 0.96, isManual: false);
                    if (passage.ChangedSpot is not null)
                        changed.Add(passage.ChangedSpot);
                    if (passage.Result.Decision == GateDecision.Allowed)
                        _simulatedPlate = passage.Update.Event.Plate;
                    updates.Add(passage.Update);
                }
                else if (_reviews.Count < 20)
                {
                    updates.Add(AddPlateRead($"06OK{tick % 900 + 100:000}", Now));
                    updates.Add(new ReviewQueueChanged(_reviews.Count, LotCode));
                }
                updates.Add(new AgentsChanged(Agents()));
            }
            if (changed.Count > 0)
                updates.Add(new SlotsChanged(changed.ToArray()));
            updates.Add(new SummaryChanged(Summary()));
            return updates;
        });

    private ParkingSummary Summary()
    {
        var occupied = _spots.Count(s => s.IsOccupied);
        var disabled = _spots.Where(s => s.Type == SlotType.Disabled).ToArray();
        return new(LotCode, _spots.Length, occupied,
            _spots.Count(s => s.Type == SlotType.Standard && !s.IsOccupied && !s.IsReserved),
            _spots.Count(s => s.IsReserved), (double)occupied / _spots.Length,
            disabled.Length, disabled.Count(s => s.IsOccupied), disabled.Count(s => !s.IsOccupied && !s.IsReserved));
    }

    private ParkingSpot SetOccupied(int index, bool occupied) =>
        _spots[index] = _spots[index] with { IsOccupied = occupied, UpdatedAt = Now };

    private ParkingSession NewSession(int id, string plate, string zone, DateTimeOffset now) =>
        new(id, plate, LotCode, _lot.Name, zone, now, null, 0, 0m, 0m, false, SessionStatus.Active, false);

    private ParkingSession WithFee(ParkingSession session)
    {
        var minutes = Math.Max(0, (int)((session.ExitTime ?? Now) - session.EntryTime).TotalMinutes);
        var fee = TariffPricing.Calculate((session.ExitTime ?? Now) - session.EntryTime, _tariffs.Values, FreeMinutes, _dailyMaxFee);
        return session with { DurationMinutes = minutes, Fee = fee, IsPaid = session.PaidAmount >= fee };
    }

    private (GateResult Result, GateChanged Update, ParkingSpot? ChangedSpot) ProcessPassage(
        GateType gate, string plate, string camera, double confidence, bool isManual)
    {
        var sessionIndex = _sessions.FindIndex(s => s.Plate == plate && s.Status == SessionStatus.Active);
        var now = Now;
        var decision = GateDecision.Denied;
        ParkingSession? session = sessionIndex >= 0 ? WithFee(_sessions[sessionIndex]) : null;
        ParkingSpot? changed = null;
        string message;
        if (gate == GateType.Entry)
        {
            var spaceIndex = Array.FindIndex(_spots, s => s.Type == SlotType.Standard && !s.IsOccupied
                && !s.IsReserved && !_assignedSpots.ContainsValue(s.Id));
            if (session is not null)
                message = "Araç zaten içeride.";
            else if (spaceIndex < 0)
                message = "Otoparkta boş cep yok.";
            else
            {
                changed = SetOccupied(spaceIndex, true);
                session = NewSession(_nextSessionId++, plate, changed.ZoneCode, now);
                _sessions.Add(session);
                _assignedSpots.Add(session.Id, changed.Id);
                _sessionOrigin[session.Id] = (changed.Code, isManual ? OperationSource.Manual : OperationSource.Camera,
                    isManual ? CurrentUser()?.Email : null);
                decision = GateDecision.Allowed;
                message = $"Giriş onaylandı. Önerilen cep {changed.Code}.";
            }
        }
        else if (session is null)
            message = "Aktif park oturumu bulunamadı.";
        else if (!session.IsPaid)
            message = "Çıkış için ödeme gerekli.";
        else
        {
            _sessions[sessionIndex] = session with { Status = SessionStatus.Completed, ExitTime = now };
            if (isManual)
                _sessionOrigin[session.Id] = (_sessionOrigin.GetValueOrDefault(session.Id).Spot, OperationSource.Manual, CurrentUser()?.Email);
            if (_assignedSpots.Remove(session.Id, out var spotId))
                changed = SetOccupied(spotId - 1, false);
            decision = GateDecision.Allowed;
            message = "Çıkış onaylandı.";
        }

        var suggestion = decision == GateDecision.Allowed && gate == GateType.Entry ? changed : null;
        var gateEvent = new GateEvent(_nextGateId++, camera, gate, plate, confidence, decision, message,
            isManual, now, LotCode, false, session?.ZoneCode);
        _gateEvents.Add(gateEvent);
        var result = new GateResult(gateEvent.Id, decision, message, session?.Id, suggestion?.ZoneCode,
            session?.Fee ?? 0m, suggestion?.Code, false, LotCode, suggestion?.Type);
        return (result, ToGateUpdate(gateEvent, result), changed);
    }

    private GateChanged AddPlateRead(string plate, DateTimeOffset time)
    {
        const string camera = "giris-1";
        const double confidence = 0.62;
        const string message = "Plaka okuması görevli onayı bekliyor.";
        var id = _nextGateId++;
        _reviews.Add(new(_nextReviewId++, id, camera, GateType.Entry, plate, confidence, null, time, LotCode));
        var gateEvent = new GateEvent(id, camera, GateType.Entry, plate, confidence, GateDecision.PendingReview,
            message, false, time, LotCode, false, null);
        _gateEvents.Add(gateEvent);
        return ToGateUpdate(gateEvent, new(id, GateDecision.PendingReview, message, null, null, 0m, null, false, LotCode, null));
    }

    private GateChanged ToGateUpdate(GateEvent gateEvent, GateResult result) =>
        new(gateEvent, result, new(result.EventId, gateEvent.Gate, result.LotCode, result.Decision == GateDecision.Allowed),
            Now, gateEvent.CreatedAt.AddMilliseconds(-120));

    private static string NormalizePlate(string value)
    {
        var normalized = string.Concat(value.Where(char.IsAsciiLetterOrDigit)).ToUpperInvariant();
        if (normalized.Length == 0)
            throw BadRequest("Geçerli bir plaka giriniz.");
        return normalized;
    }
}

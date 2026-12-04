using System.Text.RegularExpressions;
using CommunityToolkit.Mvvm.ComponentModel;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.Camera;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class CameraViewModel(
    IApiClient api, MjpegStreamService? stream, bool useMock, CancellationToken session) : ObservableObject
{
    private const int HistoryLimit = 10;
    private readonly Dictionary<string, CameraReading> _latestByCamera = new(StringComparer.Ordinal);
    private int _agentUpdateVersion;

    [ObservableProperty]
    private IReadOnlyList<CameraChoice> _cameras = [];

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(LastReading))]
    private CameraChoice? _selectedCamera;

    [ObservableProperty]
    private IReadOnlyList<CameraReading> _recentReadings = [];

    [ObservableProperty]
    private string? _dataError;

    public MjpegStreamService? Stream { get; } = stream;
    public BarrierPanelViewModel Barriers { get; } = new(api, useMock, session);
    public CameraReading? LastReading => SelectedCamera is { } camera
        ? GetLatestReading(camera.Id)
        : null;

    internal CameraReading? GetLatestReading(string cameraId) => _latestByCamera.GetValueOrDefault(cameraId);

    internal Task LoadAsync(CancellationToken ct) => Task.WhenAll(LoadCamerasAsync(ct), LoadHistoryAsync(ct));

    private async Task LoadCamerasAsync(CancellationToken ct)
    {
        var version = _agentUpdateVersion;
        try
        {
            var agents = await api.GetAgentsAsync(ct);
            if (version == _agentUpdateVersion && !ct.IsCancellationRequested)
                SetCameras(agents);
        }
        catch (ApiException exception)
        {
            DataError = exception.Message;
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
        }
    }

    private async Task LoadHistoryAsync(CancellationToken ct)
    {
        try
        {
            var events = await api.GetGateEventsAsync(limit: 50, ct: ct);
            if (!ct.IsCancellationRequested)
                AddReadings(events.Select(item => CameraReading.From(item)));
        }
        catch (ApiException exception)
        {
            DataError = exception.Message;
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
        }
    }

    internal void Receive(ParkingUpdate update)
    {
        switch (update)
        {
            case AgentsChanged agents:
                _agentUpdateVersion++;
                SetCameras(agents.Agents);
                break;
            case GateChanged gate:
                Barriers.Receive(gate);
                AddReadings([CameraReading.From(gate.Event, gate.Result.Fee)]);
                break;
        }
    }

    private void SetCameras(IReadOnlyList<CameraAgent> agents)
    {
        var cameras = agents.Where(agent => agent.Type is "Gate" or "Occupancy")
            .Select(agent => new CameraChoice(agent.Id, CameraName(agent.Id, agent.Type == "Occupancy"), agent.LotCode))
            .ToArray();
        if (Cameras.SequenceEqual(cameras))
            return;
        var selectedId = SelectedCamera?.Id;
        Cameras = cameras;
        SelectedCamera = cameras.FirstOrDefault(camera => camera.Id == selectedId) ?? cameras.FirstOrDefault();
    }

    partial void OnSelectedCameraChanged(CameraChoice? value)
    {
        if (value is not null)
            Barriers.SelectLot(value.LotCode);
    }

    private void AddReadings(IEnumerable<CameraReading?> readings)
    {
        var incoming = readings.OfType<CameraReading>().ToArray();
        if (incoming.Length == 0)
            return;

        foreach (var reading in incoming)
        {
            if (!_latestByCamera.TryGetValue(reading.CameraId, out var previous)
                || reading.Timestamp > previous.Timestamp
                || (reading.Timestamp == previous.Timestamp && reading.Id > previous.Id))
                _latestByCamera[reading.CameraId] = reading;
        }
        RecentReadings = RecentReadings.Concat(incoming).DistinctBy(reading => reading.Id)
            .OrderByDescending(reading => reading.Timestamp).ThenByDescending(reading => reading.Id)
            .Take(HistoryLimit).ToArray();
        OnPropertyChanged(nameof(LastReading));
    }

    internal static string CameraName(string id, bool occupancy = false)
    {
        if (occupancy)
            return $"Doluluk · {id}";
        if (id.Contains("giris", StringComparison.OrdinalIgnoreCase) || id.Contains("entry", StringComparison.OrdinalIgnoreCase))
            return $"Giriş · {id}";
        if (id.Contains("cikis", StringComparison.OrdinalIgnoreCase) || id.Contains("exit", StringComparison.OrdinalIgnoreCase))
            return $"Çıkış · {id}";
        return id;
    }
}

public sealed record CameraChoice(string Id, string Label, string? LotCode);

public enum ReadingOutcome { Open, Pending, Payment, Denied }

public sealed partial record CameraReading(
    int Id, string CameraId, string Plate, int Confidence, string Direction, DateTimeOffset Timestamp,
    ReadingOutcome Outcome, string Result)
{
    public string LocalTime => Timestamp.ToOffset(TimeSpan.FromHours(3)).ToString("HH:mm:ss");

    public static CameraReading? From(GateEvent reading, decimal fee = 0)
    {
        if (reading.IsManual || string.IsNullOrWhiteSpace(reading.CameraId))
            return null;
        var entry = reading.Gate == GateType.Entry;
        var (outcome, result) = reading.Decision switch
        {
            GateDecision.Allowed => (ReadingOutcome.Open, entry ? "Giriş açıldı" : "Çıkış açıldı"),
            GateDecision.PendingReview => (ReadingOutcome.Pending, "Onaya düştü"),
            GateDecision.Denied when !entry && (fee > 0 || reading.Message.Contains("ödeme gerekli", StringComparison.OrdinalIgnoreCase))
                => (ReadingOutcome.Payment, "Ödeme bekliyor"),
            _ => (ReadingOutcome.Denied, "Geçiş reddedildi")
        };
        var plate = PlatePattern().Replace(reading.Plate, "$1 $2 $3");
        return new(reading.Id, reading.CameraId, plate, (int)Math.Round(Math.Clamp(reading.Confidence, 0, 1) * 100),
            entry ? "Giriş" : "Çıkış", reading.CreatedAt, outcome, result);
    }

    [GeneratedRegex(@"^(\d{2})([A-Z]{1,3})(\d{2,4})$")]
    private static partial Regex PlatePattern();
}

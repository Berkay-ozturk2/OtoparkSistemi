using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class LiveOperationsViewModel : OperatorTool
{
    private readonly ManualViewModel _manual;
    private readonly Func<string, string, Task> _openManual;
    private readonly Action _openMap;
    private bool _isActive;
    private int _searchVersion;

    public LiveOperationsViewModel(CameraViewModel camera, QueueViewModel queue, MapViewModel map, ManualViewModel manual,
        Func<string, string, Task> openManual, Action openMap, CancellationToken session) : base(session)
    {
        Camera = camera;
        Queue = queue;
        Map = map;
        _manual = manual;
        _openManual = openManual;
        _openMap = openMap;
        map.PropertyChanged += (_, args) =>
        {
            if (_isActive && args.PropertyName == nameof(MapViewModel.SelectedLot))
                ApplyLot();
        };
        camera.PropertyChanged += (_, args) =>
        {
            if (!_isActive) return;
            if (args.PropertyName == nameof(CameraViewModel.Cameras))
                UpdateCameras();
            if (args.PropertyName == nameof(CameraViewModel.LastReading))
                OnPropertyChanged(nameof(LastReading));
        };
    }

    public CameraViewModel Camera { get; }
    public QueueViewModel Queue { get; }
    public MapViewModel Map { get; }

    [ObservableProperty] private IReadOnlyList<CameraChoice> _cameras = [];

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(LastReading))]
    private CameraChoice? _selectedCamera;

    [ObservableProperty] private string _searchPlate = "";
    [ObservableProperty] private string? _lastSearchedPlate;

    public CameraReading? LastReading => SelectedCamera is { } camera ? Camera.GetLatestReading(camera.Id) : null;

    internal void SetActive(bool active)
    {
        if (_isActive == active) return;
        _isActive = active;
        if (active)
        {
            ApplyLot();
            _ = Map.ActivateAsync();
        }
        else
        {
            ClearSearchResult();
            _ = Queue.SetLotFilterAsync(false);
        }
    }

    private void ApplyLot()
    {
        ClearSearchResult();
        UpdateCameras();
        _ = Queue.SetLotFilterAsync(true, Map.SelectedLot?.Code);
    }

    partial void OnSearchPlateChanged(string value) => ClearSearchResult();

    private void ClearSearchResult()
    {
        _searchVersion++;
        LastSearchedPlate = null;
        Error = Message = null;
    }

    [RelayCommand]
    private Task SearchAsync() => RunAsync(async () =>
    {
        LastSearchedPlate = null;
        if (Map.SelectedLot is not { } lot) { Error = "Bir otopark seçin."; return; }
        if (NormalizePlate(SearchPlate) is not { } plate) { Error = InvalidPlate; return; }

        var version = _searchVersion;
        ParkingSession? result;
        try
        {
            result = await _manual.FindActiveSessionAsync(lot.Code, plate);
        }
        catch (ApiException) when (version != _searchVersion)
        {
            return;
        }
        if (version != _searchVersion) return;

        LastSearchedPlate = plate;
        Message = result is null
            ? "Bu plakaya ait açık giriş bulunamadı."
            : $"Araç içeride · Giriş {result.EntryTime.LocalDateTime:dd.MM HH:mm}";
    });

    private void UpdateCameras()
    {
        var code = Map.SelectedLot?.Code;
        var previousId = SelectedCamera?.Id;
        Cameras = code is null ? [] : Camera.Cameras
            .Where(camera => string.Equals(camera.LotCode, code, StringComparison.OrdinalIgnoreCase)).ToArray();
        SelectedCamera = Cameras.FirstOrDefault(camera => camera.Id == previousId)
            ?? Cameras.FirstOrDefault(camera => camera.Label.StartsWith("Giriş ·", StringComparison.Ordinal))
            ?? Cameras.FirstOrDefault();
        OnPropertyChanged(nameof(LastReading));
    }

    [RelayCommand]
    private Task OpenManualAsync() => Map.SelectedLot is { } lot
        ? _openManual(lot.Code, Queue.Selected is null ? "" : Queue.Plate)
        : Task.CompletedTask;

    [RelayCommand]
    private Task OpenSearchedPlateAsync() => Map.SelectedLot is { } lot && LastSearchedPlate is { } plate
        ? _openManual(lot.Code, plate)
        : Task.CompletedTask;

    [RelayCommand]
    private void OpenMap() => _openMap();
}

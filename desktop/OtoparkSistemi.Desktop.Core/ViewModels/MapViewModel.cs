using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class MapViewModel(IApiClient api, UserRole role, bool useMock, CancellationToken session) : OperatorTool(session)
{
    private ParkingLayout? _layout;
    private readonly Dictionary<int, SpotTile> _tiles = [];
    private readonly Dictionary<int, ParkingSpot> _loadingUpdates = [];
    private int _loadVersion;
    private string? _pendingLotCode;
    private bool _replacingLots;

    [ObservableProperty] private IReadOnlyList<ParkingLotSummary> _lots = [];
    [ObservableProperty] private ParkingLotSummary? _selectedLot;
    [ObservableProperty] private IReadOnlyList<Floor> _floors = [];
    [ObservableProperty] private Floor? _selectedFloor;
    [ObservableProperty] private IReadOnlyList<MapZone> _zones = [];
    [ObservableProperty] private MapZone? _selectedZone;
    [ObservableProperty] private IReadOnlyList<SpotTile> _visibleSpots = [];
    [ObservableProperty] private IReadOnlyList<MapDecoration> _decor = [];
    [ObservableProperty] private double _mapWidth = 1000;
    [ObservableProperty] private double _mapHeight = 600;
    [ObservableProperty] private SpotTile? _selectedSpot;
    [ObservableProperty] private SpotDetail? _detail;
    [ObservableProperty] private string _zoneSummary = "";
    [ObservableProperty] private DateTimeOffset? _lastUpdatedAt;

    public string OverdueInfo => useMock || role == UserRole.Admin
        ? "Kırmızı çerçeve · Süresi aşılmış araç"
        : "Süre aşımı işaretleri yönetici oturumunda görünür.";

    [RelayCommand]
    internal async Task ActivateAsync()
    {
        if (SessionToken.IsCancellationRequested) return;
        if (Lots.Count > 0)
        {
            if (SelectedLot is { } current) await LoadLotAsync(current.Code);
            return;
        }
        if (Busy) return;
        await RunAsync(async () =>
        {
            _replacingLots = true;
            try
            {
                Lots = await api.GetLotsAsync(SessionToken);
                SelectedLot = Lots.FirstOrDefault();
            }
            finally { _replacingLots = false; }
        });
        if (SelectedLot is { } selected) await LoadLotAsync(selected.Code);
    }

    partial void OnSelectedLotChanged(ParkingLotSummary? value)
    {
        if (_layout?.Lot.Code != value?.Code)
        {
            _layout = null;
            _tiles.Clear();
            _loadingUpdates.Clear();
            LastUpdatedAt = null;
            Floors = [];
            SelectedFloor = null;
            BuildZones();
        }
        if (!_replacingLots && value is not null)
            _ = LoadLotAsync(value.Code);
    }

    partial void OnSelectedFloorChanged(Floor? value) => BuildZones();
    partial void OnSelectedZoneChanged(MapZone? value) => UpdateVisible();

    private async Task LoadLotAsync(string code)
    {
        _pendingLotCode = code;
        while (!Busy && !SessionToken.IsCancellationRequested && _pendingLotCode is { } next)
        {
            _pendingLotCode = null;
            if (SelectedLot?.Code == next)
                await RunAsync(() => LoadLayoutAsync(next));
        }
    }

    private async Task LoadLayoutAsync(string code)
    {
        var load = ++_loadVersion;
        var previousFloor = SelectedFloor?.FloorNumber;
        var layout = await api.GetLayoutAsync(code, SessionToken);
        if (load != _loadVersion || SelectedLot?.Code != code) return;
        _layout = layout;
        _tiles.Clear();
        foreach (var spot in layout.Slots)
        {
            var value = _loadingUpdates.TryGetValue(spot.Id, out var latest) && latest.UpdatedAt >= spot.UpdatedAt ? latest : spot;
            _tiles[spot.Id] = new SpotTile(value);
        }
        _loadingUpdates.Clear();
        MapWidth = Math.Max(1, layout.Lot.MapWidth);
        MapHeight = Math.Max(1, layout.Lot.MapHeight);
        Floors = layout.Lot.Floors.Count > 0 ? layout.Lot.Floors : [new Floor(0, "Zemin")];
        SelectedFloor = Floors.FirstOrDefault(floor => floor.FloorNumber == previousFloor) ?? Floors[0];
        BuildZones();
        LastUpdatedAt = DateTimeOffset.Now;
        await MarkOverdueAsync(code);
    }

    internal void Receive(SlotsChanged update)
    {
        foreach (var spot in update.Slots.Where(item => item.LotCode == SelectedLot?.Code))
        {
            if (Busy && (!_loadingUpdates.TryGetValue(spot.Id, out var buffered) || buffered.UpdatedAt <= spot.UpdatedAt))
                _loadingUpdates[spot.Id] = spot;
            if (_layout?.Lot.Code == spot.LotCode && _tiles.TryGetValue(spot.Id, out var tile)
                && spot.UpdatedAt >= tile.Spot.UpdatedAt && spot != tile.Spot)
            {
                var changed = tile.Spot with { UpdatedAt = spot.UpdatedAt } != spot;
                tile.Spot = spot;
                LastUpdatedAt = DateTimeOffset.Now;
                if (!spot.IsOccupied)
                {
                    tile.IsOverdue = false;
                    if (ReferenceEquals(SelectedSpot, tile)) Detail = null;
                }
                if (changed) _ = tile.FlashAsync(SessionToken);
            }
        }
        UpdateCounts();
    }

    [RelayCommand]
    private async Task InspectAsync(SpotTile? tile)
    {
        if (tile is null) return;
        SelectedSpot = tile;
        Detail = null;
        Error = null;
        try
        {
            var detail = await api.GetSpotDetailAsync(tile.Spot.Id, SessionToken);
            if (ReferenceEquals(tile, SelectedSpot) && !SessionToken.IsCancellationRequested) Detail = detail;
        }
        catch (ApiException exception) { if (ReferenceEquals(tile, SelectedSpot)) Error = exception.Message; }
        catch (OperationCanceledException) when (SessionToken.IsCancellationRequested) { }
    }

    private async Task MarkOverdueAsync(string lot)
    {
        if (!useMock && role != UserRole.Admin) return;
        var overdue = useMock ? null : (await api.GetAbandonedVehiclesAsync(lot, SessionToken)).Select(item => item.Id).ToHashSet();
        if (overdue?.Count == 0) return;
        var occupied = _tiles.Values.Where(tile => tile.Spot.IsOccupied).ToArray();
        var marked = new System.Collections.Concurrent.ConcurrentBag<SpotTile>();
        await Parallel.ForEachAsync(occupied, new ParallelOptions { MaxDegreeOfParallelism = 4, CancellationToken = SessionToken },
            async (tile, ct) =>
            {
                var detail = await api.GetSpotDetailAsync(tile.Spot.Id, ct);
                if (useMock ? detail.IsOverdue : detail.SessionId is int id && overdue!.Contains(id)) marked.Add(tile);
            });
        foreach (var tile in marked)
            tile.IsOverdue = tile.Spot.IsOccupied;
    }

    private void BuildZones()
    {
        var code = SelectedZone?.Code;
        var floor = SelectedFloor?.FloorNumber;
        Zones = [new(null, "Tüm bölgeler"), ..(_layout?.Zones ?? [])
            .Where(zone => zone.Floor == floor).Select(zone => new MapZone(zone.Code, zone.Name))];
        SelectedZone = Zones.FirstOrDefault(zone => zone.Code == code) ?? Zones[0];
        Decor = (_layout?.Lot.Decor ?? []).Where(item => item.Floor is null || item.Floor == floor).ToArray();
        UpdateVisible();
    }

    private void UpdateVisible()
    {
        var zone = SelectedZone?.Code;
        VisibleSpots = _tiles.Values.Where(tile => tile.Spot.IsActive && tile.Spot.Floor == SelectedFloor?.FloorNumber
            && (zone is null || tile.Spot.ZoneCode == zone)).ToArray();
        SelectedSpot = null;
        Detail = null;
        UpdateCounts();
    }

    private void UpdateCounts()
    {
        var occupied = VisibleSpots.Count(tile => tile.Spot.IsOccupied);
        var reserved = VisibleSpots.Count(tile => tile.Spot.IsReserved && !tile.Spot.IsOccupied);
        ZoneSummary = $"{VisibleSpots.Count - occupied - reserved} boş · {occupied} dolu · {reserved} rezerve";
    }
}

public sealed record MapZone(string? Code, string Label);

public sealed partial class SpotTile(ParkingSpot spot) : ObservableObject
{
    private int _flashVersion;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(Status))]
    private ParkingSpot _spot = spot;

    [ObservableProperty] private bool _isOverdue;
    [ObservableProperty] private bool _isFlashing;

    public string Status => Spot.IsOccupied ? "Dolu" : Spot.IsReserved ? "Rezerve" : "Boş";

    internal async Task FlashAsync(CancellationToken ct)
    {
        var version = ++_flashVersion;
        IsFlashing = true;
        try { await Task.Delay(650, ct); }
        catch (OperationCanceledException) when (ct.IsCancellationRequested) { }
        finally { if (version == _flashVersion) IsFlashing = false; }
    }
}

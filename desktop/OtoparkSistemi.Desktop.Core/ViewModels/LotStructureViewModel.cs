using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class LotStructureViewModel(IApiClient api, CancellationToken session) : OperatorTool(session)
{
    private ParkingLayout? _layout;
    [ObservableProperty] private string _lotName = "";
    [ObservableProperty] private double _mapWidth = 1000;
    [ObservableProperty] private double _mapHeight = 600;
    [ObservableProperty] private IReadOnlyList<Zone> _zones = [];
    [ObservableProperty] private Zone? _zone;
    [ObservableProperty] private IReadOnlyList<ParkingSpot> _spots = [];
    [ObservableProperty] private IReadOnlyList<MapDecoration> _decor = [];
    [ObservableProperty] private ParkingSpot? _selected;
    [ObservableProperty] private SlotType _type;

    public IReadOnlyList<SpotTypeOption> Types { get; } = [new(SlotType.Standard, "Normal"), new(SlotType.Disabled, "Engelli")];

    [RelayCommand]
    internal Task RefreshAsync() => RunAsync(async () =>
    {
        var lots = await api.GetLotsAsync(SessionToken);
        var lot = lots.FirstOrDefault(item => item.Code == "GAZI") ?? lots.FirstOrDefault();
        if (lot is null)
        {
            Error = "Önizleme için etkin otopark bulunamadı.";
            return;
        }
        var previous = Zone?.Id;
        _layout = await api.GetLayoutAsync(lot.Code, SessionToken);
        LotName = _layout.Lot.Name;
        MapWidth = Math.Max(1, _layout.Lot.MapWidth);
        MapHeight = Math.Max(1, _layout.Lot.MapHeight);
        Zones = _layout.Zones.OrderBy(item => item.Floor).ThenBy(item => item.Code).ToArray();
        Zone = Zones.FirstOrDefault(item => item.Id == previous) ?? Zones.FirstOrDefault();
        SetSpots();
    });

    partial void OnZoneChanged(Zone? value) => SetSpots();
    partial void OnSelectedChanged(ParkingSpot? value) => Type = value?.Type ?? SlotType.Standard;

    [RelayCommand]
    private Task SaveAsync() => RunAsync(async () =>
    {
        if (_layout is not { } layout || Selected is not { } spot) return;
        if (spot.Type == Type) { Message = "Cep türü zaten seçili."; return; }
        var updated = await api.UpdateSpotTypeAsync(spot.Id, Type, SessionToken);
        _layout = layout with { Slots = layout.Slots.Select(item => item.Id == updated.Id ? updated : item).ToArray() };
        SetSpots();
        Selected = Spots.FirstOrDefault(item => item.Id == updated.Id);
        Message = $"{updated.Code} cep türü güncellendi.";
    });

    private void SetSpots()
    {
        var zone = Zone;
        Spots = (_layout?.Slots ?? []).Where(spot => zone is not null && spot.ZoneCode == zone.Code && spot.Floor == zone.Floor)
            .OrderBy(spot => spot.Code).ToArray();
        Decor = (_layout?.Lot.Decor ?? []).Where(item => item.Floor is null || item.Floor == zone?.Floor).ToArray();
        Selected = null;
    }
}

public sealed record SpotTypeOption(SlotType Value, string Label);

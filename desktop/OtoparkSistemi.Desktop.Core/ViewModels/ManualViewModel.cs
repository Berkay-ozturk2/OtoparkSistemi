using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class ManualViewModel(IApiClient api, bool useMock, CancellationToken session) : OperatorTool(session)
{
    [ObservableProperty] private string _plate = "";
    [ObservableProperty] private IReadOnlyList<ParkingLotSummary> _lots = [];
    [ObservableProperty] private ParkingLotSummary? _selectedLot;
    [ObservableProperty] private IReadOnlyList<ParkingSpot> _spots = [];
    [ObservableProperty] private ParkingSpot? _selectedSpot;
    [ObservableProperty] private ParkingSession? _activeSession;
    [ObservableProperty] private string? _vehicleStatus;

    public bool CanUsePos { get; } = useMock;

    partial void OnPlateChanged(string value) => ClearVehicle();
    partial void OnSelectedLotChanged(ParkingLotSummary? value) => ClearVehicle();

    internal Task LoadAsync() => Lots.Count > 0 ? Task.CompletedTask : RunAsync(async () =>
    {
        Lots = await api.GetLotsAsync(SessionToken);
        SelectedLot = Lots.FirstOrDefault();
    });

    [RelayCommand]
    private Task FindAsync() => RunAsync(async () =>
    {
        if (!TryInput(out var plate, out var lot)) return;
        await ReadVehicleAsync(plate, lot);
    });

    [RelayCommand] private Task EnterAsync() => MoveAsync(GateType.Entry);
    [RelayCommand] private Task ExitAsync() => MoveAsync(GateType.Exit);
    [RelayCommand] private Task CashAsync() => PayAsync(false);
    [RelayCommand] private Task PosAsync() => PayAsync(true);

    [RelayCommand]
    private Task AssignAsync() => RunAsync(async () =>
    {
        if (ActiveSession is not { } vehicle || SelectedSpot is not { } spot)
        {
            Error = "Aktif bir araç sorgulayın ve park cebi seçin.";
            return;
        }
        await api.AssignSpotAsync(spot.Id, vehicle.Plate, SessionToken);
        Message = $"{vehicle.Plate} · {spot.Code} cebine atandı.";
    });

    [RelayCommand]
    private void Cancel()
    {
        if (Busy) return;
        Plate = "";
        ClearVehicle();
        Error = Message = null;
    }

    private Task MoveAsync(GateType gate) => RunAsync(async () =>
    {
        if (!TryInput(out var plate, out var lot)) return;
        var result = await api.ManualPassageAsync(gate, plate, lot, SessionToken);
        if (result.Decision == GateDecision.Allowed)
            Message = result.Message;
        else
            Error = result.Message;
        await ReadVehicleAsync(plate, lot);
    });

    private Task PayAsync(bool pos) => RunAsync(async () =>
    {
        if (pos && !CanUsePos) return;
        if (ActiveSession is not { } vehicle || SelectedLot is not { } lot)
        {
            Error = "Önce içerideki aracı sorgulayın.";
            return;
        }
        var payment = pos ? await api.TakePosPaymentAsync(vehicle.Id, SessionToken)
            : await api.TakeCashPaymentAsync(vehicle.Id, SessionToken);
        if (payment.Status == PaymentStatus.Success)
            Message = payment.Message;
        else
            Error = payment.Message;
        await ReadVehicleAsync(vehicle.Plate, lot.Code);
    });

    private async Task ReadVehicleAsync(string plate, string lot)
    {
        ActiveSession = await FindActiveSessionAsync(lot, plate);
        VehicleStatus = ActiveSession is { } vehicle
            ? $"Araç içeride · Ödenecek tutar {Math.Max(0, vehicle.Fee - vehicle.PaidAmount):N2} TL"
            : "Bu plakaya ait açık giriş bulunamadı.";
        if (ActiveSession is null) { Spots = []; return; }
        Spots = (await api.GetLayoutAsync(lot, SessionToken)).Slots.Where(spot => spot.IsActive)
            .OrderBy(spot => spot.Code).ToArray();
    }

    internal async Task<ParkingSession?> FindActiveSessionAsync(string lot, string plate)
    {
        var sessions = await api.GetActiveSessionsAsync(lot, SessionToken);
        return sessions.FirstOrDefault(item => item.Plate == plate);
    }

    private bool TryInput(out string plate, out string lot)
    {
        plate = NormalizePlate(Plate) ?? "";
        lot = SelectedLot?.Code ?? "";
        if (plate.Length == 0) Error = InvalidPlate;
        else if (lot.Length == 0) Error = "Bir otopark seçin.";
        return Error is null;
    }

    private void ClearVehicle()
    {
        ActiveSession = null;
        VehicleStatus = null;
        Spots = [];
        SelectedSpot = null;
    }
}

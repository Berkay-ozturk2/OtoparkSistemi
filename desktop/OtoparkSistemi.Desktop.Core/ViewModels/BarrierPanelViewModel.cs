using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class BarrierPanelViewModel : ObservableObject
{
    private readonly IApiClient _api;
    private readonly CancellationToken _session;
    private readonly TimeProvider _clock;
    private int _lastEntryCommand;
    private int _lastExitCommand;

    [ObservableProperty] private string _lotCode = "GAZI";
    [ObservableProperty] private string _reason = "";
    [ObservableProperty] private string? _feedback;
    [ObservableProperty] private bool _hasError;

    public BarrierPanelViewModel(IApiClient api, bool useMock, CancellationToken session, TimeProvider? clock = null)
    {
        _api = api;
        _session = session;
        _clock = clock ?? TimeProvider.System;
        CanOpenManually = useMock;
        Entry = new BarrierViewModel("Giriş bariyeri", _clock, session);
        Exit = new BarrierViewModel("Çıkış bariyeri", _clock, session);
    }

    public BarrierViewModel Entry { get; }
    public BarrierViewModel Exit { get; }
    public bool CanOpenManually { get; }

    internal void SelectLot(string? lotCode)
    {
        var selected = NormalizeLot(lotCode);
        if (LotCode == selected)
            return;

        LotCode = selected;
        Entry.Reset();
        Exit.Reset();
        _lastEntryCommand = _lastExitCommand = 0;
        Reason = "";
        Feedback = null;
        HasError = false;
    }

    internal void Receive(GateChanged update)
    {
        var command = update.Barrier;
        if (!command.IsOpen || NormalizeLot(command.LotCode) != LotCode)
            return;
        ref var lastCommand = ref (command.Gate == GateType.Entry ? ref _lastEntryCommand : ref _lastExitCommand);
        if (command.EventId <= lastCommand)
            return;

        lastCommand = command.EventId;
        var timing = update.CapturedAt is { } readTime && !update.Event.IsManual
            ? FormatTiming(update.ReceivedAt - readTime, CanOpenManually ? "Örnek okuma → komut" : "Okuma → komut")
            : FormatTiming(update.ReceivedAt - update.Event.CreatedAt,
                update.Event.IsManual ? "Manuel olay → masaüstü" : "Sunucu olayı → masaüstü");
        _ = Lane(command.Gate).OpenAsync(timing);
    }

    [RelayCommand]
    private async Task OpenManuallyAsync(GateType gate)
    {
        if (!CanOpenManually || _session.IsCancellationRequested)
            return;
        if (string.IsNullOrWhiteSpace(Reason))
        {
            HasError = true;
            Feedback = "Bariyeri açmak için bir gerekçe yazın.";
            return;
        }
        var lot = LotCode;
        var requestedAt = _clock.GetTimestamp();
        try
        {
            await _api.OpenSimulatedBarrierAsync(gate, Reason.Trim(), lot, _session);
            if (LotCode != lot || _session.IsCancellationRequested)
                return;
            Reason = "";
            HasError = false;
            Feedback = "Örnek açma işlemi denetim kaydına eklendi.";
            _ = Lane(gate).OpenAsync(FormatTiming(_clock.GetElapsedTime(requestedAt), "Manuel istek → komut"));
        }
        catch (ApiException exception)
        {
            if (LotCode == lot)
            {
                HasError = true;
                Feedback = exception.Message;
            }
        }
        catch (OperationCanceledException) when (_session.IsCancellationRequested)
        {
        }
    }

    private BarrierViewModel Lane(GateType gate) => gate == GateType.Entry ? Entry : Exit;
    private static string NormalizeLot(string? code) => string.IsNullOrWhiteSpace(code) ? "GAZI" : code.Trim().ToUpperInvariant();
    private static string FormatTiming(TimeSpan elapsed, string label) =>
        elapsed < TimeSpan.Zero ? $"{label} · Saatler eşleşmiyor" : $"{label} · {elapsed.TotalMilliseconds:0} ms";
}

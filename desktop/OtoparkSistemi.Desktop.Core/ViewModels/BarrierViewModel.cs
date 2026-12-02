using CommunityToolkit.Mvvm.ComponentModel;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public enum BarrierPhase { Closed, Opening, Open, Closing }

public sealed partial class BarrierViewModel(string title, TimeProvider clock, CancellationToken session) : ObservableObject
{
    private static readonly TimeSpan TravelTime = TimeSpan.FromSeconds(1);
    private static readonly TimeSpan HoldTime = TimeSpan.FromSeconds(5);
    private CancellationTokenSource? _cycle;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(StateLabel))]
    [NotifyPropertyChangedFor(nameof(IsRaised))]
    private BarrierPhase _phase;

    [ObservableProperty]
    private string _timingLabel = "Henüz açma komutu yok.";

    public string Title { get; } = title;
    public bool IsRaised => Phase is BarrierPhase.Opening or BarrierPhase.Open;
    public string StateLabel => Phase switch
    {
        BarrierPhase.Opening => "Açılıyor",
        BarrierPhase.Open => "Açık",
        BarrierPhase.Closing => "Kapanıyor",
        _ => "Kapalı"
    };

    internal async Task OpenAsync(string timingLabel)
    {
        if (session.IsCancellationRequested)
            return;

        _cycle?.Cancel();
        using var cycle = CancellationTokenSource.CreateLinkedTokenSource(session);
        _cycle = cycle;
        TimingLabel = timingLabel;
        try
        {
            if (Phase != BarrierPhase.Open)
            {
                Phase = BarrierPhase.Opening;
                await Task.Delay(TravelTime, clock, cycle.Token);
                cycle.Token.ThrowIfCancellationRequested();
                Phase = BarrierPhase.Open;
            }
            await Task.Delay(HoldTime, clock, cycle.Token);
            cycle.Token.ThrowIfCancellationRequested();
            Phase = BarrierPhase.Closing;
            await Task.Delay(TravelTime, clock, cycle.Token);
            cycle.Token.ThrowIfCancellationRequested();
            Phase = BarrierPhase.Closed;
        }
        catch (OperationCanceledException) when (cycle.IsCancellationRequested)
        {
        }
        finally
        {
            if (ReferenceEquals(_cycle, cycle))
                _cycle = null;
        }
    }

    internal void Reset()
    {
        _cycle?.Cancel();
        Phase = BarrierPhase.Closed;
        TimingLabel = "Henüz açma komutu yok.";
    }
}

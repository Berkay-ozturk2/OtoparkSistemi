using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class RecentViewModel(IApiClient api, bool useMock, CancellationToken session) : OperatorTool(session)
{
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);
    private IReadOnlyList<RecentOperation> _operations = [];
    [ObservableProperty] private DateTime? _date = DateTimeOffset.UtcNow.ToOffset(TurkeyOffset).Date;
    [ObservableProperty] private string _plate = "";
    [ObservableProperty] private SourceOption _source = new(null, "Tüm kaynaklar");
    [ObservableProperty] private IReadOnlyList<OperationRow> _rows = [];

    public IReadOnlyList<SourceOption> Sources { get; } =
        [new(null, "Tüm kaynaklar"), new(OperationSource.Camera, "Kamera"), new(OperationSource.Manual, "Manuel")];
    public bool UseMock { get; } = useMock;

    [RelayCommand]
    internal Task RefreshAsync() => RunAsync(async () =>
    {
        _operations = await api.GetRecentOperationsAsync(SessionToken);
        ApplyFilters();
    });

    partial void OnDateChanged(DateTime? value) => ApplyFilters();
    partial void OnPlateChanged(string value) => ApplyFilters();
    partial void OnSourceChanged(SourceOption value) => ApplyFilters();

    private void ApplyFilters()
    {
        var plate = Compact(Plate);
        Rows = _operations.Where(item => (Date is null || item.OccurredAt.ToOffset(TurkeyOffset).Date == Date.Value.Date)
            && Compact(PlateText.Display(item.Plate)).Contains(plate, StringComparison.OrdinalIgnoreCase)
            && (Source?.Value is null || item.Source == Source.Value))
            .Select(item => new OperationRow(PlateText.Display(item.Plate), Format(item.EntryTime), Format(item.ExitTime), item.SpotCode ?? "—",
                item.Fee is decimal fee ? $"{fee:N2} TL" : "—", item.Source switch
                {
                    OperationSource.Camera => "Kamera", OperationSource.Manual => "Manuel", _ => "—"
                }, item.Actor ?? "—", item.Status)).ToArray();
    }

    private static string Compact(string value) => string.Concat(value.Where(char.IsLetterOrDigit));
    private static string Format(DateTimeOffset? value) => value?.ToOffset(TurkeyOffset).ToString("dd.MM HH:mm") ?? "—";
}

public sealed record SourceOption(OperationSource? Value, string Label);
public sealed record OperationRow(string Plate, string Entry, string Exit, string Spot, string Fee, string Source, string Actor, string Status);

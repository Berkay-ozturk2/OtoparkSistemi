using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class AbandonedViewModel(IApiClient api, bool useMock, CancellationToken session) : OperatorTool(session)
{
    [ObservableProperty] private IReadOnlyList<AbandonedRow> _rows = [];
    [ObservableProperty] private AbandonedRow? _selected;
    [ObservableProperty] private string _threshold = "";

    public bool CanSimulate { get; } = useMock;
    public string ActionHint => CanSimulate
        ? "Örnek bildirim görevli oturumunda görünür."
        : "Sunucu, görevliye bildirim veya bu ekrandan oturumu doğrudan kapatma işlemi sunmuyor.";

    [RelayCommand]
    internal Task RefreshAsync() => RunAsync(async () =>
    {
        Threshold = (await api.GetAbandonedThresholdAsync(SessionToken)).ToString();
        await LoadRowsAsync();
    });

    [RelayCommand]
    private Task SaveThresholdAsync() => RunAsync(async () =>
    {
        if (!int.TryParse(Threshold, out var hours) || hours is < 1 or > 1440)
        {
            Error = "Azami süre için 1–1440 arasında bir saat değeri girin.";
            return;
        }
        Threshold = (await api.SaveAbandonedThresholdAsync(hours, SessionToken)).ToString();
        await LoadRowsAsync();
        Message = "Azami süre güncellendi.";
    });

    [RelayCommand]
    private Task NotifyAsync() => RunAsync(async () =>
    {
        if (!CanSimulate || Selected is not { } row) return;
        await api.NotifyAbandonedAsync(row.Vehicle.Id, SessionToken);
        Message = "Örnek görevli bildirimi sıraya alındı.";
    });

    public Task CloseAsync(AbandonedRow row) => RunAsync(async () =>
    {
        if (!CanSimulate || Selected?.Vehicle.Id != row.Vehicle.Id) return;
        await api.CloseAbandonedAsync(row.Vehicle.Id, SessionToken);
        await LoadRowsAsync();
        Message = "Örnek park oturumu kapatıldı.";
    });

    private async Task LoadRowsAsync()
    {
        var id = Selected?.Vehicle.Id;
        Rows = (await api.GetAbandonedVehiclesAsync(ct: SessionToken)).OrderByDescending(vehicle => vehicle.OverdueHours)
            .Select(vehicle => new AbandonedRow(vehicle)).ToArray();
        Selected = Rows.FirstOrDefault(row => row.Vehicle.Id == id);
    }
}

public sealed record AbandonedRow(AbandonedVehicle Vehicle)
{
    public string Entry => Vehicle.EntryTime.ToOffset(TimeSpan.FromHours(3)).ToString("dd.MM.yyyy HH:mm");
    public string Overdue => $"{Vehicle.OverdueHours:0.#} sa";
    public string Due => $"{Math.Max(0, Vehicle.Fee - Vehicle.PaidAmount):N2} TL";
}

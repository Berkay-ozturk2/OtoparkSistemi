using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class QueueViewModel(IApiClient api, bool useMock, CancellationToken session) : OperatorTool(session)
{
    private bool _loaded;
    private bool _refreshPending;
    [ObservableProperty] private IReadOnlyList<PlateReadEvent> _items = [];
    [ObservableProperty] private PlateReadEvent? _selected;
    [ObservableProperty] private string _plate = "";
    [ObservableProperty] private string _reason = "";
    [ObservableProperty] private string? _newItemsNotice;

    public bool UseMock { get; } = useMock;
    public event EventHandler? NewItemsArrived;

    partial void OnSelectedChanged(PlateReadEvent? value)
    {
        Plate = value?.PlateRead ?? "";
        Reason = "";
    }

    internal async Task RefreshAsync()
    {
        _refreshPending = true;
        while (_refreshPending && !Busy && !SessionToken.IsCancellationRequested)
        {
            _refreshPending = false;
            await RunAsync(LoadAsync, clearFeedback: false);
        }
    }

    private async Task LoadAsync()
    {
        var records = (await api.GetReviewQueueAsync(ct: SessionToken)).OrderBy(item => item.CreatedAt).ThenBy(item => item.Id).ToArray();
        var added = _loaded ? records.Count(item => Items.All(previous => previous.Id != item.Id)) : 0;
        _loaded = true;
        var selected = Selected;
        var draft = Plate;
        var reason = Reason;
        if (Items.SequenceEqual(records)) return;
        Items = records;
        Selected = records.FirstOrDefault(item => item.Id == selected?.Id);
        if (Selected is not null)
        {
            Plate = draft;
            Reason = reason;
        }
        if (added > 0)
        {
            NewItemsNotice = $"{added} yeni okuma onay kuyruğuna eklendi.";
            NewItemsArrived?.Invoke(this, EventArgs.Empty);
        }
    }

    [RelayCommand] private Task ApproveAsync() => ResolveAsync(true);
    [RelayCommand] private Task RejectAsync() => ResolveAsync(false);

    [RelayCommand]
    private void Cancel()
    {
        if (Busy) return;
        Selected = null;
        Error = Message = null;
    }

    private async Task ResolveAsync(bool approve)
    {
        await RunAsync(async () =>
        {
            if (Selected is not { } item) return;
            var plate = approve ? NormalizePlate(Plate) : null;
            if (approve && plate is null) { Error = InvalidPlate; return; }
            if (UseMock && !approve && string.IsNullOrWhiteSpace(Reason)) { Error = "Reddetmek için bir gerekçe yazın."; return; }
            var result = await api.ResolveReviewAsync(item.Id, approve, plate, SessionToken,
                UseMock && !approve ? Reason.Trim() : null);
            Items = Items.Where(row => row.Id != item.Id).ToArray();
            Selected = null;
            Message = result.Message;
        });
        if (_refreshPending)
            await RefreshAsync();
    }
}

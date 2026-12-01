using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class PrivacyViewModel(IApiClient api, CancellationToken session) : OperatorTool(session)
{
    [ObservableProperty] private IReadOnlyList<PrivacyRow> _rows = [];
    [ObservableProperty] private PrivacyRow? _selected;
    [ObservableProperty] private PrivacyRequestStatus _status;
    [ObservableProperty] private string _note = "";

    public IReadOnlyList<PrivacyStatusOption> Statuses { get; } =
        [new(PrivacyRequestStatus.Open, "Açık"), new(PrivacyRequestStatus.Resolved, "Sonuçlandı"), new(PrivacyRequestStatus.Rejected, "Reddedildi")];

    [RelayCommand]
    internal Task RefreshAsync() => RunAsync(async () =>
    {
        var id = Selected?.Request.Id;
        Rows = (await api.GetPrivacyRequestsAsync(SessionToken)).Select(item => new PrivacyRow(item)).ToArray();
        Selected = Rows.FirstOrDefault(item => item.Request.Id == id);
    });

    partial void OnSelectedChanged(PrivacyRow? value)
    {
        Status = value?.Request.Status ?? PrivacyRequestStatus.Open;
        Note = value?.Request.Note ?? "";
    }

    public Task SaveAsync(Func<PrivacyRequest, bool> confirmAnonymization) => RunAsync(async () =>
    {
        if (Selected?.Request is not { } request) return;
        var status = Status;
        var note = Note.Trim();
        if (status != PrivacyRequestStatus.Open && note.Length == 0)
        {
            Error = "Talebi kapatmak için sonuç notu girin.";
            return;
        }
        if (request.Type == PrivacyRequestType.Delete && status == PrivacyRequestStatus.Resolved
            && !string.IsNullOrWhiteSpace(request.Plate) && !confirmAnonymization(request))
            return;
        SessionToken.ThrowIfCancellationRequested();
        var updated = new PrivacyRow(await api.UpdatePrivacyRequestAsync(request.Id, status, note, SessionToken));
        Rows = Rows.Select(row => row.Request.Id == request.Id ? updated : row).ToArray();
        Selected = updated;
        Message = "Talep güncellendi.";
    });
}

public sealed record PrivacyStatusOption(PrivacyRequestStatus Value, string Label);

public sealed record PrivacyRow(PrivacyRequest Request)
{
    public string Type => Request.Type switch
    {
        PrivacyRequestType.Delete => "Silme",
        PrivacyRequestType.Objection => "İtiraz",
        _ => "Bilgi"
    };
    public string Status => Request.Status switch
    {
        PrivacyRequestStatus.Resolved => "Sonuçlandı",
        PrivacyRequestStatus.Rejected => "Reddedildi",
        _ => "Açık"
    };
    public string At => Request.CreatedAt.ToOffset(TimeSpan.FromHours(3)).ToString("dd.MM.yyyy HH:mm");
}

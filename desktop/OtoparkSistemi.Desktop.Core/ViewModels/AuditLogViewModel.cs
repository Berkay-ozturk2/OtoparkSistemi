using System.Text;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class AuditLogViewModel(IApiClient api, CancellationToken session) : OperatorTool(session)
{
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);
    private IReadOnlyList<AuditLog> _logs = [];
    [ObservableProperty] private string _search = "";
    [ObservableProperty] private DateTime? _date;
    [ObservableProperty] private IReadOnlyList<AuditRow> _rows = [];

    [RelayCommand]
    internal Task RefreshAsync() => RunAsync(async () =>
    {
        _logs = await api.GetAuditLogsAsync(1000, SessionToken);
        Filter();
    });

    partial void OnSearchChanged(string value) => Filter();
    partial void OnDateChanged(DateTime? value) => Filter();

    public byte[] CreateCsv()
    {
        var csv = new StringBuilder();
        CsvText.AddRow(csv, "Tarih (Türkiye)", "Kullanıcı", "İşlem", "Ayrıntı");
        foreach (var row in Rows)
            CsvText.AddRow(csv, row.At, row.Actor, row.Action, row.Details);
        return CsvText.Encode(csv);
    }

    private void Filter()
    {
        var search = Search.Trim();
        Rows = _logs.Where(log => (Date is null || log.CreatedAt.ToOffset(TurkeyOffset).Date == Date.Value.Date)
            && (search.Length == 0 || new[] { log.UserEmail, log.Action, log.Details }
                .Any(part => part?.Contains(search, StringComparison.CurrentCultureIgnoreCase) == true)))
            .Select(log => new AuditRow(log.CreatedAt.ToOffset(TurkeyOffset).ToString("dd.MM.yyyy HH:mm:ss"),
                log.UserEmail ?? "", log.Action, log.Details ?? "")).ToArray();
    }
}

public sealed record AuditRow(string At, string Actor, string Action, string Details);

using System.Text.RegularExpressions;
using CommunityToolkit.Mvvm.ComponentModel;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public abstract partial class OperatorTool(CancellationToken session) : ObservableObject
{
    protected CancellationToken SessionToken => session;
    [ObservableProperty] private bool _busy;
    [ObservableProperty] private string? _error;
    [ObservableProperty] private string? _message;

    protected async Task RunAsync(Func<Task> operation, bool clearFeedback = true)
    {
        if (Busy || session.IsCancellationRequested)
            return;
        Busy = true;
        if (clearFeedback) Error = Message = null;
        try { await operation(); }
        catch (ApiException exception) { Error = exception.Message; }
        catch (OperationCanceledException) when (session.IsCancellationRequested) { }
        finally { Busy = false; }
    }

    protected static string? NormalizePlate(string value)
    {
        var plate = string.Concat(value.Where(c => !char.IsWhiteSpace(c))).ToUpperInvariant();
        return Regex.IsMatch(plate, @"^(0[1-9]|[1-7][0-9]|8[01])[A-Z]{1,3}[0-9]{2,5}$") ? plate : null;
    }

    protected const string InvalidPlate = "Geçerli bir Türkiye plakası girin. Örnek: 06 ABC 123.";
}

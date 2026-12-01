using System.Windows;
using System.Windows.Controls;
using Microsoft.Win32;
using OtoparkSistemi.Desktop.Core.ViewModels;
using OtoparkSistemi.Desktop.Services;

namespace OtoparkSistemi.Desktop.Views;

public partial class ReportsView : UserControl
{
    private bool _exporting;

    public ReportsView() => InitializeComponent();

    private async void ExportCsv(object sender, RoutedEventArgs e) => await ExportAsync(pdf: false);
    private async void ExportPdf(object sender, RoutedEventArgs e) => await ExportAsync(pdf: true);

    private async Task ExportAsync(bool pdf)
    {
        if (_exporting || DataContext is not ReportsViewModel { Report: { } snapshot }) return;
        var extension = pdf ? "pdf" : "csv";
        var dialog = new SaveFileDialog
        {
            FileName = $"otopark-raporu-{snapshot.From:yyyyMMdd}-{snapshot.Through:yyyyMMdd}",
            DefaultExt = "." + extension,
            Filter = pdf ? "PDF belgesi (*.pdf)|*.pdf" : "CSV tablosu (*.csv)|*.csv",
            AddExtension = true,
            OverwritePrompt = true
        };
        if (dialog.ShowDialog(Window.GetWindow(this)) != true) return;
        _exporting = true;
        ExportFeedback.Text = "Rapor hazırlanıyor…";
        try
        {
            var bytes = await Task.Run(() => pdf ? ReportPdf.Create(snapshot) : snapshot.CreateCsv());
            await ExportFile.WriteAsync(dialog.FileName, bytes);
            ExportFeedback.Text = $"{extension.ToUpperInvariant()} kaydedildi.";
        }
        catch (Exception)
        {
            ExportFeedback.Text = "Rapor kaydedilemedi. Dosya konumunu ve yazma iznini kontrol edin.";
        }
        finally
        {
            _exporting = false;
        }
    }
}

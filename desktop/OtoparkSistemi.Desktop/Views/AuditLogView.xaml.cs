using System.IO;
using System.Windows;
using System.Windows.Controls;
using Microsoft.Win32;
using OtoparkSistemi.Desktop.Core.ViewModels;
using OtoparkSistemi.Desktop.Services;

namespace OtoparkSistemi.Desktop.Views;

public partial class AuditLogView : UserControl
{
    private bool _exporting;

    public AuditLogView() => InitializeComponent();

    private async void ExportCsv(object sender, RoutedEventArgs e)
    {
        if (_exporting || DataContext is not AuditLogViewModel audit) return;
        var dialog = new SaveFileDialog
        {
            FileName = "otopark-denetim-kayitlari", DefaultExt = ".csv", Filter = "CSV tablosu (*.csv)|*.csv",
            AddExtension = true, OverwritePrompt = true
        };
        if (dialog.ShowDialog(Window.GetWindow(this)) != true) return;
        _exporting = true;
        try
        {
            await ExportFile.WriteAsync(dialog.FileName, audit.CreateCsv());
            ExportStatus.Text = "Filtrelenen kayıtlar CSV olarak kaydedildi.";
        }
        catch (Exception exception) when (exception is UnauthorizedAccessException or IOException)
        {
            ExportStatus.Text = "CSV kaydedilemedi. Dosya konumunu ve yazma iznini kontrol edin.";
        }
        finally { _exporting = false; }
    }
}

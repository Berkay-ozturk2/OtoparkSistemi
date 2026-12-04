using System.Windows;
using System.Windows.Controls;
using Microsoft.Win32;
using OtoparkSistemi.Desktop.Core.ViewModels;
using OtoparkSistemi.Desktop.Services;

namespace OtoparkSistemi.Desktop.Views;

public partial class DataPrivacyView : UserControl
{
    private bool _exporting;

    public DataPrivacyView() => InitializeComponent();

    private async void MigrateLegacy(object sender, RoutedEventArgs e)
    {
        if (DataContext is not DataPrivacyViewModel model) return;
        await model.MigrateLegacyAsync(pending => MessageBox.Show(Window.GetWindow(this),
            (pending > 0
                ? $"{pending} kayıttaki anahtarsız eski plaka özeti, her kayıt için farklı rastgele belirteçle değiştirilecek."
                : "Bekleyen eski özet görünmüyor; işlem yine de tüm tabloları tarar.")
            + " Denetim kayıtlarındaki açık plakalar da maskelenecek. Bu işlem geri alınamaz. Devam edilsin mi?",
            "Eski özetleri temizle", MessageBoxButton.YesNo, MessageBoxImage.Warning, MessageBoxResult.No) == MessageBoxResult.Yes);
    }

    private async void ExportCsv(object sender, RoutedEventArgs e)
    {
        if (_exporting || DataContext is not DataPrivacyViewModel model || model.BuildCsv() is not { } bytes) return;
        var dialog = new SaveFileDialog
        {
            FileName = model.CsvFileName,
            DefaultExt = ".csv",
            Filter = "CSV tablosu (*.csv)|*.csv",
            AddExtension = true,
            OverwritePrompt = true
        };
        if (dialog.ShowDialog(Window.GetWindow(this)) != true) return;
        _exporting = true;
        try
        {
            await ExportFile.WriteAsync(dialog.FileName, bytes);
            ExportFeedback.Text = "Açık veri CSV olarak kaydedildi.";
        }
        catch (Exception)
        {
            ExportFeedback.Text = "Dosya kaydedilemedi. Dosya konumunu ve yazma iznini kontrol edin.";
        }
        finally
        {
            _exporting = false;
        }
    }
}

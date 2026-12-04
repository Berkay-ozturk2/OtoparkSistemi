using System.Windows;
using System.Windows.Controls;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Views;

public partial class PrivacyView : UserControl
{
    public PrivacyView() => InitializeComponent();

    private async void SaveRequest(object sender, RoutedEventArgs e)
    {
        if (DataContext is not PrivacyViewModel model) return;
        await model.SaveAsync(request => MessageBox.Show(Window.GetWindow(this),
            $"{request.Plate} plakası tamamlanmış park oturumları, geçiş kayıtları, sonuçlanmış onay kayıtları ve kapanmış rezervasyonlardan " +
            "silinecek; her kayda farklı rastgele belirteç verilir ve kayıtlar birbirine bağlanamaz. Bu işlem geri alınamaz. Talep sonuçlandırılsın mı?",
            "Plaka anonimleştirme onayı", MessageBoxButton.YesNo, MessageBoxImage.Warning, MessageBoxResult.No) == MessageBoxResult.Yes);
    }
}

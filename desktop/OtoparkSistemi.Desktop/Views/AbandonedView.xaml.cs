using System.Windows;
using System.Windows.Controls;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Views;

public partial class AbandonedView : UserControl
{
    public AbandonedView() => InitializeComponent();

    private async void CloseSession(object sender, RoutedEventArgs e)
    {
        if (DataContext is not AbandonedViewModel { CanSimulate: true, Selected: { } row } model)
            return;
        if (MessageBox.Show(Window.GetWindow(this), $"{row.Vehicle.Plate} plakalı aracın örnek oturumu kapatılsın mı?",
                "Oturumu kapat", MessageBoxButton.YesNo, MessageBoxImage.Question, MessageBoxResult.No) == MessageBoxResult.Yes)
            await model.CloseAsync(row);
    }
}

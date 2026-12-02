using System.Windows;
using OtoparkSistemi.Desktop.Core.Navigation;

namespace OtoparkSistemi.Desktop;

public partial class MainWindow : Window
{
    public MainWindow(INavigationService navigation)
    {
        InitializeComponent();
        DataContext = navigation;
    }
}

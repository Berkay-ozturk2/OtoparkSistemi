using System.Windows;
using System.Windows.Controls;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Views;

public partial class LoginView : UserControl
{
    public LoginView() => InitializeComponent();

    private void FocusEmail(object sender, RoutedEventArgs e) => EmailInput.Focus();

    private void UseQuickLogin(object sender, RoutedEventArgs e)
    {
        if (DataContext is not LoginViewModel login || login.IsBusy ||
            sender is not Button { DataContext: QuickLoginAccount account })
            return;

        login.Email = account.Email;
        PasswordInput.Password = account.Password ?? "";
        PasswordInput.Focus();
    }

    private async void Submit(object sender, RoutedEventArgs e)
    {
        if (DataContext is not LoginViewModel login || login.IsBusy)
            return;

        var submission = login.SubmitAsync(PasswordInput.Password);
        PasswordInput.Clear();
        await submission;
        if (IsLoaded && login.ErrorMessage is not null)
        {
            if (string.IsNullOrWhiteSpace(login.Email))
                EmailInput.Focus();
            else
                PasswordInput.Focus();
        }
    }
}

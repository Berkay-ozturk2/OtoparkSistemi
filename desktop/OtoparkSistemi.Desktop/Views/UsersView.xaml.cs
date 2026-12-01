using System.Windows;
using System.Windows.Controls;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Views;

public partial class UsersView : UserControl
{
    public UsersView() => InitializeComponent();

    private async void OnSave(object sender, RoutedEventArgs e)
    {
        if (DataContext is not UsersViewModel users || Window.GetWindow(this) is not { } owner)
            return;

        var created = await users.SaveAsync(change => Confirm(owner, change));
        if (created is null || !owner.IsLoaded)
            return;

        var passwordWindow = new StaffCredentialWindow { Owner = owner, DataContext = created };
        passwordWindow.ShowDialog();
        passwordWindow.DataContext = null;
    }

    private static bool Confirm(Window owner, StaffChange change)
    {
        var heading = change.Existing is null ? "Bu personel hesabı oluşturulsun mu?" : "Değişiklikler kaydedilsin mi?";
        var role = change.Role == UserRole.Admin ? "Yönetici" : "Görevli";
        var active = change.IsActive ? "Aktif" : "Pasif";
        var phone = string.IsNullOrEmpty(change.Phone) ? "—" : change.Phone;
        var summary = $"{heading}\n\n{change.Name}\n{change.Email}\nTelefon · {phone}\nRol · {role}\nDurum · {active}";
        return MessageBox.Show(owner, summary, "Kullanıcı değişikliğini onayla", MessageBoxButton.YesNo,
            MessageBoxImage.Question, MessageBoxResult.No) == MessageBoxResult.Yes;
    }
}

using System.ComponentModel;
using CommunityToolkit.Mvvm.ComponentModel;

namespace OtoparkSistemi.Desktop.Core.Navigation;

public interface INavigationService : INotifyPropertyChanged
{
    ObservableObject? CurrentViewModel { get; }

    void NavigateTo(ObservableObject viewModel);
}

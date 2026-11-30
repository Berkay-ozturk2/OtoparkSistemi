using CommunityToolkit.Mvvm.ComponentModel;

namespace OtoparkSistemi.Desktop.Core.Navigation;

public sealed class NavigationService : ObservableObject, INavigationService
{
    private ObservableObject? _currentViewModel;

    public ObservableObject? CurrentViewModel
    {
        get => _currentViewModel;
        private set => SetProperty(ref _currentViewModel, value);
    }

    public void NavigateTo(ObservableObject viewModel)
    {
        ArgumentNullException.ThrowIfNull(viewModel);
        CurrentViewModel = viewModel;
    }
}

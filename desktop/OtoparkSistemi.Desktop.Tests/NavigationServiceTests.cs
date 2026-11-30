using OtoparkSistemi.Desktop.Core.Navigation;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class NavigationServiceTests
{
    [Fact]
    public void NavigateToReplacesCurrentViewModelAndNotifiesBindings()
    {
        INavigationService navigation = new NavigationService();
        navigation.NavigateTo(new StartupViewModel());
        var next = new StartupViewModel();

        Assert.PropertyChanged(navigation, nameof(INavigationService.CurrentViewModel),
            () => navigation.NavigateTo(next));
        Assert.Same(next, navigation.CurrentViewModel);
    }
}

using CommunityToolkit.Mvvm.ComponentModel;
using OtoparkSistemi.Desktop.Core.Navigation;

namespace OtoparkSistemi.Desktop.Tests;

public class NavigationServiceTests
{
    [Fact]
    public void NavigateToReplacesCurrentViewModelAndNotifiesBindings()
    {
        INavigationService navigation = new NavigationService();
        navigation.NavigateTo(new TestViewModel());
        var next = new TestViewModel();

        Assert.PropertyChanged(navigation, nameof(INavigationService.CurrentViewModel),
            () => navigation.NavigateTo(next));
        Assert.Same(next, navigation.CurrentViewModel);
    }

    private sealed class TestViewModel : ObservableObject
    {
    }
}

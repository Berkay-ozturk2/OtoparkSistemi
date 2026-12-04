using System.Windows;
using System.Windows.Controls;

namespace OtoparkSistemi.Desktop.Views;

public partial class LiveOperationsView : UserControl
{
    private bool _stacked;

    public LiveOperationsView() => InitializeComponent();

    private void ArrangePanels(object sender, SizeChangedEventArgs args)
    {
        var stacked = args.NewSize.Width < 760;
        if (stacked == _stacked) return;

        _stacked = stacked;
        PanelGap.Width = new GridLength(stacked ? 0 : 12);
        QueueColumn.Width = stacked ? new GridLength(0) : new GridLength(1, GridUnitType.Star);
        Grid.SetColumn(QueuePanel, stacked ? 0 : 2);
        Grid.SetRow(QueuePanel, stacked ? 1 : 0);
        Grid.SetRowSpan(QueuePanel, stacked ? 1 : 2);
        QueuePanel.Margin = stacked ? new Thickness(0, 0, 0, 12) : new Thickness(0);
        Grid.SetRow(MapPanel, stacked ? 2 : 1);
    }
}

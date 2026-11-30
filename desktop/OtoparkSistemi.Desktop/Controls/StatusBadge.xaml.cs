using System.Windows;
using System.Windows.Controls;

namespace OtoparkSistemi.Desktop.Controls;

public enum BadgeStatus
{
    Free,
    Occupied,
    Disabled,
    PendingReview
}

public partial class StatusBadge : UserControl
{
    public static readonly DependencyProperty StatusProperty =
        DependencyProperty.Register(nameof(Status), typeof(BadgeStatus), typeof(StatusBadge),
            new PropertyMetadata(BadgeStatus.Free));

    public StatusBadge()
    {
        InitializeComponent();
    }

    public BadgeStatus Status
    {
        get => (BadgeStatus)GetValue(StatusProperty);
        set => SetValue(StatusProperty, value);
    }
}

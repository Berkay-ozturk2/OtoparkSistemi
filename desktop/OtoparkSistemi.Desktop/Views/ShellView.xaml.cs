using System.Media;
using System.Windows;
using System.Windows.Controls;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Views;

public partial class ShellView : UserControl
{
    private QueueViewModel? _queue;

    public ShellView() => InitializeComponent();

    private void ConnectQueueSound(object sender, RoutedEventArgs e)
    {
        if (_queue is not null || DataContext is not ShellViewModel shell) return;
        _queue = shell.Queue;
        _queue.NewItemsArrived += PlayQueueSound;
    }

    private void DisconnectQueueSound(object sender, RoutedEventArgs e)
    {
        if (_queue is null) return;
        _queue.NewItemsArrived -= PlayQueueSound;
        _queue = null;
    }

    private static void PlayQueueSound(object? sender, EventArgs e) => SystemSounds.Exclamation.Play();
}

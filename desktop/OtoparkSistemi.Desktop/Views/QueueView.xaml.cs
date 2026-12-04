using System.Globalization;
using System.IO;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Input;
using System.Windows.Media.Imaging;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Views;

public partial class QueueView : UserControl
{
    public static readonly DependencyProperty CompactProperty = DependencyProperty.Register(
        nameof(Compact), typeof(bool), typeof(QueueView), new PropertyMetadata(false));

    public QueueView() => InitializeComponent();

    public bool Compact
    {
        get => (bool)GetValue(CompactProperty);
        set => SetValue(CompactProperty, value);
    }

    private void OnKeyDown(object sender, KeyEventArgs e)
    {
        if (DataContext is not QueueViewModel queue) return;
        if (e.Key == Key.Escape)
            queue.CancelCommand.Execute(null);
        else if (Compact && e.Key == Key.Enter && Keyboard.FocusedElement == PlateInput && !queue.Busy
                 && queue.Selected is not null && queue.ApproveCommand.CanExecute(null))
            queue.ApproveCommand.Execute(null);
        else
            return;
        e.Handled = true;
    }
}

public sealed class PlateImageConverter : IValueConverter
{
    public object? Convert(object value, Type targetType, object parameter, CultureInfo culture)
    {
        if (value is not string { Length: > 0 and <= 2_000_000 } encoded)
            return null;
        try
        {
            using var stream = new MemoryStream(System.Convert.FromBase64String(encoded), writable: false);
            var image = new BitmapImage();
            image.BeginInit();
            image.CacheOption = BitmapCacheOption.OnLoad;
            image.DecodePixelWidth = 480;
            image.StreamSource = stream;
            image.EndInit();
            image.Freeze();
            return image;
        }
        catch (Exception exception) when (exception is FormatException or NotSupportedException or ArgumentException)
        {
            return null;
        }
    }

    public object ConvertBack(object value, Type targetType, object parameter, CultureInfo culture) => Binding.DoNothing;
}

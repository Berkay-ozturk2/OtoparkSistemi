using System.ComponentModel;
using System.IO;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media.Imaging;
using OtoparkSistemi.Desktop.Core.Camera;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Views;

public partial class CameraView : UserControl
{
    private CameraViewModel? _camera;
    private CancellationTokenSource? _preview;

    public CameraView() => InitializeComponent();

    private void LoadPreview(object sender, RoutedEventArgs e)
    {
        if (DataContext is not CameraViewModel camera || ReferenceEquals(_camera, camera))
            return;
        _camera = camera;
        camera.PropertyChanged += SelectionChanged;
        RefreshPreview();
    }

    private void UnloadPreview(object sender, RoutedEventArgs e)
    {
        if (_camera is not null)
            _camera.PropertyChanged -= SelectionChanged;
        _camera = null;
        _preview?.Cancel();
        PreviewImage.Source = null;
    }

    private void SelectionChanged(object? sender, PropertyChangedEventArgs e)
    {
        if (e.PropertyName == nameof(CameraViewModel.SelectedCamera))
            RefreshPreview();
    }

    private async void RefreshPreview()
    {
        _preview?.Cancel();
        if (_camera?.Stream is not { } stream)
        {
            ShowPreview(null, "Örnek mod · Kamera görüntüsü yerine yer tutucu");
            return;
        }
        if (_camera.SelectedCamera is not { } selected)
        {
            ShowPreview(null, "Önizleme için bir kamera seçin.");
            return;
        }

        ShowPreview(null, "Kamera görüntüsü bekleniyor…");
        using var cancellation = new CancellationTokenSource();
        _preview = cancellation;
        try
        {
            await Task.Run(() => ReadFramesAsync(stream, selected.Id, cancellation.Token), cancellation.Token);
        }
        catch (OperationCanceledException) when (cancellation.IsCancellationRequested || Dispatcher.HasShutdownStarted)
        {
        }
        finally
        {
            if (ReferenceEquals(_preview, cancellation))
                _preview = null;
        }
    }

    private async Task ReadFramesAsync(MjpegStreamService stream, string cameraId, CancellationToken ct)
    {
        await foreach (var frame in stream.WatchAsync(cameraId, ct).ConfigureAwait(false))
        {
            var image = frame is null ? null : DecodeFrame(frame);
            var message = frame is null ? "Kamera görüntüsü bekleniyor…" : "Kamera karesi okunamadı.";
            await Dispatcher.InvokeAsync(() =>
            {
                if (!ct.IsCancellationRequested)
                    ShowPreview(image, message);
            }, System.Windows.Threading.DispatcherPriority.Background, ct);
        }
    }

    private void ShowPreview(BitmapSource? image, string message)
    {
        PreviewImage.Source = image;
        PreviewImage.Visibility = image is null ? Visibility.Collapsed : Visibility.Visible;
        PreviewPlaceholder.Visibility = image is null ? Visibility.Visible : Visibility.Collapsed;
        PreviewMessage.Text = message;
    }

    private static BitmapSource? DecodeFrame(byte[] data)
    {
        try
        {
            using var bytes = new MemoryStream(data, writable: false);
            var image = new BitmapImage();
            image.BeginInit();
            image.CacheOption = BitmapCacheOption.OnLoad;
            image.DecodePixelWidth = 1280;
            image.StreamSource = bytes;
            image.EndInit();
            image.Freeze();
            return image;
        }
        catch (Exception exception) when (exception is FileFormatException or NotSupportedException or ArgumentException)
        {
            return null;
        }
    }
}

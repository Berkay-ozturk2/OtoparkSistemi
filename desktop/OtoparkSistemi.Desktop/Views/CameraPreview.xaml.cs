using System.IO;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media.Imaging;
using OtoparkSistemi.Desktop.Core.Camera;

namespace OtoparkSistemi.Desktop.Views;

public partial class CameraPreview : UserControl
{
    public static readonly DependencyProperty StreamProperty = DependencyProperty.Register(
        nameof(Stream), typeof(MjpegStreamService), typeof(CameraPreview), new PropertyMetadata(null, OnSourceChanged));

    public static readonly DependencyProperty CameraIdProperty = DependencyProperty.Register(
        nameof(CameraId), typeof(string), typeof(CameraPreview), new PropertyMetadata(null, OnSourceChanged));

    public static readonly DependencyProperty NoCameraMessageProperty = DependencyProperty.Register(
        nameof(NoCameraMessage), typeof(string), typeof(CameraPreview),
        new PropertyMetadata("Önizleme için bir kamera seçin.", OnSourceChanged));

    private CancellationTokenSource? _preview;
    private Task _previousPreview = Task.CompletedTask;

    public CameraPreview() => InitializeComponent();

    public MjpegStreamService? Stream
    {
        get => (MjpegStreamService?)GetValue(StreamProperty);
        set => SetValue(StreamProperty, value);
    }

    public string? CameraId
    {
        get => (string?)GetValue(CameraIdProperty);
        set => SetValue(CameraIdProperty, value);
    }

    public string NoCameraMessage
    {
        get => (string)GetValue(NoCameraMessageProperty);
        set => SetValue(NoCameraMessageProperty, value);
    }

    private static void OnSourceChanged(DependencyObject sender, DependencyPropertyChangedEventArgs args)
    {
        var preview = (CameraPreview)sender;
        if (preview.IsLoaded) preview.Refresh();
    }

    private void OnLoaded(object sender, RoutedEventArgs args) => Refresh();

    private void OnUnloaded(object sender, RoutedEventArgs args)
    {
        _preview?.Cancel();
        PreviewImage.Source = null;
    }

    private void Refresh()
    {
        _preview?.Cancel();
        if (Stream is not { } stream)
        {
            ShowPreview(null, "Örnek mod · Kamera görüntüsü yerine yer tutucu");
            return;
        }
        if (CameraId is not { Length: > 0 } cameraId)
        {
            ShowPreview(null, NoCameraMessage);
            return;
        }

        ShowPreview(null, "Kamera görüntüsü bekleniyor…");
        var cancellation = new CancellationTokenSource();
        _preview = cancellation;
        _previousPreview = ReadPreviewAsync(_previousPreview, stream, cameraId, cancellation);
    }

    private async Task ReadPreviewAsync(Task previous, MjpegStreamService stream, string cameraId,
        CancellationTokenSource cancellation)
    {
        using (cancellation)
        {
            var ct = cancellation.Token;
            try
            {
                await previous;
                await Task.Run(async () =>
                {
                    await foreach (var frame in stream.WatchAsync(cameraId, ct).ConfigureAwait(false))
                    {
                        var image = frame is null ? null : DecodeFrame(frame);
                        var message = frame is null ? "Kamera görüntüsü bekleniyor…" : "Kamera karesi okunamadı.";
                        await Dispatcher.InvokeAsync(() =>
                        {
                            if (!ct.IsCancellationRequested) ShowPreview(image, message);
                        }, System.Windows.Threading.DispatcherPriority.Background, ct);
                    }
                }, ct);
            }
            catch (OperationCanceledException) when (ct.IsCancellationRequested || Dispatcher.HasShutdownStarted) { }
            finally
            {
                if (ReferenceEquals(_preview, cancellation)) _preview = null;
            }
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

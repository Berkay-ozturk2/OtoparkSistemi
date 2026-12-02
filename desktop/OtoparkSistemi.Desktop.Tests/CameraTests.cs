using System.Net;
using System.Net.Http.Headers;
using System.Text;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.Camera;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class CameraTests
{
    [Fact]
    public async Task LiveCameraKeepsTenReadingsAndShowsTheSelectedCamera()
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var workspace = new ShellViewModel(user, true, api, new MockRealtimeService(api, TimeSpan.FromMilliseconds(5)), _ => { });
        var camera = workspace.Camera;
        var enoughReadings = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        camera.PropertyChanged += (_, args) =>
        {
            if (args.PropertyName == nameof(CameraViewModel.RecentReadings) && camera.RecentReadings.FirstOrDefault()?.Id > 12)
                enoughReadings.TrySetResult();
        };
        workspace.StartRealtime();
        try
        {
            await enoughReadings.Task.WaitAsync(TimeSpan.FromSeconds(5));
            Assert.Equal(3, camera.Cameras.Count);
            Assert.Equal(10, camera.RecentReadings.Count);
            var readings = camera.RecentReadings;
            Assert.Equal(readings.OrderByDescending(reading => reading.Timestamp).ThenByDescending(reading => reading.Id), readings);
            camera.SelectedCamera = Assert.Single(camera.Cameras, choice => choice.Id == "cikis-1");
            Assert.Equal("Çıkış", camera.LastReading?.Direction);
            camera.SelectedCamera = Assert.Single(camera.Cameras, choice => choice.Id == "doluluk-1");
            Assert.Null(camera.LastReading);
        }
        finally
        {
            await workspace.SignOutCommand.ExecuteAsync(null);
        }
    }

    [Fact]
    public void RejectedExitWithAFeeDisplaysPaymentPending()
    {
        var reading = new GateEvent(1, "cikis-1", GateType.Exit, "06ABC123", .92, GateDecision.Denied, "Ödeme gerekli: 30 TL",
            false, new DateTimeOffset(2026, 11, 30, 10, 15, 0, TimeSpan.Zero), "GAZI", false, null);
        var card = Assert.IsType<CameraReading>(CameraReading.From(reading));
        Assert.Equal("06 ABC 123", card.Plate);
        Assert.Equal("13:15:00", card.LocalTime);
        Assert.Equal(92, card.Confidence);
        Assert.Equal("Ödeme bekliyor", card.Result);
        Assert.Null(CameraReading.From(reading with { IsManual = true }));
    }

    [Fact]
    public async Task MultipartReaderUsesCameraEndpointAndRetriesAfterEndOfStream()
    {
        using var transport = new StreamHandler();
        using var http = new HttpClient(transport) { BaseAddress = new Uri("http://localhost:8000/") };
        using var cancellation = new CancellationTokenSource(TimeSpan.FromSeconds(6));
        await using var stream = new MjpegStreamService(http).WatchAsync("kamera 1", cancellation.Token).GetAsyncEnumerator();

        Assert.True(await stream.MoveNextAsync());
        Assert.Null(stream.Current);
        Assert.True(await stream.MoveNextAsync());
        Assert.Equal(new byte[] { 0xFF, 0xD8, 0x0D, 0x0A, 0xFF, 0xD9 }, stream.Current);
        Assert.True(await stream.MoveNextAsync());
        Assert.Null(stream.Current);
        Assert.True(await stream.MoveNextAsync());
        Assert.NotNull(stream.Current);
        Assert.Equal(2, transport.Requests);
        cancellation.Cancel();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => stream.MoveNextAsync().AsTask());
    }

    private sealed class StreamHandler : HttpMessageHandler
    {
        public int Requests { get; private set; }

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Assert.Equal("/agents/kamera%201/stream", request.RequestUri!.AbsolutePath);
            Assert.True(request.Headers.CacheControl?.NoStore);
            Requests++;
            var content = Encoding.ASCII.GetBytes("--frame\r\nContent-Type: image/jpeg\r\nContent-Length: 6\r\n\r\n")
                .Concat(new byte[] { 0xFF, 0xD8, 0x0D, 0x0A, 0xFF, 0xD9 })
                .Concat("\r\n--frame--\r\n"u8.ToArray()).ToArray();
            var response = new HttpResponseMessage(HttpStatusCode.OK) { Content = new StreamContent(new MemoryStream(content)) };
            response.Content.Headers.ContentType = MediaTypeHeaderValue.Parse("multipart/x-mixed-replace; boundary=\"frame\"");
            return Task.FromResult(response);
        }
    }
}

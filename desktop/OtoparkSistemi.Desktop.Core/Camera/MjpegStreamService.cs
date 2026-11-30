using System.Runtime.CompilerServices;
using Microsoft.AspNetCore.WebUtilities;

namespace OtoparkSistemi.Desktop.Core.Camera;

public sealed class MjpegStreamService(HttpClient http)
{
    private static readonly TimeSpan ReadTimeout = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan RetryDelay = TimeSpan.FromSeconds(2);
    private const int MaxFrameBytes = 8 * 1024 * 1024;

    // null yeni bir bağlantı denemesini bildirir ve önceki kareyi ekrandan kaldırır.
    public async IAsyncEnumerable<byte[]?> WatchAsync(string cameraId, [EnumeratorCancellation] CancellationToken ct = default)
    {
        ct.ThrowIfCancellationRequested();
        yield return null;
        while (!ct.IsCancellationRequested)
        {
            using var readDeadline = CancellationTokenSource.CreateLinkedTokenSource(ct);
            await using var frames = ReadAsync(cameraId, readDeadline.Token).GetAsyncEnumerator();
            while (true)
            {
                ct.ThrowIfCancellationRequested();
                readDeadline.CancelAfter(ReadTimeout);
                bool available;
                try
                {
                    available = await frames.MoveNextAsync().ConfigureAwait(false);
                }
                catch (Exception exception) when (!ct.IsCancellationRequested &&
                    exception is HttpRequestException or IOException or InvalidDataException or OperationCanceledException)
                {
                    break;
                }
                finally
                {
                    readDeadline.CancelAfter(Timeout.InfiniteTimeSpan);
                }

                if (!available)
                    break;
                yield return frames.Current;
            }

            // Bekleme sırasında kopmuş akışa ait görüntü gösterilmez.
            ct.ThrowIfCancellationRequested();
            yield return null;
            await Task.Delay(RetryDelay, ct).ConfigureAwait(false);
        }
    }

    private async IAsyncEnumerable<byte[]> ReadAsync(string cameraId, [EnumeratorCancellation] CancellationToken ct)
    {
        using var request = new HttpRequestMessage(HttpMethod.Get, $"agents/{Uri.EscapeDataString(cameraId)}/stream");
        request.Headers.CacheControl = new() { NoCache = true, NoStore = true };
        using var response = await http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ct).ConfigureAwait(false);
        response.EnsureSuccessStatusCode();
        var type = response.Content.Headers.ContentType;
        var boundary = type?.Parameters.FirstOrDefault(parameter =>
            parameter.Name.Equals("boundary", StringComparison.OrdinalIgnoreCase))?.Value?.Trim('"');
        if (!string.Equals(type?.MediaType, "multipart/x-mixed-replace", StringComparison.OrdinalIgnoreCase)
            || string.IsNullOrWhiteSpace(boundary) || boundary.Length > 70)
            throw new InvalidDataException("Görüntü servisi geçerli bir MJPEG akışı göndermedi.");

        await using var stream = await response.Content.ReadAsStreamAsync(ct).ConfigureAwait(false);
        var reader = new MultipartReader(boundary, stream) { BodyLengthLimit = MaxFrameBytes };
        while (await reader.ReadNextSectionAsync(ct).ConfigureAwait(false) is { } part)
        {
            if (!string.Equals(part.ContentType, "image/jpeg", StringComparison.OrdinalIgnoreCase))
                continue;
            using var buffer = new MemoryStream();
            await part.Body.CopyToAsync(buffer, ct).ConfigureAwait(false);
            if (buffer.Length > 0)
                yield return buffer.ToArray();
        }
    }
}

using System.Runtime.CompilerServices;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed class MockRealtimeService : IRealtimeService
{
    private readonly MockApiClient _api;
    private readonly TimeSpan _interval;
    private int _subscribed;

    public MockRealtimeService(MockApiClient api, TimeSpan? interval = null)
    {
        _api = api;
        _interval = interval ?? TimeSpan.FromSeconds(5);
    }

    public async IAsyncEnumerable<ParkingUpdate> WatchAsync([EnumeratorCancellation] CancellationToken ct = default)
    {
        if (Interlocked.Exchange(ref _subscribed, 1) != 0)
            throw new InvalidOperationException("Örnek canlı akış zaten çalışıyor.");
        try
        {
            ct.ThrowIfCancellationRequested();
            using var timer = new PeriodicTimer(_interval);
            yield return new RealtimeConnectionChanged(RealtimeState.Connected);
            while (await timer.WaitForNextTickAsync(ct).ConfigureAwait(false))
            {
                foreach (var update in _api.AdvanceSimulation(ct))
                {
                    ct.ThrowIfCancellationRequested();
                    yield return update;
                }
            }
        }
        finally
        {
            Volatile.Write(ref _subscribed, 0);
        }
    }
}

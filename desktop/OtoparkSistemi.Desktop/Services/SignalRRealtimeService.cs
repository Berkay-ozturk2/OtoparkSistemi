using System.Net;
using System.Net.Http;
using System.Runtime.CompilerServices;
using System.Threading.Channels;
using Microsoft.AspNetCore.SignalR.Client;
using Microsoft.Extensions.DependencyInjection;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Services;

internal sealed class SignalRRealtimeService(Uri hubAddress, IAccessTokenStore tokens) : IRealtimeService
{
    public async IAsyncEnumerable<ParkingUpdate> WatchAsync([EnumeratorCancellation] CancellationToken ct = default)
    {
        var channel = Channel.CreateBounded<ParkingUpdate>(256);
        void Publish(ParkingUpdate update)
        {
            if (!channel.Writer.TryWrite(update))
                channel.Writer.TryComplete(new ApiException(HttpStatusCode.ServiceUnavailable,
                    "Canlı akış birikti. Bağlantıyı yeniden başlatın."));
        }

        await using var connection = new HubConnectionBuilder()
            .WithUrl(hubAddress, options => options.AccessTokenProvider = () => Task.FromResult(tokens.Read()))
            .AddJsonProtocol(options => ApiClient.ConfigureJson(options.PayloadSerializerOptions))
            .WithAutomaticReconnect()
            .Build();

        connection.On<ParkingSpot[]>("SlotsUpdated", slots => Publish(new SlotsChanged(slots)));
        connection.On<ParkingSummary>("SummaryUpdated", summary => Publish(new SummaryChanged(summary)));
        connection.On<GateBroadcast>("GateEvent", gate => Publish(gate.ToUpdate(DateTimeOffset.UtcNow)));
        connection.On<ReviewQueueChanged>("ReviewQueueChanged", Publish);
        connection.On<System.Text.Json.JsonElement>("ViolationDetected", _ => Publish(new ViolationChanged()));
        connection.On<System.Text.Json.JsonElement>("ViolationResolved", _ => Publish(new ViolationChanged()));
        connection.On<CameraAgent[]>("AgentsUpdated", agents => Publish(new AgentsChanged(agents)));
        connection.Reconnecting += _ =>
        {
            Publish(new RealtimeConnectionChanged(RealtimeState.Reconnecting));
            return Task.CompletedTask;
        };
        connection.Reconnected += _ =>
        {
            Publish(new RealtimeConnectionChanged(RealtimeState.Connected));
            return Task.CompletedTask;
        };
        connection.Closed += exception =>
        {
            channel.Writer.TryComplete(new ApiException(HttpStatusCode.ServiceUnavailable,
                "Otopark canlı bağlantısı kapandı.", exception));
            return Task.CompletedTask;
        };

        try
        {
            await connection.StartAsync(ct).ConfigureAwait(false);
            Publish(new RealtimeConnectionChanged(RealtimeState.Connected));
        }
        catch (Exception exception) when (exception is HttpRequestException or System.IO.IOException
            or System.Net.WebSockets.WebSocketException or InvalidOperationException or TimeoutException)
        {
            throw new ApiException(HttpStatusCode.ServiceUnavailable, "Otopark canlı akışına bağlanılamadı.", exception);
        }

        await foreach (var update in channel.Reader.ReadAllAsync(ct).ConfigureAwait(false))
        {
            ct.ThrowIfCancellationRequested();
            yield return update;
        }
    }

    private sealed record GateBroadcast(
        int Id, string CameraId, GateType Gate, string Plate, double Confidence, GateDecision Decision,
        string Message, bool IsManual, DateTimeOffset CreatedAt, int? SessionId, string? SuggestedZone,
        decimal Fee, string BarrierState, string? LotCode, bool IsDisabledPermit, string? SuggestedSlot, SlotType? SlotType,
        DateTimeOffset? CapturedAt = null)
    {
        public GateChanged ToUpdate(DateTimeOffset receivedAt) => new(
            new GateEvent(Id, CameraId, Gate, Plate, Confidence, Decision, Message, IsManual, CreatedAt, LotCode,
                IsDisabledPermit, SuggestedZone),
            new GateResult(Id, Decision, Message, SessionId, SuggestedZone, Fee, SuggestedSlot, IsDisabledPermit, LotCode, SlotType),
            new BarrierCommand(Id, Gate, LotCode, BarrierState == "AÇIK"), receivedAt, CapturedAt);
    }
}

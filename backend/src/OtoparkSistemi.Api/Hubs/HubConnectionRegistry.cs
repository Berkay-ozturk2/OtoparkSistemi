using System.Collections.Concurrent;
using Microsoft.AspNetCore.SignalR;

namespace OtoparkSistemi.Api.Hubs;

/// <summary>
/// Görevli/yönetici canlı bağlantıları. Kimlik yalnızca bağlanırken denetlendiği için hesap pasifleştirildiğinde,
/// silindiğinde veya rolü değiştiğinde açık bağlantı buradan kesilir.
/// </summary>
public sealed class HubConnectionRegistry
{
    private readonly ConcurrentDictionary<string, (string UserId, HubCallerContext Context)> _connections = new();

    public void Add(string userId, HubCallerContext context) => _connections[context.ConnectionId] = (userId, context);

    public void Remove(string connectionId) => _connections.TryRemove(connectionId, out _);

    public void Disconnect(int userId)
    {
        var id = userId.ToString(System.Globalization.CultureInfo.InvariantCulture);
        foreach (var connection in _connections.Values)
            if (connection.UserId == id) connection.Context.Abort();
    }
}

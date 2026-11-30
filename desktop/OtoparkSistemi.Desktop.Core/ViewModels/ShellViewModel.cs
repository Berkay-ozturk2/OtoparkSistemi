using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.Camera;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class ShellViewModel : ObservableObject
{
    private static readonly StaffPage CameraPage = new("Canlı Kamera", "\uE714");
    private static readonly StaffPage[] OperatorPages =
    [
        CameraPage, new("Onay Kuyruğu", "\uE9D5"), new("Canlı Kroki", "\uE707"),
        new("Manuel İşlem", "\uE70F"), new("Son İşlemler", "\uE81C")
    ];

    private static readonly StaffPage[] AdminPages =
    [
        new("Tarifeler", "\uE8C7"), new("Kullanıcılar", "\uE716"), new("Raporlar", "\uE9D9"),
        new("Terk Edilmiş Araçlar", "\uE7BA"), new("Otopark Yapısı", "\uE80F"),
        new("Denetim Logu", "\uE9F9"), new("KVKK Talepleri", "\uE72E")
    ];

    private readonly IApiClient _api;
    private readonly IRealtimeService _realtime;
    private readonly Action<string?> _showLogin;
    private readonly CancellationTokenSource _session;
    private Task? _watchTask;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(ActiveCameraPage))]
    private StaffPage? _selectedPage;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(ConnectionLabel))]
    private RealtimeState _connectionState = RealtimeState.Connecting;

    public ShellViewModel(User user, bool useMock, IApiClient api, IRealtimeService realtime,
        Action<string?> showLogin, CancellationToken appStopping = default, MjpegStreamService? cameraStream = null)
    {
        if (user.Role is not (UserRole.Operator or UserRole.Admin))
            throw new ArgumentException(User.StaffOnlyMessage, nameof(user));

        User = user;
        UseMock = useMock;
        _api = api;
        _realtime = realtime;
        _showLogin = showLogin;
        _session = CancellationTokenSource.CreateLinkedTokenSource(appStopping);
        Camera = new CameraViewModel(api, cameraStream, useMock, _session.Token);
        Pages = user.Role == UserRole.Admin
            ? Array.AsReadOnly<StaffPage>([new("Gösterge Paneli", "\uE80F"), ..OperatorPages, ..AdminPages])
            : Array.AsReadOnly(OperatorPages);
        SelectedPage = Pages[0];
    }

    public User User { get; }
    public bool UseMock { get; }
    public string RoleLabel => User.Role == UserRole.Admin ? "Yönetici" : "Görevli";
    public IReadOnlyList<StaffPage> Pages { get; }
    public CameraViewModel Camera { get; }
    public CameraViewModel? ActiveCameraPage => SelectedPage == CameraPage ? Camera : null;

    public string ConnectionLabel => ConnectionState switch
    {
        RealtimeState.Connected => UseMock ? "Örnek akış bağlı" : "Canlı bağlantı açık",
        RealtimeState.Reconnecting => "Yeniden bağlanıyor",
        RealtimeState.Disconnected => "Bağlantı kesildi",
        _ => "Bağlanıyor"
    };

    public void StartRealtime() => _watchTask ??= Task.WhenAll(
        WatchRealtimeAsync(_session.Token), Camera.LoadAsync(_session.Token));

    private async Task WatchRealtimeAsync(CancellationToken ct)
    {
        try
        {
            await foreach (var update in _realtime.WatchAsync(ct))
            {
                if (update is RealtimeConnectionChanged connection)
                    ConnectionState = connection.State;
                Camera.Receive(update);
            }
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
        }
        catch (ApiException)
        {
            // Canlı akış kesildiğinde oturum ve menü kullanılabilir.
        }
        finally
        {
            ConnectionState = RealtimeState.Disconnected;
        }
    }

    [RelayCommand]
    private async Task SignOutAsync()
    {
        _session.Cancel();
        try
        {
            if (_watchTask is not null)
                await _watchTask;
            _api.Logout();
            _showLogin(null);
        }
        catch (ApiException exception)
        {
            _showLogin(exception.Message);
        }
        finally
        {
            _session.Dispose();
        }
    }
}

public sealed record StaffPage(string Label, string Icon);

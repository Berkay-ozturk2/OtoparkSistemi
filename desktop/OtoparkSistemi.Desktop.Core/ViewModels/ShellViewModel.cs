using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.Camera;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class ShellViewModel : ObservableObject
{
    private static readonly StaffPage DashboardPage = new("Gösterge Paneli", "\uE80F");
    private static readonly StaffPage ReportsPage = new("Raporlar", "\uE9D9");
    private static readonly StaffPage TariffsPage = new("Tarifeler", "\uE8C7");
    private static readonly StaffPage UsersPage = new("Kullanıcılar", "\uE716");
    private static readonly StaffPage CameraPage = new("Canlı Kamera", "\uE714");
    private static readonly StaffPage QueuePage = new("Onay Kuyruğu", "\uE9D5");
    private static readonly StaffPage ManualPage = new("Manuel İşlem", "\uE70F");
    private static readonly StaffPage MapPage = new("Canlı Kroki", "\uE707");
    private static readonly StaffPage RecentPage = new("Son İşlemler", "\uE81C");
    private static readonly StaffPage[] OperatorPages =
    [
        CameraPage, QueuePage, MapPage, ManualPage, RecentPage
    ];

    private static readonly StaffPage[] AdminPages =
    [
        TariffsPage, UsersPage, ReportsPage,
        new("Terk Edilmiş Araçlar", "\uE7BA"), new("Otopark Yapısı", "\uE80F"),
        new("Denetim Logu", "\uE9F9"), new("KVKK Talepleri", "\uE72E")
    ];

    private readonly IApiClient _api;
    private readonly IRealtimeService _realtime;
    private readonly Action<string?> _showLogin;
    private readonly CancellationTokenSource _session;
    private Task? _watchTask;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(ActiveTool))]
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
        Queue = new QueueViewModel(api, useMock, _session.Token);
        Manual = new ManualViewModel(api, useMock, _session.Token);
        Map = new MapViewModel(api, user.Role, useMock, _session.Token);
        Recent = new RecentViewModel(api, useMock, _session.Token);
        if (user.Role == UserRole.Admin)
        {
            Dashboard = new DashboardViewModel(api, _session.Token, target =>
                SelectedPage = target == DashboardDestination.Queue ? QueuePage : MapPage);
            Tariffs = new TariffViewModel(api, useMock, _session.Token);
            Users = new UsersViewModel(api, user.Id, _session.Token);
            Reports = new ReportsViewModel(api, useMock, _session.Token);
        }
        Pages = user.Role == UserRole.Admin
            ? Array.AsReadOnly<StaffPage>([DashboardPage, ..OperatorPages, ..AdminPages])
            : Array.AsReadOnly(OperatorPages);
        SelectedPage = Pages[0];
    }

    public User User { get; }
    public bool UseMock { get; }
    public string RoleLabel => User.Role == UserRole.Admin ? "Yönetici" : "Görevli";
    public IReadOnlyList<StaffPage> Pages { get; }
    public CameraViewModel Camera { get; }
    public QueueViewModel Queue { get; }
    public ManualViewModel Manual { get; }
    public MapViewModel Map { get; }
    public RecentViewModel Recent { get; }
    public DashboardViewModel? Dashboard { get; }
    public TariffViewModel? Tariffs { get; }
    public UsersViewModel? Users { get; }
    public ReportsViewModel? Reports { get; }
    public ObservableObject? ActiveTool => SelectedPage switch
    {
        var page when page == CameraPage => Camera,
        var page when page == QueuePage => Queue,
        var page when page == ManualPage => Manual,
        var page when page == MapPage => Map,
        var page when page == RecentPage => Recent,
        var page when page == DashboardPage => Dashboard,
        var page when page == TariffsPage => Tariffs,
        var page when page == UsersPage => Users,
        var page when page == ReportsPage => Reports,
        _ => null
    };

    partial void OnSelectedPageChanged(StaffPage? value)
    {
        if (value == QueuePage) _ = Queue.RefreshAsync();
        if (value == ManualPage) _ = Manual.LoadAsync();
        if (value == MapPage) _ = Map.ActivateAsync();
        if (value == RecentPage) _ = Recent.RefreshAsync();
        if (value == DashboardPage && Dashboard is { } dashboard) _ = dashboard.RefreshAsync();
        if (value == TariffsPage && Tariffs is { } tariffs) _ = tariffs.EnsureLoadedAsync();
        if (value == UsersPage && Users is { } users) _ = users.EnsureLoadedAsync();
        if (value == ReportsPage && Reports is { } reports) _ = reports.EnsureLoadedAsync();
    }

    public string ConnectionLabel => ConnectionState switch
    {
        RealtimeState.Connected => UseMock ? "Örnek akış bağlı" : "Canlı bağlantı açık",
        RealtimeState.Reconnecting => "Yeniden bağlanıyor",
        RealtimeState.Disconnected => "Bağlantı kesildi",
        _ => "Bağlanıyor"
    };

    public void StartRealtime() => _watchTask ??= Task.WhenAll(
        WatchRealtimeAsync(_session.Token), Camera.LoadAsync(_session.Token), Queue.RefreshAsync(),
        Dashboard?.RunClockAsync(() => SelectedPage == DashboardPage) ?? Task.CompletedTask);

    private async Task WatchRealtimeAsync(CancellationToken ct)
    {
        try
        {
            await foreach (var update in _realtime.WatchAsync(ct))
            {
                if (update is RealtimeConnectionChanged connection)
                    ConnectionState = connection.State;
                if (update is ReviewQueueChanged or RealtimeConnectionChanged { State: RealtimeState.Connected })
                    _ = Queue.RefreshAsync();
                if (update is SlotsChanged slots) Map.Receive(slots);
                if (update is RealtimeConnectionChanged { State: RealtimeState.Connected } && SelectedPage == MapPage)
                    _ = Map.ActivateAsync();
                Camera.Receive(update);
                if (SelectedPage == DashboardPage) Dashboard?.Receive(update);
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

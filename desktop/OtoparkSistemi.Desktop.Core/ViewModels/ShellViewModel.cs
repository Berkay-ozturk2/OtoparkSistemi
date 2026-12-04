using System.Net;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.Camera;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class ShellViewModel : ObservableObject
{
    private static readonly StaffPage DashboardPage = new("Gösterge Paneli", "\uE80F");
    private static readonly StaffPage ReportsPage = new("Raporlar", "\uE9D9");
    private static readonly StaffPage AbandonedPage = new("Terk Edilmiş Araçlar", "\uE7BA");
    private static readonly StaffPage LotStructurePage = new("Otopark Yapısı", "\uE80F");
    private static readonly StaffPage AuditPage = new("Denetim Logu", "\uE9F9");
    private static readonly StaffPage PrivacyPage = new("KVKK Talepleri", "\uE72E");
    private static readonly StaffPage TariffsPage = new("Tarifeler", "\uE8C7");
    private static readonly StaffPage UsersPage = new("Kullanıcılar", "\uE716");
    private static readonly StaffPage LiveOperationsPage = new("Canlı Operasyon", "\uE7F4");
    private static readonly StaffPage CameraPage = new("Canlı Kamera", "\uE714");
    private static readonly StaffPage QueuePage = new("Onay Kuyruğu", "\uE9D5");
    private static readonly StaffPage ManualPage = new("Manuel İşlem", "\uE70F");
    private static readonly StaffPage MapPage = new("Canlı Kroki", "\uE707");
    private static readonly StaffPage RecentPage = new("Son İşlemler", "\uE81C");
    private static readonly StaffPage[] OperatorPages =
    [
        LiveOperationsPage, CameraPage, QueuePage, MapPage, ManualPage, RecentPage
    ];

    private static readonly StaffPage[] AdminPages =
    [
        TariffsPage, UsersPage, ReportsPage,
        AbandonedPage, LotStructurePage, AuditPage, PrivacyPage
    ];

    private readonly IApiClient _api;
    private readonly IRealtimeService _realtime;
    private readonly Action<string?> _showLogin;
    private readonly CancellationTokenSource _session;
    private Task? _watchTask;
    private Task? _sessionValidationTask;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(ActiveTool))]
    private StaffPage? _selectedPage;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(ConnectionLabel))]
    private RealtimeState _connectionState = RealtimeState.Connecting;

    [ObservableProperty]
    private string? _operatorNotice;

    [RelayCommand]
    private void DismissNotice() => OperatorNotice = null;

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
        LiveOperations = new LiveOperationsViewModel(Camera, Queue, Map, Manual, OpenManualFromOperationsAsync,
            () => SelectedPage = MapPage, _session.Token);
        Recent = new RecentViewModel(api, useMock, _session.Token);
        if (user.Role == UserRole.Admin)
        {
            Dashboard = new DashboardViewModel(api, _session.Token, target => SelectedPage = target switch
            {
                DashboardDestination.Queue => QueuePage,
                DashboardDestination.Abandoned => AbandonedPage,
                _ => MapPage
            });
            Tariffs = new TariffViewModel(api, useMock, _session.Token);
            Users = new UsersViewModel(api, user.Id, _session.Token);
            Reports = new ReportsViewModel(api, useMock, _session.Token);
            Abandoned = new AbandonedViewModel(api, useMock, _session.Token);
            LotStructure = new LotStructureViewModel(api, _session.Token);
            Audit = new AuditLogViewModel(api, _session.Token);
            Privacy = new PrivacyViewModel(api, _session.Token);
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
    public LiveOperationsViewModel LiveOperations { get; }
    public RecentViewModel Recent { get; }
    public DashboardViewModel? Dashboard { get; }
    public TariffViewModel? Tariffs { get; }
    public UsersViewModel? Users { get; }
    public ReportsViewModel? Reports { get; }
    public AbandonedViewModel? Abandoned { get; }
    public LotStructureViewModel? LotStructure { get; }
    public AuditLogViewModel? Audit { get; }
    public PrivacyViewModel? Privacy { get; }
    public ObservableObject? ActiveTool => SelectedPage switch
    {
        var page when page == LiveOperationsPage => LiveOperations,
        var page when page == CameraPage => Camera,
        var page when page == QueuePage => Queue,
        var page when page == ManualPage => Manual,
        var page when page == MapPage => Map,
        var page when page == RecentPage => Recent,
        var page when page == DashboardPage => Dashboard,
        var page when page == TariffsPage => Tariffs,
        var page when page == UsersPage => Users,
        var page when page == ReportsPage => Reports,
        var page when page == AbandonedPage => Abandoned,
        var page when page == LotStructurePage => LotStructure,
        var page when page == AuditPage => Audit,
        var page when page == PrivacyPage => Privacy,
        _ => null
    };

    partial void OnSelectedPageChanged(StaffPage? value)
    {
        LiveOperations.SetActive(value == LiveOperationsPage);
        if (value == QueuePage) _ = Queue.RefreshAsync();
        if (value == ManualPage) _ = Manual.LoadAsync();
        if (value == MapPage) _ = Map.ActivateAsync();
        if (value == RecentPage) _ = Recent.RefreshAsync();
        if (value == DashboardPage && Dashboard is { } dashboard) _ = dashboard.RefreshAsync();
        if (value == TariffsPage && Tariffs is { } tariffs) _ = tariffs.EnsureLoadedAsync();
        if (value == UsersPage && Users is { } users) _ = users.EnsureLoadedAsync();
        if (value == ReportsPage && Reports is { } reports) _ = reports.EnsureLoadedAsync();
        if (value == AbandonedPage && Abandoned is { } abandoned) _ = abandoned.RefreshAsync();
        if (value == LotStructurePage && LotStructure is { } structure) _ = structure.RefreshAsync();
        if (value == AuditPage && Audit is { } audit) _ = audit.RefreshAsync();
        if (value == PrivacyPage && Privacy is { } privacy) _ = privacy.RefreshAsync();
    }

    private async Task OpenManualFromOperationsAsync(string lotCode, string plate)
    {
        await Manual.LoadAsync();
        if (_session.IsCancellationRequested || SelectedPage != LiveOperationsPage || Map.SelectedLot?.Code != lotCode)
            return;

        Manual.SelectedLot = Manual.Lots.FirstOrDefault(lot => lot.Code == lotCode);
        Manual.Plate = plate;
        SelectedPage = ManualPage;
    }

    public string ConnectionLabel => ConnectionState switch
    {
        RealtimeState.Connected => UseMock ? "Örnek akış bağlı" : "Canlı bağlantı açık",
        RealtimeState.Reconnecting => "Yeniden bağlanıyor",
        RealtimeState.Disconnected => "Bağlantı kesildi",
        _ => "Bağlanıyor"
    };

    public void StartRealtime()
    {
        _watchTask ??= Task.WhenAll(
            WatchRealtimeAsync(_session.Token), Camera.LoadAsync(_session.Token), Queue.RefreshAsync(),
            Dashboard?.RunClockAsync(() => SelectedPage == DashboardPage) ?? Task.CompletedTask);
        if (!UseMock)
            _sessionValidationTask ??= ValidateSessionAsync(_session.Token);
    }

    private async Task WatchRealtimeAsync(CancellationToken ct)
    {
        try
        {
            do
            {
                await ReadRealtimeAsync(ct);
                if (UseMock)
                    break;

                await Task.Delay(TimeSpan.FromSeconds(5), ct);
                ConnectionState = RealtimeState.Reconnecting;
            } while (!ct.IsCancellationRequested);
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
        }
        finally
        {
            ConnectionState = RealtimeState.Disconnected;
        }
    }

    private async Task ReadRealtimeAsync(CancellationToken ct)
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
                if (update is RealtimeConnectionChanged { State: RealtimeState.Connected })
                {
                    _ = Camera.LoadAsync(ct);
                    if (SelectedPage == MapPage || SelectedPage == LiveOperationsPage) _ = Map.ActivateAsync();
                    if (SelectedPage == RecentPage) _ = Recent.RefreshAsync();
                    if (SelectedPage == DashboardPage && Dashboard is { } dashboard) _ = dashboard.RefreshAsync();
                }
                Camera.Receive(update);
                if (SelectedPage == DashboardPage) Dashboard?.Receive(update);
                if (UseMock && User.Role == UserRole.Operator && update is AbandonedNotified notice)
                    OperatorNotice = $"Örnek görevli bildirimi · {notice.Plate} · {notice.LotCode} · Park süresi aşıldı";
            }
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

    private async Task ValidateSessionAsync(CancellationToken ct)
    {
        using var validation = new PeriodicTimer(TimeSpan.FromSeconds(15));
        try
        {
            while (await validation.WaitForNextTickAsync(ct))
            {
                try
                {
                    var current = await _api.GetMeAsync(ct);
                    if (current.Id == User.Id && current.Role == User.Role)
                        continue;
                }
                catch (ApiException exception) when (exception.StatusCode is
                    HttpStatusCode.Unauthorized or HttpStatusCode.Forbidden or HttpStatusCode.NotFound)
                {
                    // Sunucu oturumu doğrulamadı.
                }
                catch (ApiException)
                {
                    continue;
                }

                if (!ct.IsCancellationRequested)
                    await CloseSessionAsync("Oturumunuz sona erdi veya yetkiniz değişti. Yeniden giriş yapın.");
                break;
            }
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
        }
    }

    [RelayCommand]
    private Task SignOutAsync() => CloseSessionAsync(null);

    private async Task CloseSessionAsync(string? message)
    {
        if (_session.IsCancellationRequested)
            return;

        _session.Cancel();
        try
        {
            if (_watchTask is not null)
                await _watchTask;
            _api.Logout();
            _showLogin(message);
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

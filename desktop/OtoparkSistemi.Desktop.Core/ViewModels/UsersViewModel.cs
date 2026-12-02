using System.Net.Mail;
using System.Security.Cryptography;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class UsersViewModel(IApiClient api, int currentUserId, CancellationToken session) : OperatorTool(session)
{
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);
    private IReadOnlyList<StaffAccountRow> _staff = [];
    private bool _loaded;

    [ObservableProperty] private IReadOnlyList<StaffAccountRow> _rows = [];
    [ObservableProperty] private string _search = "";
    [ObservableProperty] private StaffRoleOption? _roleFilter = new(null, "Tüm roller");

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(IsNew))]
    [NotifyPropertyChangedFor(nameof(IsSelf))]
    [NotifyPropertyChangedFor(nameof(CanEditStatus))]
    [NotifyPropertyChangedFor(nameof(FormTitle))]
    private StaffAccountRow? _selected;

    [ObservableProperty] private string _fullName = "";
    [ObservableProperty] private string _email = "";
    [ObservableProperty] private string _phone = "";
    [ObservableProperty] private UserRole _role = UserRole.Operator;
    [ObservableProperty] private bool _isActive = true;
    [ObservableProperty] private string? _loginNotice;

    public IReadOnlyList<StaffRoleOption> RoleFilters { get; } =
        [new(null, "Tüm roller"), new(UserRole.Operator, "Görevli"), new(UserRole.Admin, "Yönetici")];
    public IReadOnlyList<StaffRoleOption> Roles { get; } =
        [new(UserRole.Operator, "Görevli"), new(UserRole.Admin, "Yönetici")];
    public bool IsNew => Selected is null;
    public bool IsSelf => Selected?.Account.Id == currentUserId;
    public bool CanEditStatus => !IsNew && !IsSelf;
    public string FormTitle => IsNew ? "Yeni personel hesabı" : "Personel hesabını düzenle";

    internal Task EnsureLoadedAsync() => _loaded ? Task.CompletedTask : RefreshAsync();

    [RelayCommand]
    private Task RefreshAsync() => RunAsync(async () =>
    {
        var staff = (await api.GetUsersAsync(SessionToken)).Where(IsStaff).ToArray();
        IReadOnlyList<AuditLog> logs = [];
        LoginNotice = null;
        try { logs = await api.GetAuditLogsAsync(1000, SessionToken); }
        catch (ApiException)
        {
            LoginNotice = "Son giriş kayıtları yüklenemedi.";
        }
        if (LoginNotice is null)
            LoginNotice = "Son giriş, erişilebilen denetim kayıtlarından gösterilir.";

        var lastLogins = logs.Where(entry => entry.UserEmail is not null && entry.Action is ("Giriş" or "Oturum açıldı"))
            .GroupBy(entry => entry.UserEmail!, StringComparer.OrdinalIgnoreCase)
            .ToDictionary(group => group.Key, group => group.Max(entry => entry.CreatedAt), StringComparer.OrdinalIgnoreCase);
        _staff = staff.Select(account => new StaffAccountRow(account,
            lastLogins.TryGetValue(account.Email, out var login) && login >= account.CreatedAt ? login : null)).ToArray();
        _loaded = true;
        ApplyFilters();
        LoadDraft();
    });

    [RelayCommand]
    private void New()
    {
        if (Busy) return;
        Selected = null;
        LoadDraft();
        Error = Message = null;
    }

    partial void OnSelectedChanged(StaffAccountRow? value) => LoadDraft();
    partial void OnSearchChanged(string value) => ApplyFilters();
    partial void OnRoleFilterChanged(StaffRoleOption? value) => ApplyFilters();

    public async Task<CreatedStaffCredential?> SaveAsync(Func<StaffChange, bool> confirm)
    {
        CreatedStaffCredential? credential = null;
        await RunAsync(async () =>
        {
            var current = Selected?.Account;
            var name = FullName.Trim();
            var email = Email.Trim().ToLowerInvariant();
            var phone = Phone.Trim();
            var role = Role;
            var active = IsActive;
            if (name.Length == 0 || !MailAddress.TryCreate(email, out var address) || address.Address != email)
                throw Invalid("Geçerli bir ad soyad ve e-posta girin.");
            if (role is not (UserRole.Operator or UserRole.Admin))
                throw Invalid("Görevli veya Yönetici rolünü seçin.");
            if (current?.Id == currentUserId && (role != UserRole.Admin || !active))
                throw Invalid("Kendi hesabınızı pasifleştiremez veya yönetici rolünüzü kaldıramazsınız.");
            if (current is not null && current.FullName == name && current.Phone == phone && current.Role == role && current.IsActive == active)
            {
                Message = "Kaydedilecek değişiklik yok.";
                return;
            }

            if (!confirm(new StaffChange(current, name, email, phone, role, active)))
                return;
            SessionToken.ThrowIfCancellationRequested();

            AdminUser updated;
            if (current is null)
            {
                var password = Convert.ToBase64String(RandomNumberGenerator.GetBytes(18)).Replace('+', '-').Replace('/', '_');
                updated = await api.CreateUserAsync(new CreateUser(name, email, phone, password, role), SessionToken);
                credential = new CreatedStaffCredential(updated.Email, password);
            }
            else
                updated = await api.UpdateUserAsync(current.Id, new UpdateUser(name, phone, role, active), SessionToken);
            SessionToken.ThrowIfCancellationRequested();

            var row = new StaffAccountRow(updated, _staff.FirstOrDefault(item => item.Account.Id == updated.Id)?.LastLogin);
            _staff = _staff.Where(item => item.Account.Id != updated.Id).Append(row).ToArray();
            ApplyFilters();
            Selected = Rows.FirstOrDefault(item => item.Account.Id == updated.Id);
            LoadDraft();
            Message = current is null ? "Personel hesabı oluşturuldu." : "Değişiklikler kaydedildi.";
        });
        return SessionToken.IsCancellationRequested ? null : credential;
    }

    private void ApplyFilters()
    {
        var id = Selected?.Account.Id;
        var term = Search.Trim();
        var filter = RoleFilter?.Value;
        Rows = _staff.Where(row => (!filter.HasValue || row.Account.Role == filter)
            && (row.Account.FullName.Contains(term, StringComparison.CurrentCultureIgnoreCase)
                || row.Account.Email.Contains(term, StringComparison.OrdinalIgnoreCase)))
            .OrderBy(row => row.Account.FullName, StringComparer.CurrentCultureIgnoreCase).ToArray();
        Selected = Rows.FirstOrDefault(row => row.Account.Id == id);
    }

    private void LoadDraft()
    {
        var account = Selected?.Account;
        FullName = account?.FullName ?? "";
        Email = account?.Email ?? "";
        Phone = account?.Phone ?? "";
        Role = account?.Role ?? UserRole.Operator;
        IsActive = account?.IsActive ?? true;
    }

    private static bool IsStaff(AdminUser account) => account.Role is UserRole.Operator or UserRole.Admin;
    private static ApiException Invalid(string message) => new(System.Net.HttpStatusCode.BadRequest, message);

    public sealed record StaffRoleOption(UserRole? Value, string Label);
    public sealed record StaffAccountRow(AdminUser Account, DateTimeOffset? LastLogin)
    {
        public string RoleLabel => Account.Role == UserRole.Admin ? "Yönetici" : "Görevli";
        public string StateLabel => Account.IsActive ? "Aktif" : "Pasif";
        public string LoginLabel => LastLogin?.ToOffset(TurkeyOffset).ToString("dd.MM.yyyy HH:mm") ?? "—";
    }
}

public sealed record StaffChange(AdminUser? Existing, string Name, string Email, string Phone, UserRole Role, bool IsActive);

public sealed class CreatedStaffCredential(string email, string password)
{
    public string Email { get; } = email;
    public string Password { get; } = password;
}

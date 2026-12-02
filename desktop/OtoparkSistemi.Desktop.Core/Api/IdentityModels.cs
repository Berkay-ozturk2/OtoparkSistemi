namespace OtoparkSistemi.Desktop.Core.Api;

public enum UserRole { Driver, Operator, Admin }

public sealed record User(int Id, string FullName, string Email, string Phone, UserRole Role)
{
    internal const string StaffOnlyMessage = "Bu uygulama yalnızca personel içindir. Sürücüler web sitesini kullanmalıdır.";
}
public sealed record AdminUser(
    int Id, string FullName, string Email, string Phone, UserRole Role, bool IsActive, DateTimeOffset CreatedAt);
public sealed record CreateUser(string FullName, string Email, string? Phone, string Password, UserRole Role);
public sealed record UpdateUser(string? FullName, string? Phone, UserRole? Role, bool? IsActive);

public enum PrivacyRequestType { Delete, Objection, Info }
public enum PrivacyRequestStatus { Open, Resolved, Rejected }

public sealed record PrivacyRequest(
    int Id, string FullName, string Email, string? Plate, PrivacyRequestType Type, string? Message,
    PrivacyRequestStatus Status, string? Note, DateTimeOffset CreatedAt, DateTimeOffset? ResolvedAt);
public sealed record AuditLog(
    int Id, string? UserEmail, string Action, string? Details, string? IpAddress, DateTimeOffset CreatedAt);

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Middleware;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AppDbContext db, TokenService tokens, AuditService audit, TimeProvider clock, LoginThrottle throttle)
    : ControllerBase
{
    public const int MinPasswordLength = 8;

    [HttpPost("login")]
    [AllowAnonymous]
    [EnableRateLimiting(RateLimitPolicies.Login)]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<ActionResult<LoginResponse>> Login([FromBody] SessionLoginRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
            throw AppException.BadRequest("E-posta ve parola zorunludur.");

        var email = request.Email.Trim().ToLowerInvariant();
        throttle.EnsureAllowed(email);
        var account = await db.Users.FirstOrDefaultAsync(u => u.Email == email, ct);
        // Hesap yoksa da bcrypt çalışır: yanıt süresi e-postanın kayıtlı olup olmadığını ele vermez
        if (!Passwords.VerifyAccount(request.Password, account?.PasswordHash) || account == null)
        {
            throttle.RecordFailure(email);
            await audit.LogAsync("Başarısız giriş denemesi", null, email, ct);
            throw AppException.Unauthorized("E-posta veya parola hatalı.");
        }
        throttle.Reset(email);

        if (!account.IsActive)
            throw AppException.Forbidden("Hesabınız pasif durumda. Lütfen yöneticiyle iletişime geçin.");

        if (request.UseRefreshToken && !TokenService.CanUseRefreshSession(account))
            throw AppException.Forbidden("Yenilenebilir masaüstü oturumu yalnızca personel içindir.");

        await audit.LogAsync("Giriş", null, account.Email, ct);
        if (request.UseRefreshToken)
            return Ok(await tokens.StartSessionAsync(db, account, ct));

        return Ok(new LoginResponse(tokens.CreateToken(account), UserDto.From(account)));
    }

    [HttpPost("refresh")]
    [AllowAnonymous]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<ActionResult<RefreshableLoginResponse>> Refresh([FromBody] RefreshSessionRequest request, CancellationToken ct) =>
        Ok(await tokens.RefreshSessionAsync(db, request.RefreshToken, ct));

    [HttpPost("logout")]
    [AllowAnonymous]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<IActionResult> Logout([FromBody] RefreshSessionRequest request, CancellationToken ct)
    {
        await tokens.RevokeSessionAsync(db, request.RefreshToken, ct);
        return NoContent();
    }

    [HttpPost("register")]
    [AllowAnonymous]
    [EnableRateLimiting(RateLimitPolicies.Login)]
    public async Task<ActionResult<LoginResponse>> Register([FromBody] RegisterRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.FullName))
            throw AppException.BadRequest("Ad soyad zorunludur.");
        if (string.IsNullOrWhiteSpace(request.Email) || !request.Email.Contains('@'))
            throw AppException.BadRequest("Geçerli bir e-posta adresi giriniz.");
        if (string.IsNullOrEmpty(request.Password) || request.Password.Length < MinPasswordLength)
            throw AppException.BadRequest($"Parola en az {MinPasswordLength} karakter olmalıdır.");
        if (!request.KvkkAccepted)
            throw AppException.BadRequest("Kayıt için KVKK aydınlatma metnini onaylamanız gerekir.");

        var email = request.Email.Trim().ToLowerInvariant();
        if (await db.Users.AnyAsync(u => u.Email == email, ct))
            throw AppException.Conflict("Bu e-posta adresi zaten kayıtlı.");

        var now = clock.GetUtcNow().UtcDateTime;
        var account = new Domain.User
        {
            FullName = request.FullName.Trim(),
            Email = email,
            Phone = (request.Phone ?? string.Empty).Trim(),
            PasswordHash = Passwords.Hash(request.Password),
            Role = UserRole.Driver,
            IsActive = true,
            KvkkAccepted = true,
            KvkkAcceptedAt = now,
            MarketingConsent = request.MarketingConsent,
            CreatedAt = now
        };
        db.Users.Add(account);
        await db.SaveChangesAsync(ct);

        await audit.LogAsync("Kayıt", $"Yeni sürücü hesabı #{account.Id} (pazarlama izni: {(request.MarketingConsent ? "evet" : "hayır")})", account.Email, ct);
        return Ok(new LoginResponse(tokens.CreateToken(account), UserDto.From(account)));
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<ActionResult<UserDto>> Me(CancellationToken ct)
    {
        var id = User.GetUserId();
        var account = await db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == id, ct)
                      ?? throw AppException.NotFound("Kullanıcı bulunamadı.");
        return Ok(UserDto.From(account));
    }
}

public sealed record SessionLoginRequest(string? Email, string? Password, bool UseRefreshToken = false)
    : LoginRequest(Email, Password);

public sealed record RefreshSessionRequest(string? RefreshToken);

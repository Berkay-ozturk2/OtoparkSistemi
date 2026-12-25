using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

public class JwtOptions
{
    public string Key { get; set; } = string.Empty;
    public string Issuer { get; set; } = "OtoparkSistemi";
    public string Audience { get; set; } = "OtoparkSistemi.Web";
    public int ExpiresMinutes { get; set; } = 480;
}

/// <summary>Kısa claim adları kullanılır: sub, email, name, role (MapInboundClaims=false ile eşleşir).</summary>
public class TokenService(IOptions<JwtOptions> options, TimeProvider clock)
{
    public const string RoleClaim = "role";
    public const string NameClaim = "name";
    public const string EmailClaim = "email";
    public const string SubjectClaim = "sub";

    private static readonly TimeSpan AccessLifetime = TimeSpan.FromMinutes(15);
    private static readonly TimeSpan RefreshLifetime = TimeSpan.FromDays(7);
    private const int SessionIdBytes = 16;
    private const int RefreshPayloadBytes = SessionIdBytes + 32;
    private const int RefreshTokenBytes = RefreshPayloadBytes + 32;
    private const int EncodedRefreshTokenLength = (RefreshTokenBytes * 8 + 5) / 6;
    private static readonly byte[] RefreshPurpose = "OtoparkSistemi refresh session v1"u8.ToArray();

    public string CreateToken(User user)
    {
        var now = clock.GetUtcNow();
        return CreateToken(user, now, now.AddMinutes(options.Value.ExpiresMinutes));
    }

    /// <summary>
    /// Token'daki hesap hâlâ var, aktif ve rolü değişmemiş mi? Her istekte bakılır: pasifleştirilen, silinen veya rolü
    /// değişen kullanıcının eski token'ı süresi dolmadan geçersiz olur.
    /// </summary>
    public static async Task<bool> IsAccountCurrentAsync(AppDbContext db, ClaimsPrincipal? principal, CancellationToken ct = default)
    {
        if (!int.TryParse(principal?.FindFirst(SubjectClaim)?.Value, out var id)) return false;
        var account = await db.Users.AsNoTracking()
            .Where(u => u.Id == id)
            .Select(u => new { u.IsActive, u.Role })
            .FirstOrDefaultAsync(ct);
        return account is { IsActive: true } && account.Role.ToString() == principal!.FindFirst(RoleClaim)?.Value;
    }

    internal static bool CanUseRefreshSession(User user) =>
        user.IsActive && user.Role is UserRole.Admin or UserRole.Operator;

    public async Task<RefreshableLoginResponse> StartSessionAsync(AppDbContext db, User user, CancellationToken ct)
    {
        if (!CanUseRefreshSession(user))
            throw AppException.Forbidden("Yenilenebilir masaüstü oturumu yalnızca personel içindir.");

        var now = clock.GetUtcNow();
        var expires = now.Add(RefreshLifetime);
        var sessionId = RandomNumberGenerator.GetBytes(SessionIdBytes);
        var next = IssueRefreshToken(sessionId);
        await EnsureRefreshTableAsync(db, ct);
        await db.Database.ExecuteSqlAsync($"""
            DELETE FROM "AuthRefreshSessions" WHERE "ExpiresAt" <= {now.ToUnixTimeSeconds()}
            """, ct);
        await db.Database.ExecuteSqlAsync($"""
            INSERT INTO "AuthRefreshSessions" ("SessionId", "UserId", "TokenHash", "ExpiresAt")
            VALUES ({Convert.ToHexString(sessionId)}, {user.Id}, {next.Hash}, {expires.ToUnixTimeSeconds()})
            """, ct);
        return CreateSessionResponse(user, now, expires, next.Value);
    }

    public async Task<RefreshableLoginResponse> RefreshSessionAsync(AppDbContext db, string? encoded, CancellationToken ct)
    {
        var presented = ReadRefreshToken(encoded) ?? throw InvalidRefreshToken();
        await EnsureRefreshTableAsync(db, ct);
        var id = Convert.ToHexString(presented.SessionId);
        var state = await db.Database.SqlQuery<RefreshSessionRow>($"""
            SELECT "UserId", "ExpiresAt" FROM "AuthRefreshSessions" WHERE "SessionId" = {id}
            """).SingleOrDefaultAsync(ct);
        var now = clock.GetUtcNow();
        if (state is null || state.ExpiresAt <= now.ToUnixTimeSeconds())
            throw InvalidRefreshToken();

        var user = await db.Users.AsNoTracking().SingleOrDefaultAsync(account => account.Id == state.UserId, ct);
        if (user is null || !CanUseRefreshSession(user))
        {
            await DeleteSessionAsync(db, id, ct);
            throw InvalidRefreshToken();
        }

        var next = IssueRefreshToken(presented.SessionId);
        // Tek bir veritabanı güncellemesi eski tokenı tüketir. Eşzamanlı istekler aynı tokenı döndüremez.
        var changed = await db.Database.ExecuteSqlAsync($"""
            UPDATE "AuthRefreshSessions"
            SET "TokenHash" = {next.Hash}
            WHERE "SessionId" = {id} AND "TokenHash" = {presented.Hash} AND "ExpiresAt" > {now.ToUnixTimeSeconds()}
            """, ct);
        if (changed != 1)
        {
            // Sunucunun imzaladığı eski bir token tekrar kullanıldığında oturumun tamamı iptal edilir.
            await DeleteSessionAsync(db, id, ct);
            throw InvalidRefreshToken();
        }

        return CreateSessionResponse(user, now, DateTimeOffset.FromUnixTimeSeconds(state.ExpiresAt), next.Value);
    }

    public async Task RevokeSessionAsync(AppDbContext db, string? encoded, CancellationToken ct)
    {
        if (ReadRefreshToken(encoded) is not { } presented)
            return;

        await EnsureRefreshTableAsync(db, ct);
        await DeleteSessionAsync(db, Convert.ToHexString(presented.SessionId), ct);
    }

    private static async Task EnsureRefreshTableAsync(AppDbContext db, CancellationToken ct)
    {
        const string createTable = """
            CREATE TABLE IF NOT EXISTS "AuthRefreshSessions" (
                "SessionId" TEXT PRIMARY KEY,
                "UserId" INTEGER NOT NULL,
                "TokenHash" TEXT NOT NULL,
                "ExpiresAt" BIGINT NOT NULL
            )
            """;

        if (db.Database.IsNpgsql())
        {
            // PostgreSQL'de iki sunucu ilk istekte aynı tabloyu oluşturmaya çalışabilir.
            await using var transaction = await db.Database.BeginTransactionAsync(ct);
            await db.Database.ExecuteSqlRawAsync("SELECT pg_advisory_xact_lock(hashtext('OtoparkSistemi.AuthRefreshSessions'))", ct);
            await db.Database.ExecuteSqlRawAsync(createTable, ct);
            await transaction.CommitAsync(ct);
            return;
        }

        await db.Database.ExecuteSqlRawAsync(createTable, ct);
    }

    private static Task<int> DeleteSessionAsync(AppDbContext db, string id, CancellationToken ct) =>
        db.Database.ExecuteSqlAsync($"""DELETE FROM "AuthRefreshSessions" WHERE "SessionId" = {id}""", ct);

    private (string Value, string Hash) IssueRefreshToken(byte[] sessionId)
    {
        var bytes = RandomNumberGenerator.GetBytes(RefreshTokenBytes);
        sessionId.CopyTo(bytes, 0);
        SignRefreshPayload(bytes.AsSpan(0, RefreshPayloadBytes)).CopyTo(bytes, RefreshPayloadBytes);
        return (Base64UrlEncoder.Encode(bytes), Convert.ToHexString(SHA256.HashData(bytes)));
    }

    private (byte[] SessionId, string Hash)? ReadRefreshToken(string? token)
    {
        if (token is null || token.Length != EncodedRefreshTokenLength)
            return null;

        byte[] bytes;
        try { bytes = Base64UrlEncoder.DecodeBytes(token); }
        catch (FormatException) { return null; }

        if (bytes.Length != RefreshTokenBytes)
            return null;
        var signature = SignRefreshPayload(bytes.AsSpan(0, RefreshPayloadBytes));
        if (!CryptographicOperations.FixedTimeEquals(signature, bytes.AsSpan(RefreshPayloadBytes)))
            return null;
        return (bytes[..SessionIdBytes], Convert.ToHexString(SHA256.HashData(bytes)));
    }

    private byte[] SignRefreshPayload(ReadOnlySpan<byte> payload)
    {
        var refreshKey = HMACSHA256.HashData(Encoding.UTF8.GetBytes(options.Value.Key), RefreshPurpose);
        return HMACSHA256.HashData(refreshKey, payload);
    }

    private RefreshableLoginResponse CreateSessionResponse(User user, DateTimeOffset now, DateTimeOffset expires, string refreshToken)
    {
        var accessExpires = now.Add(AccessLifetime);
        return new(CreateToken(user, now, accessExpires), UserDto.From(user), refreshToken, accessExpires, expires);
    }

    private static AppException InvalidRefreshToken() => AppException.Unauthorized("Yenileme oturumu geçersiz.");

    private sealed record RefreshSessionRow(int UserId, long ExpiresAt);

    private string CreateToken(User user, DateTimeOffset now, DateTimeOffset expires)
    {
        var opt = options.Value;
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(opt.Key));

        var descriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new[]
            {
                new Claim(SubjectClaim, user.Id.ToString()),
                new Claim(EmailClaim, user.Email),
                new Claim(NameClaim, user.FullName),
                new Claim(RoleClaim, user.Role.ToString())
            }),
            IssuedAt = now.UtcDateTime,
            NotBefore = now.UtcDateTime,
            Expires = expires.UtcDateTime,
            Issuer = opt.Issuer,
            Audience = opt.Audience,
            SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
        };

        return new JsonWebTokenHandler().CreateToken(descriptor);
    }
}

public sealed record RefreshableLoginResponse(
    string Token, UserDto User, string RefreshToken, DateTimeOffset AccessTokenExpiresAt, DateTimeOffset RefreshTokenExpiresAt)
    : LoginResponse(Token, User);

public static class ClaimsPrincipalExtensions
{
    public static int GetUserId(this ClaimsPrincipal user) =>
        int.TryParse(user.FindFirst(TokenService.SubjectClaim)?.Value, out var id)
            ? id
            : throw AppException.Unauthorized("Geçersiz oturum bilgisi.");

    public static string? GetEmail(this ClaimsPrincipal user) => user.FindFirst(TokenService.EmailClaim)?.Value;
}

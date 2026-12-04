using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.JsonWebTokens;
using OtoparkSistemi.Api.Controllers;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

public sealed class AuthRefreshTests : IDisposable
{
    private static readonly JwtOptions Jwt = new() { Key = new string('t', 48), ExpiresMinutes = 480 };
    private readonly TestDb _test = new();

    [Fact]
    public async Task LegacyLoginKeepsTheResponseAndAccessLifetime()
    {
        var result = await Controller().Login(new("admin@otopark.local", "Admin123!"), default);
        var response = Assert.IsType<LoginResponse>(Assert.IsType<OkObjectResult>(result.Result).Value);
        Assert.Equal(UserRole.Admin, response.User.Role);
        Assert.Equal(_test.Now.AddMinutes(480), new JsonWebToken(response.Token).ValidTo);
    }

    [Theory]
    [InlineData("admin@otopark.local", "Admin123!", UserRole.Admin)]
    [InlineData("operator@otopark.local", "Operator123!", UserRole.Operator)]
    public async Task StaffLoginOptInReturnsShortAccessAndRefreshTokens(string email, string password, UserRole role)
    {
        var result = await Controller().Login(new(email, password, true), default);
        var response = Assert.IsType<RefreshableLoginResponse>(Assert.IsType<OkObjectResult>(result.Result).Value);
        Assert.Equal(role, response.User.Role);
        Assert.Equal(_test.Now.AddMinutes(15), new JsonWebToken(response.Token).ValidTo);
        Assert.Equal(_test.Clock.GetUtcNow().AddDays(7), response.RefreshTokenExpiresAt);
        Assert.False(string.IsNullOrWhiteSpace(response.RefreshToken));
    }

    [Fact]
    public async Task DriverCanUseLegacyLoginAndCannotOptInToStaffRefresh()
    {
        const string email = "surucu@otopark.local";
        const string password = "Surucu123!";
        var result = await Controller().Login(new(email, password), default);
        Assert.Equal(UserRole.Driver, Assert.IsType<LoginResponse>(Assert.IsType<OkObjectResult>(result.Result).Value).User.Role);
        var error = await Assert.ThrowsAsync<AppException>(() => Controller().Login(new(email, password, true), default));
        Assert.Equal(StatusCodes.Status403Forbidden, error.StatusCode);
    }

    [Fact]
    public async Task RotationPersistsAcrossServiceInstancesAndReplayRevokesOnlyTheSameSession()
    {
        var user = await GetOperator();
        var first = await Tokens().StartSessionAsync(_test.Db, user, default);
        var independent = await Tokens().StartSessionAsync(_test.Db, user, default);
        _test.Clock.Advance(TimeSpan.FromMinutes(20));

        var secondResult = await Controller().Refresh(new(first.RefreshToken), default);
        var second = Assert.IsType<RefreshableLoginResponse>(Assert.IsType<OkObjectResult>(secondResult.Result).Value);
        Assert.NotEqual(first.RefreshToken, second.RefreshToken);
        Assert.NotEqual(first.Token, second.Token);
        Assert.Equal(first.RefreshTokenExpiresAt, second.RefreshTokenExpiresAt);
        await AssertUnauthorized(first.RefreshToken);
        await AssertUnauthorized(second.RefreshToken);
        Assert.NotNull(await Tokens().RefreshSessionAsync(_test.Db, independent.RefreshToken, default));
    }

    [Fact]
    public async Task LogoutIsIdempotentAndRevokesRotatedTokenInTheSameSession()
    {
        var user = await GetOperator();
        var first = await Tokens().StartSessionAsync(_test.Db, user, default);
        var current = await Tokens().RefreshSessionAsync(_test.Db, first.RefreshToken, default);

        Assert.IsType<NoContentResult>(await Controller().Logout(new(first.RefreshToken), default));
        Assert.IsType<NoContentResult>(await Controller().Logout(new(first.RefreshToken), default));
        await AssertUnauthorized(current.RefreshToken);
    }

    [Fact]
    public async Task InvalidOrExpiredRefreshAndDisabledAccountsAreRejected()
    {
        var user = await GetOperator();
        var session = await Tokens().StartSessionAsync(_test.Db, user, default);
        await AssertUnauthorized(new string('!', 107));
        await AssertUnauthorized((session.RefreshToken[0] == 'A' ? "B" : "A") + session.RefreshToken[1..]);
        session = await Tokens().RefreshSessionAsync(_test.Db, session.RefreshToken, default);
        _test.Clock.Advance(TimeSpan.FromDays(7));
        await AssertUnauthorized(session.RefreshToken);

        var active = await Tokens().StartSessionAsync(_test.Db, user, default);
        user.IsActive = false;
        await _test.Db.SaveChangesAsync();
        await AssertUnauthorized(active.RefreshToken);
    }

    private async Task AssertUnauthorized(string token)
    {
        var error = await Assert.ThrowsAsync<AppException>(() => Controller().Refresh(new(token), default));
        Assert.Equal(StatusCodes.Status401Unauthorized, error.StatusCode);
    }

    private Task<User> GetOperator() => _test.Db.Users.SingleAsync(user => user.Role == UserRole.Operator);

    private TokenService Tokens() => new(Options.Create(Jwt), _test.Clock);

    private AuthController Controller() =>
        new(_test.Db, Tokens(), new AuditService(_test.Db, new HttpContextAccessor(), _test.Clock), _test.Clock,
            new LoginThrottle(new LoginThrottleOptions(), _test.Clock));

    public void Dispose() => _test.Dispose();
}

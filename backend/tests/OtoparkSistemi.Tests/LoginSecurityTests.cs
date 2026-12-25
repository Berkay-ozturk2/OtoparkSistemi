using System.Diagnostics;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.Controllers;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Giriş güvenliği: 8 karakter alt sınır, hesap başına deneme sınırı, kayıtsız e-postada süre eşitleme.</summary>
public sealed class LoginSecurityTests : IDisposable
{
    private const string Admin = "admin@otopark.local";
    private const string AdminPassword = "Admin123!";
    private readonly TestDb _test = new();
    private readonly LoginThrottle _throttle;

    public LoginSecurityTests() => _throttle = new LoginThrottle(new LoginThrottleOptions(), _test.Clock);

    [Fact]
    public async Task RegistrationRequiresAtLeastEightCharacters()
    {
        var error = await Assert.ThrowsAsync<AppException>(() =>
            Controller().Register(new("Örnek Sürücü", "yeni@example.test", null, "Kisa123", true, false), default));
        Assert.Equal(StatusCodes.Status400BadRequest, error.StatusCode);
        Assert.Contains("8 karakter", error.Message);

        // Kayıt formundaki kural sunucuda da geçerli: büyük harf + rakam
        foreach (var weak in new[] { "aaaaaaaa", "Aaaaaaaa", "aaaaaaa1" })
        {
            var policy = await Assert.ThrowsAsync<AppException>(() =>
                Controller().Register(new("Örnek Sürücü", "yeni@example.test", null, weak, true, false), default));
            Assert.Contains("büyük harf", policy.Message);
        }

        var ok = await Controller().Register(new("Örnek Sürücü", "yeni@example.test", null, "Uzun1234", true, false), default);
        Assert.IsType<OkObjectResult>(ok.Result);
    }

    [Fact]
    public async Task FiveFailuresLockTheAccountEvenForTheCorrectPasswordUntilTheWindowEnds()
    {
        for (var i = 0; i < 5; i++)
            await AssertStatus(StatusCodes.Status401Unauthorized, Admin, "yanlis-parola");

        var locked = await AssertStatus(StatusCodes.Status429TooManyRequests, Admin, AdminPassword);
        Assert.Contains("15 dakika", locked.Message);

        _test.Clock.Advance(TimeSpan.FromMinutes(15));
        Assert.IsType<OkObjectResult>((await Controller().Login(new(Admin, AdminPassword), default)).Result);
    }

    [Fact]
    public async Task SuccessfulLoginResetsTheCounter()
    {
        for (var i = 0; i < 4; i++)
            await AssertStatus(StatusCodes.Status401Unauthorized, Admin, "yanlis-parola");
        Assert.IsType<OkObjectResult>((await Controller().Login(new(Admin, AdminPassword), default)).Result);

        for (var i = 0; i < 4; i++)
            await AssertStatus(StatusCodes.Status401Unauthorized, Admin, "yanlis-parola");
        Assert.IsType<OkObjectResult>((await Controller().Login(new(" ADMIN@otopark.local ", AdminPassword), default)).Result);
    }

    [Fact]
    public async Task UnknownEmailsAreLockedTheSameWaySoTheResponseRevealsNothing()
    {
        for (var i = 0; i < 5; i++)
            await AssertStatus(StatusCodes.Status401Unauthorized, "yok@example.test", "herhangi-bir-parola");
        await AssertStatus(StatusCodes.Status429TooManyRequests, "yok@example.test", "herhangi-bir-parola");

        // Başka bir hesabın kilidi bu hesabı etkilemez
        Assert.IsType<OkObjectResult>((await Controller().Login(new(Admin, AdminPassword), default)).Result);
    }

    [Fact]
    public void UnknownAccountStillRunsBcrypt()
    {
        var hash = Passwords.Hash("Dogru1234");
        Assert.True(Passwords.VerifyAccount("Dogru1234", hash));
        Assert.False(Passwords.VerifyAccount("Yanlis1234", hash));
        Assert.False(Passwords.VerifyAccount("Dogru1234", null));

        // İş faktörü 11 olan bcrypt onlarca milisaniye sürer; hesap yokken de aynı iş yapılmalı
        var timer = Stopwatch.StartNew();
        Assert.False(Passwords.VerifyAccount("Dogru1234", null));
        timer.Stop();
        Assert.True(timer.Elapsed > TimeSpan.FromMilliseconds(10), $"Süre çok kısa: {timer.Elapsed.TotalMilliseconds} ms");
    }

    private async Task<AppException> AssertStatus(int status, string email, string password)
    {
        var error = await Assert.ThrowsAsync<AppException>(() => Controller().Login(new(email, password), default));
        Assert.Equal(status, error.StatusCode);
        return error;
    }

    private AuthController Controller() =>
        new(_test.Db, new TokenService(Options.Create(new JwtOptions { Key = new string('t', 48) }), _test.Clock),
            new AuditService(_test.Db, new HttpContextAccessor(), _test.Clock), _test.Clock, _throttle);

    public void Dispose() => _test.Dispose();
}

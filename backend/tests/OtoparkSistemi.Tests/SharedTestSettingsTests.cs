using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging.Abstractions;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

public class SharedTestSettingsTests
{
    private static readonly SharedTestSettings TestPasswords = new(
        "fixture-admin-password", "fixture-operator-password", "fixture-driver-password");

    [Fact]
    public void Ortak_test_ortami_anahtarlar_eksikse_baslamaz()
    {
        var config = new ConfigurationBuilder().AddInMemoryCollection(new Dictionary<string, string?>
        {
            ["SharedTest:Enabled"] = "true"
        }).Build();

        var error = Assert.Throws<InvalidOperationException>(() => SharedTestSettings.Read(config, usePostgres: true));
        Assert.Contains("Jwt:Key", error.Message);
    }

    [Fact]
    public async Task Ortak_test_seed_varsayilan_gorevli_parolasini_degistirir()
    {
        using var fixture = new TestDb();

        await DbSeeder.SeedAsync(fixture.Db, sharedTest: TestPasswords);
        var op = await fixture.Db.Users.SingleAsync(user => user.Email == "operator@otopark.local");

        Assert.False(Passwords.Verify("Operator123!", op.PasswordHash));
        Assert.True(Passwords.Verify(TestPasswords.OperatorPassword, op.PasswordHash));
    }

    [Fact]
    public async Task Ortak_test_eski_sema_icin_veritabanini_silmez()
    {
        using var fixture = new TestDb();
        var settings = await fixture.Db.Settings.SingleAsync();
        settings.SchemaVersion = SchemaInfo.CurrentVersion - 1;
        await fixture.Db.SaveChangesAsync();

        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            SchemaGuard.EnsureDatabaseAsync(fixture.Db, NullLogger.Instance, sharedTest: TestPasswords));

        Assert.True(await fixture.Db.Users.AnyAsync());
    }
}

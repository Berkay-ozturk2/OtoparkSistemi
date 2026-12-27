using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

public sealed class JwtKeyProviderTests : IDisposable
{
    private readonly string _dir = Directory.CreateTempSubdirectory("otopark-jwt-").FullName;

    [Fact]
    public void Tanimli_anahtar_aynen_kullanilir()
    {
        var key = new string('k', 64);
        Assert.Equal((key, null), JwtKeyProvider.Resolve(key, _dir));
        Assert.Empty(Directory.GetFiles(_dir));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData(JwtKeyProvider.RevokedDefaultKey)]
    public void Anahtar_yoksa_veya_herkese_aciksa_kuruluma_ozel_anahtar_uretilir_ve_korunur(string? configured)
    {
        var first = JwtKeyProvider.Resolve(configured, _dir);
        Assert.NotEqual(JwtKeyProvider.RevokedDefaultKey, first.Key);
        Assert.True(first.Key.Length >= 64);
        Assert.NotNull(first.Warning);
        Assert.DoesNotContain(first.Key, first.Warning);
        // Yeniden başlatmada aynı anahtar: açık oturumlar kapanmaz
        Assert.Equal(first.Key, JwtKeyProvider.Resolve(configured, _dir).Key);
    }

    [Fact]
    public void Dosya_yazilamazsa_gecici_rastgele_anahtarla_acilir()
    {
        var missing = Path.Combine(_dir, "yok");
        Assert.NotEqual(JwtKeyProvider.Resolve(null, missing).Key, JwtKeyProvider.Resolve(null, missing).Key);
    }

    [Fact]
    public void Kisa_anahtar_reddedilir() =>
        Assert.Throws<InvalidOperationException>(() => JwtKeyProvider.Resolve("kisa", _dir));

    public void Dispose() => Directory.Delete(_dir, recursive: true);
}

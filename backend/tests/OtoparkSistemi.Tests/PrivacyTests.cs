using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.BackgroundServices;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Konu 3 / Adım 1: plaka anonimleştirme açığının kapatılması.</summary>
public class PlateAnonymizerTests
{
    private static readonly PlateAnonymizer Anonymizer = new(TestDb.TestHmacKey);

    /// <summary>Eski yöntemin aynısı (yalnız saldırıyı göstermek için): anahtarsız SHA-256, ilk 16 hane.</summary>
    private static string LegacySha256(string plate) =>
        PlateHelper.LegacyHashPrefix + Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(plate))).Substring(0, 16);

    private static IEnumerable<string> CandidatePlates()
    {
        // "34ABC000" … "34ABC999": küçük bir aday uzayı (gerçek saldırı tüm il/harf/rakam uzayını tarar)
        for (var i = 0; i < 1000; i++) yield return $"34ABC{i:000}";
    }

    [Fact]
    public void Eski_anahtarsiz_ozet_kaba_kuvvetle_geri_bulunur()
    {
        // Açığın kanıtı: veritabanı kopyasındaki eski özet, aday plakalar denenerek bulunur.
        var leaked = LegacySha256("34ABC123");
        var found = CandidatePlates().FirstOrDefault(p => LegacySha256(p) == leaked);
        Assert.Equal("34ABC123", found);
    }

    [Fact]
    public void Anahtarsiz_kaba_kuvvet_HMAC_takma_adini_bulamaz()
    {
        var leaked = Anonymizer.Pseudonymize("34ABC123");

        // Saldırganın anahtarı yok: eski yöntemle ya da tahmini bir anahtarla denemek eşleşme üretmez.
        var guessedKey = new PlateAnonymizer(Encoding.UTF8.GetBytes("tahmin-edilen-anahtar-0123456789abcdef"));
        Assert.DoesNotContain(CandidatePlates(), p => LegacySha256(p) == leaked);
        Assert.DoesNotContain(CandidatePlates(), p => guessedKey.Pseudonymize(p) == leaked);
        Assert.DoesNotContain(CandidatePlates(), p => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(p))).StartsWith(leaked[5..]));

        // Anahtarı bilen sistem aynı takma adı üretir (istatistikte eşleştirme mümkün).
        Assert.Equal(leaked, Anonymizer.Pseudonymize("34ABC123"));
    }

    [Fact]
    public void Farkli_anahtar_farkli_takma_ad_uretir()
    {
        var other = new PlateAnonymizer(Encoding.UTF8.GetBytes("baska-bir-anahtar-0123456789-abcdefghij"));
        Assert.NotEqual(Anonymizer.Pseudonymize("34ABC123"), other.Pseudonymize("34ABC123"));
    }

    [Fact]
    public void Silme_her_seferinde_farkli_rastgele_belirtec_uretir()
    {
        var a = Anonymizer.Erase("34ABC123");
        var b = Anonymizer.Erase("34ABC123");
        Assert.StartsWith(PlateHelper.TokenPrefix, a);
        Assert.NotEqual(a, b);
        Assert.DoesNotContain("34ABC123", a);
        Assert.True(a.Length <= 32);
        Assert.Equal(a, Anonymizer.Erase(a)); // belirteç yeniden üretilmez
    }

    [Fact]
    public void Delete_kipinde_anonimlestirme_plakayi_siler()
    {
        var deleting = new PlateAnonymizer(TestDb.TestHmacKey, PlateAnonymizationMode.Delete);
        var a = deleting.Anonymize("34ABC123");
        Assert.StartsWith(PlateHelper.TokenPrefix, a);
        Assert.NotEqual(a, deleting.Anonymize("34ABC123"));
    }

    [Fact]
    public void Eski_ozet_yeniden_islenince_rastgele_belirtece_doner()
    {
        var legacy = LegacySha256("34ABC123");
        var result = Anonymizer.Pseudonymize(legacy);
        Assert.StartsWith(PlateHelper.TokenPrefix, result);
    }

    [Fact]
    public void Kisa_anahtar_reddedilir()
    {
        Assert.Throws<ArgumentException>(() => new PlateAnonymizer(Encoding.UTF8.GetBytes("kisa")));
        Assert.Throws<InvalidOperationException>(() => PlateAnonymizer.FromOptions(new PrivacyOptions { PlateHmacKey = "kisa-anahtar" }));
    }

    [Fact]
    public void Anahtar_yoksa_gecici_anahtar_uretilir()
    {
        var a = PlateAnonymizer.FromOptions(new PrivacyOptions());
        var b = PlateAnonymizer.FromOptions(new PrivacyOptions());
        Assert.True(a.KeyIsEphemeral);
        Assert.NotEqual(a.Pseudonymize("34ABC123"), b.Pseudonymize("34ABC123"));
    }

    [Fact]
    public void Base64_anahtar_desteklenir()
    {
        var key = Convert.ToBase64String(TestDb.TestHmacKey);
        var fromConfig = PlateAnonymizer.FromOptions(new PrivacyOptions { PlateHmacKey = "base64:" + key });
        Assert.False(fromConfig.KeyIsEphemeral);
        Assert.Equal(Anonymizer.Pseudonymize("06A1234"), fromConfig.Pseudonymize("06A1234"));
    }

    [Fact]
    public void Baglanti_anahtari_acik_plaka_ile_takma_adi_eslestirir()
    {
        var pseudonym = Anonymizer.Pseudonymize("34ABC123");
        Assert.Equal(pseudonym, Anonymizer.LinkKey("34ABC123"));
        Assert.Equal(pseudonym, Anonymizer.LinkKey(pseudonym));
    }

    [Theory]
    [InlineData("Araç #5 (34ABC123)", "Araç #5 (34 *** 23)")]
    [InlineData("GAZI: 34 ABC 123: Allowed - Hoş geldiniz.", "GAZI: 34 *** 23: Allowed - Hoş geldiniz.")]
    [InlineData("GAZI/B01 ← 06A1234 (önceki cep B02)", "GAZI/B01 ← 06 *** 34 (önceki cep B02)")]
    [InlineData("Ödeme #12, oturum #4, tutar 45,00 TL, kart **** 0008", "Ödeme #12, oturum #4, tutar 45,00 TL, kart **** 0008")]
    [InlineData("#1 Gündüz: 0-60 dk, 30 TL", "#1 Gündüz: 0-60 dk, 30 TL")]
    [InlineData("Araç #5 (34 *** 23)", "Araç #5 (34 *** 23)")]
    public void Metindeki_plakalar_maskelenir(string input, string expected)
    {
        Assert.Equal(expected, PlateHelper.MaskPlatesInText(input));
    }
}

/// <summary>Konu 3 / Adım 1: denetim kaydı, eski özet geçişi ve saklama görevi.</summary>
public class PrivacyRetentionTests : IDisposable
{
    private readonly TestDb _t = new();

    public void Dispose() => _t.Dispose();

    [Fact]
    public async Task Denetim_kaydina_acik_plaka_yazilmaz()
    {
        await _t.Audit.LogAsync("Manuel giriş", "GAZI: 34ABC123: Allowed - Hoş geldiniz.");
        await _t.Audit.LogAsync("Araç eklendi", $"Araç #1 ({PlateHelper.Mask("06A1234")})");

        var details = await _t.Db.AuditLogs.AsNoTracking().Select(a => a.Details!).ToListAsync();
        Assert.DoesNotContain(details, d => d.Contains("34ABC123") || d.Contains("06A1234"));
        Assert.Contains(details, d => d.Contains("34 *** 23"));
        Assert.Contains(details, d => d.Contains("06 *** 34"));
    }

    [Fact]
    public async Task Eski_ozetler_rastgele_belirtecle_degisir_ve_denetim_kayitlari_maskelenir()
    {
        _t.Db.ParkingSessions.AddRange(
            new ParkingSession { Plate = "HASH:AAAAAAAAAAAAAAAA", EntryTime = _t.Now.AddDays(-50), ExitTime = _t.Now.AddDays(-50), Status = SessionStatus.Completed },
            new ParkingSession { Plate = "HASH:AAAAAAAAAAAAAAAA", EntryTime = _t.Now.AddDays(-49), ExitTime = _t.Now.AddDays(-49), Status = SessionStatus.Completed },
            new ParkingSession { Plate = "HASH:BBBBBBBBBBBBBBBB", EntryTime = _t.Now.AddDays(-48), ExitTime = _t.Now.AddDays(-48), Status = SessionStatus.Completed });
        _t.Db.AuditLogs.Add(new AuditLog { Action = "Araç eklendi", Details = "Araç #3 (34ABC123)", CreatedAt = _t.Now.AddDays(-5) });
        await _t.Db.SaveChangesAsync();

        var result = await PrivacyMaintenance.MigrateLegacyAsync(_t.Db);
        Assert.Equal(3, result.TokenizedPlates);
        Assert.Equal(1, result.MaskedAuditLogs);

        var plates = await _t.Db.ParkingSessions.AsNoTracking().OrderBy(s => s.Id).Select(s => s.Plate).ToListAsync();
        Assert.All(plates, p => Assert.StartsWith(PlateHelper.TokenPrefix, p));
        Assert.Equal(plates[0], plates[1]);   // aynı eski değer → aynı belirteç (gruplama korunur)
        Assert.NotEqual(plates[0], plates[2]);
        Assert.Equal("Araç #3 (34 *** 23)", (await _t.Db.AuditLogs.AsNoTracking().SingleAsync()).Details);

        // Tekrar çalıştırmak hiçbir şeyi değiştirmez
        var again = await PrivacyMaintenance.MigrateLegacyAsync(_t.Db);
        Assert.Equal(0, again.Total);
    }

    [Fact]
    public async Task Saklama_gorevi_HMAC_kullanir_ve_anonim_degerlere_dokunmaz()
    {
        var token = PlateAnonymizer.NewToken();
        _t.Db.ParkingSessions.AddRange(
            new ParkingSession { Plate = "34ABC123", EntryTime = _t.Now.AddDays(-41), ExitTime = _t.Now.AddDays(-40), Status = SessionStatus.Completed },
            new ParkingSession { Plate = token, EntryTime = _t.Now.AddDays(-41), ExitTime = _t.Now.AddDays(-40), Status = SessionStatus.Completed });
        _t.Db.GateEvents.Add(new GateEvent { Plate = "34ABC123", CameraId = "giris-1", ImageBase64 = "abc", CreatedAt = _t.Now.AddDays(-41) });
        await _t.Db.SaveChangesAsync();

        await DataRetentionWorker.ApplyRetentionAsync(_t.Db, _t.Anonymizer, _t.Now);

        var expected = _t.Anonymizer.Pseudonymize("34ABC123");
        var plates = await _t.Db.ParkingSessions.AsNoTracking().Select(s => s.Plate).ToListAsync();
        Assert.Contains(expected, plates);
        Assert.Contains(token, plates);
        var ev = await _t.Db.GateEvents.AsNoTracking().SingleAsync();
        Assert.Equal(expected, ev.Plate);
        Assert.Null(ev.ImageBase64);
    }

    [Fact]
    public async Task Delete_kipinde_saklama_gorevi_plakayi_tamamen_siler()
    {
        var deleting = new PlateAnonymizer(TestDb.TestHmacKey, PlateAnonymizationMode.Delete);
        _t.Db.ParkingSessions.AddRange(
            new ParkingSession { Plate = "34ABC123", EntryTime = _t.Now.AddDays(-41), ExitTime = _t.Now.AddDays(-40), Status = SessionStatus.Completed },
            new ParkingSession { Plate = "34ABC123", EntryTime = _t.Now.AddDays(-39), ExitTime = _t.Now.AddDays(-38), Status = SessionStatus.Completed });
        await _t.Db.SaveChangesAsync();

        await DataRetentionWorker.ApplyRetentionAsync(_t.Db, deleting, _t.Now);

        var plates = await _t.Db.ParkingSessions.AsNoTracking().Select(s => s.Plate).ToListAsync();
        Assert.All(plates, p => Assert.StartsWith(PlateHelper.TokenPrefix, p));
        Assert.NotEqual(plates[0], plates[1]); // eşleştirilemez
    }
}

/// <summary>Konu 3 / Adım 2: kesin ayrık Laplace örnekleyici.</summary>
public class DiscreteLaplaceSamplerTests
{
    [Theory]
    [InlineData("1.0", 1L, 1L)]
    [InlineData("0.5", 1L, 2L)]
    [InlineData("0.1", 1L, 10L)]
    [InlineData("1.25", 5L, 4L)]
    [InlineData("5", 5L, 1L)]
    public void Ondalik_kesin_kesire_cevrilir(string value, long num, long den)
    {
        var d = decimal.Parse(value, System.Globalization.CultureInfo.InvariantCulture);
        Assert.Equal((num, den), DiscreteLaplaceSampler.ToRational(d));
    }

    [Theory]
    [InlineData("1.0", 2, 2L, 1L)]   // b = 2/1 = 2
    [InlineData("0.5", 2, 4L, 1L)]   // b = 4
    [InlineData("0.1", 2, 20L, 1L)]  // b = 20
    [InlineData("2", 2, 2L, 2L)]     // b = 2/2 (sadeleştirme örnekleyicide yapılır)
    public void Olcek_k_bolu_epsilon(string eps, int k, long num, long den)
    {
        var e = decimal.Parse(eps, System.Globalization.CultureInfo.InvariantCulture);
        Assert.Equal((num, den), DiscreteLaplaceSampler.ScaleFor(e, k));
    }

    [Fact]
    public void Ornekler_beklenen_dagilima_uyar()
    {
        // b = 2 (k = 2, ε = 1): beklenen ortalama mutlak hata ≈ 1,92 araç, ortalama 0, P(0) ≈ 0,245
        var sampler = new DiscreteLaplaceSampler();
        const int n = 40_000;
        var samples = Enumerable.Range(0, n).Select(_ => sampler.Sample(2, 1)).ToArray();
        var mae = samples.Average(x => Math.Abs((double)x));
        var mean = samples.Average(x => (double)x);
        var p0 = samples.Count(x => x == 0) / (double)n;

        Assert.InRange(mae, 1.92 - 0.08, 1.92 + 0.08);
        Assert.InRange(mean, -0.08, 0.08);
        Assert.InRange(p0, 0.245 - 0.015, 0.245 + 0.015);
        Assert.Equal(1.919, DiscreteLaplaceSampler.ExpectedAbsoluteError(2), 3);
    }

    [Fact]
    public void Kesirli_olcek_dogru_calisir()
    {
        // b = 2000/1000 = 2 → sadeleşir, aynı dağılım
        var sampler = new DiscreteLaplaceSampler();
        var mae = Enumerable.Range(0, 20_000).Average(_ => Math.Abs((double)sampler.Sample(2000, 1000)));
        Assert.InRange(mae, 1.92 - 0.1, 1.92 + 0.1);
    }

    [Fact]
    public void Gecersiz_ayarlar_reddedilir()
    {
        Assert.Throws<InvalidOperationException>(() => new DifferentialPrivacyOptions { Epsilon = 0m }.Validate());
        Assert.Throws<InvalidOperationException>(() => new DifferentialPrivacyOptions { ContributionBound = 0 }.Validate());
        Assert.Throws<InvalidOperationException>(() => new DifferentialPrivacyOptions { Epsilon = 0.1234567m }.Validate());
        new DifferentialPrivacyOptions().Validate();
    }
}

/// <summary>Konu 3 / Adım 2: katkı sınırı ve yayın.</summary>
public class DpReleaseTests : IDisposable
{
    private readonly TestDb _t = new();

    public void Dispose() => _t.Dispose();

    private sealed class ZeroNoise : IDiscreteNoise
    {
        public long Sample(long scaleNumerator, long scaleDenominator) => 0;
    }

    private sealed class ConstantNoise(long value) : IDiscreteNoise
    {
        public long Sample(long scaleNumerator, long scaleDenominator) => value;
    }

    private DpReleaseService Service(IDiscreteNoise noise, int k = 2) =>
        new(_t.Db, _t.Anonymizer,
            Options.Create(new DifferentialPrivacyOptions { Epsilon = 1.0m, ContributionBound = k, BackfillDays = 30 }),
            _t.Clock, NullLogger<DpReleaseService>.Instance, noise);

    /// <summary>Test saati 2026-11-25 08:00 UTC = 11:00 TR; tamamlanmış son gün 2026-11-24.</summary>
    private static readonly DateTime Yesterday = new(2026, 11, 24);

    private DateTime LocalToUtc(int hour, int minute = 0) => TurkeyTime.ToUtc(Yesterday.AddHours(hour).AddMinutes(minute));

    private async Task<int> LotIdAsync(string code) => (await _t.Db.ParkingLots.SingleAsync(l => l.Code == code)).Id;

    [Fact]
    public async Task Ayni_gunde_ikinci_giris_sirasi_kaydedilir()
    {
        var first = await _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, "34ABC123", 0.95, true, false));
        _t.Clock.Advance(TimeSpan.FromMinutes(5));
        await _t.Gate.ProcessAsync(new GateInput("cikis-1", GateType.Exit, "34ABC123", 0.95, true, false));
        _t.Clock.Advance(TimeSpan.FromMinutes(5));
        var second = await _t.Gate.ProcessAsync(new GateInput("giris-1", GateType.Entry, "34ABC123", 0.95, true, false));

        var ranks = await _t.Db.ParkingSessions.AsNoTracking().OrderBy(s => s.Id).Select(s => s.DailyEntryRank).ToListAsync();
        Assert.Equal(GateDecision.Allowed, first.Decision);
        Assert.Equal(GateDecision.Allowed, second.Decision);
        Assert.Equal(new[] { 1, 2 }, ranks);
    }

    [Fact]
    public void Katki_siniri_arac_basina_k_giris_sayar()
    {
        var sessions = Enumerable.Range(1, 5)
            .Select(i => new ParkingSession { Id = i, Plate = "34ABC123", EntryTime = Yesterday.AddHours(i), DailyEntryRank = i })
            .Append(new ParkingSession { Id = 9, Plate = "06A1234", EntryTime = Yesterday, DailyEntryRank = 1 })
            .ToList();

        var counted = DpContribution.BoundContributions(sessions, 2, _t.Anonymizer);
        Assert.Equal(3, counted.Count);
        Assert.Equal(2, counted.Count(s => s.Plate == "34ABC123"));
    }

    [Fact]
    public void Eksik_siralar_acik_ve_takma_adli_kayitlari_birlikte_sayar()
    {
        var sessions = new List<ParkingSession>
        {
            new() { Id = 1, Plate = "34ABC123", EntryTime = Yesterday.AddHours(8) },
            new() { Id = 2, Plate = _t.Anonymizer.Pseudonymize("34ABC123"), EntryTime = Yesterday.AddHours(9) },
            new() { Id = 3, Plate = "34ABC123", EntryTime = Yesterday.AddHours(10), DailyEntryRank = 1 }
        };

        DpContribution.AssignMissingRanks(sessions, _t.Anonymizer);

        // Mevcut sıra 1 korunur; diğerleri 2 ve 3 olur (aynı araç, aynı sıra iki kez verilmez)
        Assert.Equal(new[] { 2, 3, 1 }, sessions.Select(s => s.DailyEntryRank).ToArray());
        Assert.Equal(2, DpContribution.BoundContributions(sessions, 2, _t.Anonymizer).Count);
    }

    [Fact]
    public async Task Yayin_sinirlanmis_gercek_sayimi_tum_otopark_ve_saatler_icin_uretir()
    {
        var gazi = await LotIdAsync("GAZI");
        // Bir araç dün 5 kez girdi (sıra bilgisi yok → yayında tamamlanır), biri 1 kez
        for (var i = 0; i < 5; i++)
            _t.Db.ParkingSessions.Add(new ParkingSession
            {
                Plate = "34ABC123", LotId = gazi, EntryTime = LocalToUtc(8 + i), ExitTime = LocalToUtc(8 + i, 30),
                Status = SessionStatus.Completed
            });
        _t.Db.ParkingSessions.Add(new ParkingSession
        {
            Plate = "06A1234", LotId = gazi, EntryTime = LocalToUtc(8, 15), ExitTime = LocalToUtc(9), Status = SessionStatus.Completed
        });
        await _t.Db.SaveChangesAsync();

        var result = await Service(new ZeroNoise()).PublishPendingAsync();
        Assert.Equal(1, result.PublishedDays);
        Assert.Equal("2026-11-24", Assert.Single(result.Dates));

        var lotCount = await _t.Db.ParkingLots.CountAsync();
        var rows = await _t.Db.DpReleases.AsNoTracking().Where(r => r.LocalDate == "2026-11-24").ToListAsync();
        Assert.Equal(lotCount, rows.Count); // veri olmayan otoparklar da yayımlanır (yapı veriden bağımsız)

        var gaziHours = JsonSerializer.Deserialize<long[]>(rows.Single(r => r.LotId == gazi).NoisyHourlyJson)!;
        Assert.Equal(24, gaziHours.Length);
        Assert.Equal(2, gaziHours[8]);   // 34ABC123 (1. giriş) + 06A1234
        Assert.Equal(1, gaziHours[9]);   // 34ABC123 (2. giriş)
        Assert.Equal(0, gaziHours[10]);  // 3., 4., 5. girişler katkı sınırı nedeniyle sayılmaz
        Assert.Equal(3, gaziHours.Sum());
        Assert.All(rows, r =>
        {
            Assert.Equal(1.0, r.Epsilon);
            Assert.Equal(2, r.ContributionBound);
            Assert.Equal(2.0, r.NoiseScale);
            Assert.DoesNotContain("34ABC123", r.NoisyHourlyJson);
        });
        Assert.Single(rows.Select(r => r.ReleaseBatch).Distinct());
    }

    [Fact]
    public async Task Yayin_bir_kez_uretilir_ve_tekrar_gurultu_eklenmez()
    {
        var gazi = await LotIdAsync("GAZI");
        _t.Db.ParkingSessions.Add(new ParkingSession { Plate = "34ABC123", LotId = gazi, EntryTime = LocalToUtc(10), Status = SessionStatus.Completed, ExitTime = LocalToUtc(11) });
        await _t.Db.SaveChangesAsync();

        await Service(new ConstantNoise(3)).PublishPendingAsync();
        var before = await _t.Db.DpReleases.AsNoTracking().OrderBy(r => r.Id).Select(r => r.NoisyHourlyJson).ToListAsync();

        var again = await Service(new ConstantNoise(-7)).PublishPendingAsync();
        Assert.Equal(0, again.PublishedDays);
        Assert.False(await Service(new ConstantNoise(-7)).PublishDayAsync(Yesterday));
        var after = await _t.Db.DpReleases.AsNoTracking().OrderBy(r => r.Id).Select(r => r.NoisyHourlyJson).ToListAsync();
        Assert.Equal(before, after);
    }

    [Fact]
    public async Task Bitmemis_gun_yayimlanmaz()
    {
        var gazi = await LotIdAsync("GAZI");
        _t.Db.ParkingSessions.Add(new ParkingSession { Plate = "34ABC123", LotId = gazi, EntryTime = _t.Now.AddHours(-1), Status = SessionStatus.Active });
        await _t.Db.SaveChangesAsync();

        Assert.False(await Service(new ZeroNoise()).PublishDayAsync(TurkeyTime.ToLocal(_t.Now).Date));
        await Service(new ZeroNoise()).PublishPendingAsync();
        Assert.False(await _t.Db.DpReleases.AnyAsync(r => r.LocalDate == "2026-11-25"));
    }

    [Fact]
    public async Task Acik_veri_gurultulu_ve_kirpilmis_degerleri_doner()
    {
        var gazi = await LotIdAsync("GAZI");
        _t.Db.ParkingSessions.Add(new ParkingSession { Plate = "34ABC123", LotId = gazi, EntryTime = LocalToUtc(10), Status = SessionStatus.Completed, ExitTime = LocalToUtc(11) });
        await _t.Db.SaveChangesAsync();
        await Service(new ConstantNoise(-2)).PublishPendingAsync();

        var response = await Service(new ZeroNoise()).GetPublishedAsync("gazi", Yesterday, Yesterday);
        var item = Assert.Single(response.Items);
        Assert.Equal("GAZI", item.LotCode);
        Assert.Equal(-1, item.NoisyCounts[10]); // 1 + (−2): yansız değer korunur
        Assert.Equal(0, item.Counts[10]);       // gösterim için 0'ın altı kırpılır
        Assert.Equal(-2, item.NoisyCounts[0]);
        Assert.Equal(24, item.Counts.Length);
        Assert.All(item.Counts, c => Assert.True(c >= 0));
    }

    [Fact]
    public async Task Yayin_anonimlestirmeden_sonra_da_katki_sinirini_korur()
    {
        // Girişte sıra yazılır; plaka sonra silinse (rastgele belirteç) bile sıra korunur ve sınır uygulanır.
        var gazi = await LotIdAsync("GAZI");
        for (var i = 0; i < 4; i++)
            _t.Db.ParkingSessions.Add(new ParkingSession
            {
                Plate = _t.Anonymizer.Erase("34ABC123"), LotId = gazi, EntryTime = LocalToUtc(12 + i), DailyEntryRank = i + 1,
                Status = SessionStatus.Completed, ExitTime = LocalToUtc(12 + i, 20)
            });
        await _t.Db.SaveChangesAsync();

        await Service(new ZeroNoise()).PublishPendingAsync();
        var row = await _t.Db.DpReleases.AsNoTracking().SingleAsync(r => r.LotId == gazi && r.LocalDate == "2026-11-24");
        Assert.Equal(2, JsonSerializer.Deserialize<long[]>(row.NoisyHourlyJson)!.Sum());
    }
}

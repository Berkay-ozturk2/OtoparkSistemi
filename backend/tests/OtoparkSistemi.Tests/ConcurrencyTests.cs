using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>
/// Aynı anda gelen istekler çift kayıt / çift tahsilat oluşturmamalı. Her istek kendi DbContext'ini (kendi bağlantısını)
/// kullansın diye bellek içi değil, dosya tabanlı SQLite kullanılır.
/// </summary>
public sealed class ConcurrencyTests : IDisposable
{
    private const int Parallel = 8;
    private readonly string _path = Path.Combine(Path.GetTempPath(), $"otopark-test-{Guid.NewGuid():N}.db");
    private readonly ManualTimeProvider _clock = new(new DateTimeOffset(2026, 11, 25, 8, 0, 0, TimeSpan.Zero));
    private static readonly CardDto Card = new("Test", "5528790000000008", "12", "30", "123");

    public ConcurrencyTests()
    {
        using var db = NewDb();
        db.Database.EnsureCreated();
        DbSeeder.SeedAsync(db).GetAwaiter().GetResult();
    }

    private DateTime Now => _clock.GetUtcNow().UtcDateTime;

    private AppDbContext NewDb() => new(new DbContextOptionsBuilder<AppDbContext>()
        .UseSqlite($"Data Source={_path};Pooling=False").Options);

    /// <summary>İşlemi aynı anda N kez başlatır; iş kuralı reddi (AppException) null döner, diğer hatalar testi düşürür.</summary>
    private async Task<List<T>> RaceAsync<T>(Func<AppDbContext, int, Task<T>> action) where T : class
    {
        using var barrier = new Barrier(Parallel);
        var results = await Task.WhenAll(Enumerable.Range(0, Parallel).Select(i => Task.Factory.StartNew(async () =>
        {
            await using var db = NewDb();
            await db.Settings.AsNoTracking().FirstAsync(); // bağlam ve model hazır olsun, yarış yalnızca işlemde kalsın
            barrier.SignalAndWait();
            try { return await action(db, i); }
            catch (AppException) { return null; }
        }, TaskCreationOptions.LongRunning).Unwrap()));
        return results.OfType<T>().ToList();
    }

    private GateService Gate(AppDbContext db) => new(db, new ParkingService(db, _clock), new NullRealtimeNotifier(), _clock);

    private ReservationService Reservations(AppDbContext db) =>
        new(db, new ParkingService(db, _clock), new MockPaymentProvider(_clock), _clock);

    private PaymentService Payments(AppDbContext db) =>
        new(db, new ParkingService(db, _clock), new MockPaymentProvider(_clock), new AuditService(db, new HttpContextAccessor(), _clock), _clock);

    private static GateInput Manual(GateType gate, string plate) => new(null, gate, plate, 1d, true, IsManual: true);

    [Fact]
    public async Task Ayni_plaka_ayni_anda_bir_kez_girer()
    {
        var results = await RaceAsync((db, _) => Gate(db).ProcessAsync(Manual(GateType.Entry, "34RAC001")));

        Assert.Equal(1, results.Count(r => r.Decision == GateDecision.Allowed));
        await using var check = NewDb();
        Assert.Equal(1, await check.ParkingSessions.CountAsync(s => s.Plate == "34RAC001"));
    }

    [Fact]
    public async Task Ayni_cep_ayni_aralikta_bir_kez_ayrilir()
    {
        var (_, zone, slot) = await FirstSlotAsync();
        await using var setup = NewDb();
        var users = Enumerable.Range(0, Parallel)
            .Select(i => new User { FullName = $"Sürücü {i}", Email = $"yaris{i}@test.co", Role = UserRole.Driver, CreatedAt = Now }).ToList();
        setup.Users.AddRange(users);
        await setup.SaveChangesAsync();
        var results = await RaceAsync((db, i) => Reservations(db).CreateAsync(users[i].Id,
            new CreateReservationRequest($"34RZV{100 + i}", LotDefaults.DefaultLotCode, zone, SlotType.Standard, Now.AddHours(5), Now.AddHours(7), slot)));

        Assert.Single(results);
    }

    [Fact]
    public async Task Bir_hesap_ayni_anda_istek_gonderse_de_tek_odenmemis_yer_tutar()
    {
        var (userId, zone, _) = await FirstSlotAsync();
        var results = await RaceAsync((db, i) => Reservations(db).CreateAsync(userId,
            new CreateReservationRequest($"34RZV{100 + i}", LotDefaults.DefaultLotCode, zone, SlotType.Standard, Now.AddHours(5), Now.AddHours(7))));

        Assert.Single(results);
    }

    [Fact]
    public async Task Rezervasyon_bir_kez_tahsil_edilir()
    {
        var (userId, zone, slot) = await FirstSlotAsync();
        await using var setup = NewDb();
        var reservation = await Reservations(setup).CreateAsync(userId,
            new CreateReservationRequest("34RZV100", LotDefaults.DefaultLotCode, zone, SlotType.Standard, Now.AddHours(5), Now.AddHours(7), slot));

        var results = await RaceAsync((db, _) => Payments(db).PayAsync(new PayRequest(null, reservation.Id, Card)));

        Assert.Single(results);
        Assert.Equal(1, await setup.Payments.CountAsync(p => p.ReservationId == reservation.Id && p.Status == PaymentStatus.Success));
    }

    [Fact]
    public async Task Abonelik_bir_kez_tahsil_edilir()
    {
        await using var setup = NewDb();
        var sub = new Subscription
        {
            Plate = "34ABN001", HolderName = "Test", LotId = (await setup.ParkingLots.FirstAsync()).Id, Price = 1500m,
            Status = SubscriptionStatus.Active, StartDate = Now.Date, EndDate = Now.Date.AddMonths(1), CreatedAt = Now
        };
        setup.Subscriptions.Add(sub);
        await setup.SaveChangesAsync();

        var results = await RaceAsync((db, _) => Payments(db).PayAsync(new PayRequest(null, null, Card, sub.Id)));

        Assert.Single(results);
        Assert.Equal(1500m, (await setup.Payments.Where(p => p.SubscriptionId == sub.Id).ToListAsync()).Sum(p => p.Amount));
    }

    [Fact]
    public async Task Nakit_odeme_cift_tiklamada_bir_kez_alinir()
    {
        await using var setup = NewDb();
        var entry = await Gate(setup).ProcessAsync(Manual(GateType.Entry, "34NKT001"));
        _clock.Advance(TimeSpan.FromHours(3));

        var results = await RaceAsync((db, _) => Payments(db).CashPaymentAsync(entry.SessionId!.Value, "gorevli@test"));

        var paid = Assert.Single(results);
        await using var check = NewDb();
        Assert.Equal(paid.Amount, (await check.ParkingSessions.FirstAsync(s => s.Id == entry.SessionId)).PaidAmount);
    }

    [Fact]
    public async Task Veritabani_ikinci_acik_oturumu_kabul_etmez()
    {
        await using var db = NewDb();
        db.ParkingSessions.Add(new ParkingSession { Plate = "34TEK001", EntryTime = Now });
        db.ParkingSessions.Add(new ParkingSession { Plate = "34TEK001", EntryTime = Now, Status = SessionStatus.Completed });
        await db.SaveChangesAsync();
        db.ParkingSessions.Add(new ParkingSession { Plate = "34TEK001", EntryTime = Now });
        await Assert.ThrowsAsync<DbUpdateException>(() => db.SaveChangesAsync());
    }

    [Fact]
    public async Task Eski_veritabaninda_cift_kayit_varsa_acilis_bozulmaz_ve_kayit_silinmez()
    {
        await using var db = NewDb();
        await db.Database.ExecuteSqlRawAsync($"DROP INDEX \"{SchemaGuard.ActiveSessionIndex}\"");
        for (var i = 0; i < 2; i++) db.ParkingSessions.Add(new ParkingSession { Plate = "34ESK001", EntryTime = Now });
        await db.SaveChangesAsync();

        await SchemaGuard.CreateMissingUniqueIndexesAsync(db, NullLogger.Instance);
        Assert.Equal(2, await db.ParkingSessions.CountAsync(s => s.Plate == "34ESK001"));

        // Çift kayıt kapatılınca sonraki açılışta indeks kurulur
        (await db.ParkingSessions.FirstAsync(s => s.Plate == "34ESK001")).Status = SessionStatus.Completed;
        await db.SaveChangesAsync();
        await SchemaGuard.CreateMissingUniqueIndexesAsync(db, NullLogger.Instance);
        db.ParkingSessions.Add(new ParkingSession { Plate = "34ESK001", EntryTime = Now });
        await Assert.ThrowsAsync<DbUpdateException>(() => db.SaveChangesAsync());
    }

    private async Task<(int UserId, string Zone, string Slot)> FirstSlotAsync()
    {
        await using var db = NewDb();
        var user = await db.Users.FirstAsync(u => u.Role == UserRole.Driver);
        var slot = await db.ParkingSlots.Include(s => s.Zone).ThenInclude(z => z!.Lot)
            .Where(s => s.Zone!.Lot!.Code == LotDefaults.DefaultLotCode && s.IsActive && s.Type == SlotType.Standard)
            .OrderBy(s => s.Id).FirstAsync();
        return (user.Id, slot.Zone!.Code, slot.Code);
    }

    public void Dispose()
    {
        foreach (var suffix in new[] { "", "-wal", "-shm" }) File.Delete(_path + suffix);
    }
}

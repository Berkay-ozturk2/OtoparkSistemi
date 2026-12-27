using Microsoft.AspNetCore.Http;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Elle ilerletilebilen saat.</summary>
public sealed class ManualTimeProvider(DateTimeOffset start) : TimeProvider
{
    private DateTimeOffset _now = start;

    public override DateTimeOffset GetUtcNow() => _now;

    public void Advance(TimeSpan by) => _now = _now.Add(by);
}

/// <summary>Göndermek yerine listeye yazan e-posta kuyruğu.</summary>
public sealed class RecordingEmailQueue : IEmailQueue
{
    public List<EmailMessage> Sent { get; } = [];

    public bool Enabled { get; set; } = true;

    public void Enqueue(EmailMessage message) => Sent.Add(message);
}

/// <summary>SQLite bellek içi veritabanı + seed verisi + servisler.</summary>
public sealed class TestDb : IDisposable
{
    private readonly SqliteConnection _connection;

    public AppDbContext Db { get; }
    public ManualTimeProvider Clock { get; }
    public ParkingService Parking { get; }
    public GateService Gate { get; }
    public PaymentService Payments { get; }
    public ReservationService Reservations { get; }
    public PermitService Permits { get; }
    public AuditService Audit { get; }
    public RecordingEmailQueue EmailQueue { get; } = new();
    public EmailNotifier Emails { get; }

    /// <summary>Testlere özel sabit HMAC anahtarı (gerçek ortamda anahtar depoda tutulmaz).</summary>
    public static readonly byte[] TestHmacKey = System.Text.Encoding.UTF8.GetBytes("test-anahtari-0123456789-abcdefghijklmnop");

    public PlateAnonymizer Anonymizer { get; } = new(TestHmacKey);

    public TestDb()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();

        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(_connection)
            .Options;
        Db = new AppDbContext(options);
        Db.Database.EnsureCreated();
        DbSeeder.SeedAsync(Db).GetAwaiter().GetResult();

        Clock = new ManualTimeProvider(new DateTimeOffset(2026, 11, 25, 8, 0, 0, TimeSpan.Zero));
        Parking = new ParkingService(Db, Clock);
        Gate = new GateService(Db, Parking, new NullRealtimeNotifier(), Clock);
        var audit = new AuditService(Db, new HttpContextAccessor(), Clock);
        Audit = audit;
        var provider = new MockPaymentProvider(Clock);
        Emails = new EmailNotifier(Db, EmailQueue, NullLogger<EmailNotifier>.Instance);
        Payments = new PaymentService(Db, Parking, provider, audit, Emails, Clock);
        Reservations = new ReservationService(Db, Parking, provider, Emails, Clock);
        Permits = new PermitService(Db, new NullRealtimeNotifier(), Emails, Clock);
    }

    public DateTime Now => Clock.GetUtcNow().UtcDateTime;

    public void Dispose()
    {
        Db.Dispose();
        _connection.Dispose();
    }
}

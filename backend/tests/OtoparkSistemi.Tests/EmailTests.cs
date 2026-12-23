using System.Net;
using System.Text.Json;
using Microsoft.Extensions.Logging.Abstractions;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

public class EmailTests : IDisposable
{
    private readonly TestDb _t = new();
    private readonly SubscriptionService _subscriptions;
    private readonly User _driver;
    private const string Plate = "06ABC123";
    private static readonly EmailOptions Options = new() { ApiKey = "test-anahtari", FromAddress = "otopark@example.com" };

    public EmailTests()
    {
        _subscriptions = new SubscriptionService(_t.Db, new SubscriptionPricing(), _t.Emails, _t.Clock);
        _driver = _t.Db.Users.First(u => u.Role == UserRole.Driver);
        _driver.Email = "surucu@example.com";
        _driver.FullName = "Ayşe <b>Yılmaz</b>";
        _t.Db.SaveChanges();
    }

    public void Dispose() => _t.Dispose();

    private EmailMessage Single() => Assert.Single(_t.EmailQueue.Sent);

    private Task<ReservationDto> ReserveAsync() => _t.Reservations.CreateAsync(_driver.Id,
        new CreateReservationRequest(Plate, "GAZI", "B", null, _t.Now.AddHours(2), _t.Now.AddHours(4)));

    private Task<PaymentResultDto> PayAsync(int reservationId, string card = "5528790000000008") =>
        _t.Payments.PayAsync(new PayRequest(null, reservationId, new CardDto("Test Kullanıcı", card, "12", "2030", "123")));

    private Task<SubscriptionDto> ApplyAsync() => _subscriptions.CreateAsync(_driver.Id,
        new CreateSubscriptionRequest(Plate, "GAZI", SubscriptionPlan.Monthly, "Ayşe Yılmaz", null, null));

    [Fact]
    public async Task Reservation_is_confirmed_by_email_only_after_payment()
    {
        var reservation = await ReserveAsync();
        Assert.Empty(_t.EmailQueue.Sent);

        await PayAsync(reservation.Id);

        var mail = Single();
        Assert.Equal("surucu@example.com", mail.ToAddress);
        Assert.Equal("Rezervasyonunuz onaylandı", mail.Subject);
        // 08:00 UTC + 2 saat = Türkiye saatiyle 13:00
        Assert.Contains("25.11.2026 13:00", mail.Html);
        Assert.Contains(reservation.SlotCode!, mail.Html);
        // Plaka maskeli, kullanıcı adı HTML olarak çalışmaz
        Assert.Contains("06 *** 23", mail.Html);
        Assert.DoesNotContain("06 ABC 123", mail.Html);
        Assert.DoesNotContain(Plate, mail.Html);
        Assert.DoesNotContain("<b>", mail.Html);
    }

    [Fact]
    public async Task Failed_payment_sends_no_email()
    {
        var reservation = await ReserveAsync();
        var result = await PayAsync(reservation.Id, "1234567812345678");
        Assert.NotEqual(PaymentStatus.Success, result.Status);
        Assert.Empty(_t.EmailQueue.Sent);
    }

    [Fact]
    public async Task Cancellation_email_states_whether_money_is_refunded()
    {
        var refunded = await ReserveAsync();
        await PayAsync(refunded.Id);
        _t.EmailQueue.Sent.Clear();
        await _t.Reservations.CancelAsync(_driver.Id, refunded.Id);
        Assert.Equal("Rezervasyonunuz iptal edildi", Single().Subject);
        Assert.Contains("iade edildi", Single().Html);

        var late = await ReserveAsync();
        await PayAsync(late.Id);
        _t.Clock.Advance(TimeSpan.FromHours(3));
        _t.EmailQueue.Sent.Clear();
        await _t.Reservations.CancelAsync(_driver.Id, late.Id);
        Assert.Contains(WebUtility.HtmlEncode("iadesi yapılmadı"), Single().Html);
    }

    [Fact]
    public async Task Subscription_result_is_emailed_once()
    {
        var rejected = await ApplyAsync();
        Assert.Empty(_t.EmailQueue.Sent);
        await _subscriptions.AdminUpdateAsync(rejected.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Rejected, "Belge eksik"), "admin");
        Assert.Equal("Abonelik başvurunuz reddedildi", Single().Subject);
        Assert.Contains("Belge eksik", Single().Html);

        _t.EmailQueue.Sent.Clear();
        var approved = await ApplyAsync();
        await _subscriptions.AdminUpdateAsync(approved.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Active, null), "admin");
        Assert.Equal("Abonelik başvurunuz onaylandı", Single().Subject);
        // Yalnızca not değişince yeni e-posta gitmez
        await _subscriptions.AdminUpdateAsync(approved.Id, new UpdateSubscriptionRequest(null, "Not"), "admin");
        Single();
    }

    [Theory]
    [InlineData(PermitStatus.Approved, "İzin başvurunuz onaylandı")]
    [InlineData(PermitStatus.Rejected, "İzin başvurunuz reddedildi")]
    public async Task Permit_result_email_contains_no_health_information(PermitStatus status, string subject)
    {
        var permit = await _t.Permits.CreateAsync(_driver.Id, new CreatePermitRequest(Plate, "Ayşe Yılmaz", "EK-1"));
        await _t.Permits.AdminUpdateAsync(permit.Id, new UpdatePermitRequest(status, null, "Rapor notu"), "admin");

        var mail = Single();
        Assert.Equal(subject, mail.Subject);
        var text = WebUtility.HtmlDecode(mail.Html);
        Assert.DoesNotContain("engelli", text, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("Rapor notu", text);
        Assert.DoesNotContain("EK-1", text);
    }

    [Fact]
    public async Task Seed_accounts_and_disabled_email_send_nothing()
    {
        _driver.Email = "surucu@otopark.local";
        await _t.Db.SaveChangesAsync();
        await PayAsync((await ReserveAsync()).Id);
        Assert.Empty(_t.EmailQueue.Sent);

        Assert.False(new EmailOptions().Enabled);
        var queue = new EmailQueue(new EmailOptions(), NullLogger<EmailQueue>.Instance);
        queue.Enqueue(new EmailMessage("a@example.com", "A", "Konu", "<p></p>"));
        Assert.False(queue.Reader.TryRead(out _));
    }

    // ---------------- Brevo ----------------

    private sealed class FakeHttp(params HttpStatusCode[] responses) : HttpMessageHandler, IHttpClientFactory
    {
        public List<string> Bodies { get; } = [];
        public HttpRequestMessage? Last { get; private set; }

        public HttpClient CreateClient(string name) => new(this, disposeHandler: false);

        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
        {
            Last = request;
            Bodies.Add(await request.Content!.ReadAsStringAsync(ct));
            return new HttpResponseMessage(responses[Math.Min(Bodies.Count, responses.Length) - 1]);
        }
    }

    private static Task<bool> SendAsync(FakeHttp http) =>
        new BrevoEmailSender(http, Options, NullLogger<BrevoEmailSender>.Instance) { RetryDelay = TimeSpan.Zero }
            .SendAsync(new EmailMessage("surucu@example.com", "Ayşe", "Konu", "<p>İçerik</p>"));

    [Fact]
    public async Task Brevo_request_has_expected_shape()
    {
        var http = new FakeHttp(HttpStatusCode.Created);
        Assert.True(await SendAsync(http));

        Assert.Equal(BrevoEmailSender.Endpoint, http.Last!.RequestUri!.ToString());
        Assert.Equal("test-anahtari", http.Last.Headers.GetValues("api-key").Single());
        var json = JsonDocument.Parse(http.Bodies.Single()).RootElement;
        Assert.Equal("otopark@example.com", json.GetProperty("sender").GetProperty("email").GetString());
        Assert.Equal("surucu@example.com", json.GetProperty("to")[0].GetProperty("email").GetString());
        Assert.Equal("Konu", json.GetProperty("subject").GetString());
        Assert.Equal("<p>İçerik</p>", json.GetProperty("htmlContent").GetString());
    }

    [Fact]
    public async Task Brevo_retries_temporary_errors_but_not_rejections()
    {
        var temporary = new FakeHttp(HttpStatusCode.ServiceUnavailable, HttpStatusCode.Created);
        Assert.True(await SendAsync(temporary));
        Assert.Equal(2, temporary.Bodies.Count);

        var down = new FakeHttp(HttpStatusCode.ServiceUnavailable);
        Assert.False(await SendAsync(down));
        Assert.Equal(BrevoEmailSender.MaxAttempts, down.Bodies.Count);

        var unauthorized = new FakeHttp(HttpStatusCode.Unauthorized);
        Assert.False(await SendAsync(unauthorized));
        Assert.Single(unauthorized.Bodies);
    }
}

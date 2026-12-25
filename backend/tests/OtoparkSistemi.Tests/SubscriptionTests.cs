using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

public class SubscriptionTests : IDisposable
{
    private readonly TestDb _t = new();
    private readonly SubscriptionService _svc;
    private readonly int _driverId;
    private const string Plate = "06ABC123";

    public SubscriptionTests()
    {
        _svc = new SubscriptionService(_t.Db, new SubscriptionPricing { MonthlyPrice = 1500m, YearlyPrice = 15000m },
            new MockPaymentProvider(_t.Clock), _t.Clock);
        var driver = _t.Db.Users.First(u => u.Role == UserRole.Driver);
        _driverId = driver.Id;
        if (!_t.Db.Vehicles.Any(v => v.UserId == _driverId && v.Plate == Plate))
        {
            _t.Db.Vehicles.Add(new Vehicle { UserId = _driverId, Plate = Plate, CreatedAt = _t.Now });
            _t.Db.SaveChanges();
        }
    }

    public void Dispose() => _t.Dispose();

    private CreateSubscriptionRequest Req(SubscriptionPlan? plan = SubscriptionPlan.Monthly, string plate = "06 abc 123",
        string? lot = "GAZI", string? name = "Örnek Sürücü", string? phone = "0532 111 22 33", DateTime? start = null) =>
        new(plate, lot, plan, name, phone, start);

    [Fact]
    public void Plans_show_yearly_saving()
    {
        var plans = _svc.GetPlans();
        Assert.Equal(2, plans.Count);
        var yearly = plans.Single(p => p.Plan == SubscriptionPlan.Yearly);
        Assert.Equal(1250m, yearly.MonthlyEquivalent);
        Assert.Equal(17, yearly.SavingPercent);
    }

    [Fact]
    public async Task Create_validates_input_with_clear_messages()
    {
        var noPlan = await Assert.ThrowsAsync<AppException>(() => _svc.CreateAsync(_driverId, Req(plan: null)));
        Assert.Contains("paket", noPlan.Message);

        var badPhone = await Assert.ThrowsAsync<AppException>(() => _svc.CreateAsync(_driverId, Req(phone: "123")));
        Assert.Contains("05XX", badPhone.Message);

        var past = await Assert.ThrowsAsync<AppException>(() => _svc.CreateAsync(_driverId, Req(start: _t.Now.AddDays(-2))));
        Assert.Contains("bugünden önce", past.Message);

        var notMine = await Assert.ThrowsAsync<AppException>(() => _svc.CreateAsync(_driverId, Req(plate: "34ZZZ999")));
        Assert.Contains("kayıtlı araç", notMine.Message);
    }

    [Fact]
    public async Task Create_then_approve_sets_dates_and_blocks_duplicates()
    {
        var created = await _svc.CreateAsync(_driverId, Req(SubscriptionPlan.Yearly));
        Assert.Equal(SubscriptionStatus.Pending, created.Status);
        Assert.Equal(15000m, created.Price);
        Assert.Equal("05321112233", created.Phone);

        var dup = await Assert.ThrowsAsync<AppException>(() => _svc.CreateAsync(_driverId, Req()));
        Assert.Equal(409, dup.StatusCode);

        var approved = await _svc.AdminUpdateAsync(created.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Active, null), "admin@otopark.local");
        Assert.Equal(SubscriptionStatus.Active, approved.Status);
        Assert.Equal(approved.StartDate.AddMonths(12), approved.EndDate);
        // Onay tek başına yetmez: ücret ödenince geçerli olur
        Assert.True(approved.AwaitingPayment);
        Assert.False(approved.IsCurrent);
        await PayAsync(created.Id);
        Assert.True((await _svc.GetMyAsync(_driverId)).Single().IsCurrent);

        // Devam eden abonelik varken aynı otoparkta yeni başvuru olmaz
        var again = await Assert.ThrowsAsync<AppException>(() => _svc.CreateAsync(_driverId, Req()));
        Assert.Equal(409, again.StatusCode);

        // Süre dolunca sona ermiş sayılır ve yeniden başvurulabilir
        _t.Clock.Advance(TimeSpan.FromDays(370));
        var mine = await _svc.GetMyAsync(_driverId);
        Assert.True(mine.Single().IsExpired);
        await _svc.CreateAsync(_driverId, Req());
    }

    [Fact]
    public async Task Reject_requires_reason_and_only_pending_can_be_withdrawn()
    {
        var created = await _svc.CreateAsync(_driverId, Req());
        var noReason = await Assert.ThrowsAsync<AppException>(() =>
            _svc.AdminUpdateAsync(created.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Rejected, " "), "admin"));
        Assert.Contains("gerekçe", noReason.Message);

        var rejected = await _svc.AdminUpdateAsync(created.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Rejected, "Ruhsat okunmuyor"), "admin");
        Assert.Equal(SubscriptionStatus.Rejected, rejected.Status);
        Assert.Equal("Ruhsat okunmuyor", rejected.Note);

        await Assert.ThrowsAsync<AppException>(() => _svc.CancelOwnAsync(_driverId, created.Id));

        var second = await _svc.CreateAsync(_driverId, Req());
        var withdrawn = await _svc.CancelOwnAsync(_driverId, second.Id);
        Assert.Equal(SubscriptionStatus.Cancelled, withdrawn.Status);
    }

    [Fact]
    public async Task Report_counts_approvals_by_month()
    {
        var a = await _svc.CreateAsync(_driverId, Req(SubscriptionPlan.Monthly));
        await _svc.AdminUpdateAsync(a.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Active, null), "admin");

        var other = new Vehicle { UserId = _driverId, Plate = "34KLM456", CreatedAt = _t.Now };
        _t.Db.Vehicles.Add(other);
        await _t.Db.SaveChangesAsync();
        var b = await _svc.CreateAsync(_driverId, Req(SubscriptionPlan.Yearly, plate: "34KLM456"));
        await _svc.AdminUpdateAsync(b.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Active, null), "admin");
        await _svc.CreateAsync(_driverId, Req(plate: "34KLM456", lot: _t.Db.ParkingLots.AsNoTracking().First(l => l.Code != "GAZI").Code));

        // Ödenmeden gelir yazılmaz
        Assert.Equal(0m, (await _svc.GetReportAsync(_t.Now.Year, null)).Revenue);
        await PayAsync(a.Id);
        await PayAsync(b.Id);

        var report = await _svc.GetReportAsync(_t.Now.Year, null);
        Assert.Equal(1, report.NewMonthly);
        Assert.Equal(1, report.NewYearly);
        Assert.Equal(16500m, report.Revenue);
        Assert.Equal(2, report.ActiveNow);
        Assert.Equal(1, report.Pending);
        Assert.Equal(0, report.ExpiringSoon);
        var month = report.Months.Single(m => m.Month == _t.Now.Month);
        Assert.Equal(16500m, month.Revenue);

        // 20 gün sonra aylık abonelik "yakında bitecek" listesine girer
        _t.Clock.Advance(TimeSpan.FromDays(20));
        Assert.Equal(1, (await _svc.GetReportAsync(null, null)).ExpiringSoon);
    }

    [Fact]
    public async Task Paid_subscriber_enters_and_leaves_without_fee()
    {
        await ApproveAsync(SubscriptionPlan.Monthly);
        // Ödenmemiş abonelik: 3 saat normal tarifeden ücretlidir ve çıkış açılmaz
        Assert.Equal(GateDecision.Allowed, (await GateAsync(GateType.Entry)).Decision);
        _t.Clock.Advance(TimeSpan.FromHours(3));
        Assert.Equal(GateDecision.Denied, (await GateAsync(GateType.Exit)).Decision);
        await _t.Payments.CashPaymentAsync(_t.Db.ParkingSessions.Single(s => s.Plate == Plate && s.Status == SessionStatus.Active).Id, null);
        Assert.Equal(GateDecision.Allowed, (await GateAsync(GateType.Exit)).Decision);

        await PayAsync((await _svc.GetMyAsync(_driverId)).Single().Id);
        var entry = await GateAsync(GateType.Entry);
        Assert.Contains("Aboneliğiniz geçerli", entry.Message);
        _t.Clock.Advance(TimeSpan.FromHours(3));
        var quote = await _t.Payments.QuoteAsync(Plate);
        Assert.Equal(0m, quote.Amount);
        Assert.True(quote.IsSubscriber);
        Assert.True((await _t.Parking.LocateAsync(Plate)).IsSubscriber);
        var exit = await GateAsync(GateType.Exit);
        Assert.Equal(GateDecision.Allowed, exit.Decision);
        Assert.Contains("Abone", exit.Message);
    }

    [Fact]
    public async Task Subscription_is_valid_only_in_its_own_lot_and_period()
    {
        await ApproveAsync(SubscriptionPlan.Monthly);
        await PayAsync((await _svc.GetMyAsync(_driverId)).Single().Id);

        // Başka otoparkta normal tarife
        await GateAsync(GateType.Entry, "AVM");
        _t.Clock.Advance(TimeSpan.FromHours(3));
        Assert.True((await _t.Payments.QuoteAsync(Plate)).Amount > 0m);
        await _t.Payments.CashPaymentAsync(_t.Db.ParkingSessions.Single(s => s.Plate == Plate && s.Status == SessionStatus.Active).Id, null);
        await GateAsync(GateType.Exit, "AVM");

        // Abonelik park sırasında biterse yalnızca sonraki süre ücretlenir
        var end = _t.Db.Subscriptions.Single().EndDate!.Value;
        _t.Clock.Advance(end - _t.Now - TimeSpan.FromHours(5));
        await GateAsync(GateType.Entry);
        _t.Clock.Advance(TimeSpan.FromHours(6));
        var ctx = await _t.Parking.GetFeeContextAsync();
        var expected = FeeCalculator.Calculate(TimeSpan.FromHours(1), ctx.Tariffs, ctx.Settings.FreeMinutes, ctx.Settings.DailyMaxFee);
        Assert.Equal(expected, (await _t.Payments.QuoteAsync(Plate)).Amount);
    }

    [Fact]
    public async Task Payment_is_reported_as_revenue_and_unpaid_approval_can_be_withdrawn()
    {
        await ApproveAsync(SubscriptionPlan.Yearly);
        var id = (await _svc.GetMyAsync(_driverId)).Single().Id;
        await PayAsync(id);
        await Assert.ThrowsAsync<AppException>(() => PayAsync(id)); // ikinci kez ödenmez
        await Assert.ThrowsAsync<AppException>(() => _svc.CancelOwnAsync(_driverId, id));

        var reports = new ReportService(_t.Db, _t.Clock);
        Assert.Equal(15000m, (await reports.GetRevenueAsync(_t.Now.AddDays(-1), _t.Now.AddDays(1), null, "GAZI")).Total);
        Assert.Equal(0m, (await reports.GetRevenueAsync(_t.Now.AddDays(-1), _t.Now.AddDays(1), null, "AVM")).Total);

        var other = await _svc.CreateAsync(_driverId, Req(lot: "AVM"));
        await _svc.AdminUpdateAsync(other.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Active, null), "admin");
        Assert.Equal(SubscriptionStatus.Cancelled, (await _svc.CancelOwnAsync(_driverId, other.Id)).Status);
    }

    [Fact]
    public async Task Late_payment_starts_the_period_on_payment_day()
    {
        await ApproveAsync(SubscriptionPlan.Monthly);
        _t.Clock.Advance(TimeSpan.FromDays(5));
        await PayAsync((await _svc.GetMyAsync(_driverId)).Single().Id);
        var sub = (await _svc.GetMyAsync(_driverId)).Single();
        Assert.Equal(_t.Now.Date, sub.StartDate);
        Assert.Equal(_t.Now.Date.AddMonths(1), sub.EndDate);
    }

    [Fact]
    public async Task Cancelling_paid_subscription_refunds_it_and_removes_revenue()
    {
        await ApproveAsync(SubscriptionPlan.Yearly);
        var id = (await _svc.GetMyAsync(_driverId)).Single().Id;
        await PayAsync(id);

        var cancelled = await CancelAsAdminAsync(id);
        Assert.Equal(SubscriptionStatus.Cancelled, cancelled.Status);
        Assert.NotNull(cancelled.RefundedAt);
        Assert.Equal(PaymentStatus.Refunded, _t.Db.Payments.Single().Status);
        Assert.Equal(0m, await RevenueAsync());
        Assert.Equal(0m, (await _svc.GetReportAsync(_t.Now.Year, null)).Revenue);
        await Assert.ThrowsAsync<AppException>(() => PayAsync(id));

        // İptal edilen abonelik artık ücretsiz geçiş vermez
        Assert.DoesNotContain("Aboneliğiniz geçerli", (await GateAsync(GateType.Entry)).Message);
    }

    [Fact]
    public async Task Subscription_cancelled_before_refunds_existed_can_be_refunded_once()
    {
        await ApproveAsync(SubscriptionPlan.Monthly);
        var id = (await _svc.GetMyAsync(_driverId)).Single().Id;
        await PayAsync(id);
        var sub = _t.Db.Subscriptions.Single();
        sub.Status = SubscriptionStatus.Cancelled; // eski sürümün bıraktığı durum
        _t.Db.SaveChanges();
        Assert.Equal(1500m, await RevenueAsync());

        var refundedAt = (await CancelAsAdminAsync(id)).RefundedAt;
        Assert.NotNull(refundedAt);
        Assert.Equal(0m, await RevenueAsync());
        _t.Clock.Advance(TimeSpan.FromHours(1));
        Assert.Equal(refundedAt, (await CancelAsAdminAsync(id)).RefundedAt);
    }

    [Fact]
    public async Task Cancel_without_payment_record_counts_no_revenue_and_expired_cannot_be_cancelled()
    {
        // Ödeme adımından önce onaylanmış kayıt: PaidAt dolu ama ödeme yok
        await ApproveAsync(SubscriptionPlan.Monthly);
        var sub = _t.Db.Subscriptions.Single();
        sub.PaidAt = _t.Now;
        _t.Db.SaveChanges();
        var cancelled = await CancelAsAdminAsync(sub.Id);
        Assert.Null(cancelled.RefundedAt);
        Assert.Equal(0m, (await _svc.GetReportAsync(_t.Now.Year, null)).Revenue);

        await ApproveAsync(SubscriptionPlan.Monthly);
        var id = (await _svc.GetMyAsync(_driverId)).First().Id;
        await PayAsync(id);
        _t.Clock.Advance(TimeSpan.FromDays(40));
        Assert.Contains("Süresi dolmuş", (await Assert.ThrowsAsync<AppException>(() => CancelAsAdminAsync(id))).Message);
        Assert.Equal(PaymentStatus.Success, _t.Db.Payments.Single().Status);
    }

    private Task<SubscriptionDto> CancelAsAdminAsync(int id) =>
        _svc.AdminUpdateAsync(id, new UpdateSubscriptionRequest(SubscriptionStatus.Cancelled, null), "admin");

    private async Task<decimal> RevenueAsync() =>
        (await new ReportService(_t.Db, _t.Clock).GetRevenueAsync(_t.Now.AddDays(-2), _t.Now.AddDays(2), null)).Total;

    private async Task ApproveAsync(SubscriptionPlan plan)
    {
        var created = await _svc.CreateAsync(_driverId, Req(plan));
        await _svc.AdminUpdateAsync(created.Id, new UpdateSubscriptionRequest(SubscriptionStatus.Active, null), "admin");
    }

    private async Task PayAsync(int subscriptionId)
    {
        var result = await _t.Payments.PayAsync(new PayRequest(null, null,
            new CardDto("Test Kullanıcı", "5528790000000008", "12", "2030", "123"), subscriptionId));
        Assert.Equal(PaymentStatus.Success, result.Status);
    }

    private Task<GateDecisionResponse> GateAsync(GateType gate, string lot = "GAZI") =>
        _t.Gate.ProcessAsync(new GateInput("manuel", gate, Plate, 1.0, true, IsManual: true, LotCode: lot));
}

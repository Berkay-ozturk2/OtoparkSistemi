using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Controllers;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Hubs;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>KVKK silme talebi ve kullanıcı silme: abonelik, engelli izni, plakasız talep ve eski talepler.</summary>
public sealed class SubscriptionErasureTests : IDisposable
{
    private const string Plate = "34KVK123";
    private readonly TestDb _t = new();
    private readonly AdminController _admin;
    private readonly int _userId;

    public SubscriptionErasureTests()
    {
        var user = new User { FullName = "Silinecek Kişi", Email = "sil@test.co", Phone = "05321112233", Role = UserRole.Driver, CreatedAt = _t.Now };
        _t.Db.Users.Add(user);
        _t.Db.SaveChanges();
        _userId = user.Id;
        _admin = new AdminController(_t.Db, _t.Parking, null!, _t.Permits, _t.Audit, new NullRealtimeNotifier(), _t.Anonymizer,
            new HubConnectionRegistry(), _t.Clock)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext
                {
                    User = new ClaimsPrincipal(new ClaimsIdentity([new Claim("sub", "999999"), new Claim("email", "admin@test.co")], "test"))
                }
            }
        };
    }

    public void Dispose() => _t.Dispose();

    private int Add(SubscriptionStatus status, bool paid = false, int endsInDays = 20, int? userId = null, string plate = Plate)
    {
        var sub = new Subscription
        {
            UserId = userId ?? _userId, Plate = plate, HolderName = "Silinecek Kişi", Phone = "05321112233", Note = "Silinecek Kişi arandı",
            LotId = _t.Db.ParkingLots.First().Id, Price = 1500m, Status = status, StartDate = _t.Now.AddDays(-10),
            EndDate = status == SubscriptionStatus.Pending ? null : _t.Now.AddDays(endsInDays),
            PaidAt = paid ? _t.Now.AddDays(-10) : null, CreatedAt = _t.Now.AddDays(-11)
        };
        _t.Db.Subscriptions.Add(sub);
        _t.Db.SaveChanges();
        return sub.Id;
    }

    private async Task ResolveDeleteRequestAsync()
    {
        var request = new PrivacyRequest { FullName = "Silinecek Kişi", Email = "sil@test.co", Plate = Plate, Type = PrivacyRequestType.Delete, CreatedAt = _t.Now };
        _t.Db.PrivacyRequests.Add(request);
        await _t.Db.SaveChangesAsync();
        await _admin.UpdatePrivacy(request.Id, new UpdatePrivacyRequest(PrivacyRequestStatus.Resolved, "Silindi"), default);
    }

    private Subscription Read(int id) => _t.Db.Subscriptions.AsNoTracking().Single(s => s.Id == id);

    private void AssertErased(int id)
    {
        var s = Read(id);
        Assert.StartsWith(PlateHelper.TokenPrefix, s.Plate);
        Assert.Equal(SubscriptionErasure.ErasedHolderName, s.HolderName);
        Assert.Null(s.Phone);
        Assert.Null(s.Note);
        Assert.Null(s.UserId);
        Assert.Equal(1500m, s.Price); // gelir raporu için kalır
    }

    [Fact]
    public async Task Kvkk_silme_talebi_abonelikteki_kisisel_veriyi_siler()
    {
        var expired = Add(SubscriptionStatus.Active, paid: true, endsInDays: -1);
        var pending = Add(SubscriptionStatus.Pending);
        var unpaid = Add(SubscriptionStatus.Active);
        var other = Add(SubscriptionStatus.Pending, plate: "06BAS456");

        await ResolveDeleteRequestAsync();

        AssertErased(expired);
        AssertErased(pending);
        AssertErased(unpaid);
        Assert.Equal(SubscriptionStatus.Cancelled, Read(pending).Status);
        Assert.Equal(SubscriptionStatus.Cancelled, Read(unpaid).Status);
        Assert.NotEqual(Read(expired).Plate, Read(pending).Plate);
        Assert.Equal("06BAS456", Read(other).Plate); // başka plakaya dokunulmaz
    }

    [Fact]
    public async Task Suresi_devam_eden_odenmis_abonelik_varken_silme_yapilmaz()
    {
        var running = Add(SubscriptionStatus.Active, paid: true);
        var pending = Add(SubscriptionStatus.Pending);

        var ex = await Assert.ThrowsAsync<AppException>(ResolveDeleteRequestAsync);
        Assert.Equal(409, ex.StatusCode);
        Assert.Contains("iptal edin", ex.Message);
        Assert.Equal(PrivacyRequestStatus.Open, _t.Db.PrivacyRequests.AsNoTracking().Single().Status);
        Assert.Equal(Plate, Read(running).Plate);

        _t.Db.ChangeTracker.Clear();
        Assert.Equal(409, (await Assert.ThrowsAsync<AppException>(() => _admin.DeleteUser(_userId, default))).StatusCode);
        Assert.True(_t.Db.Users.Any(u => u.Id == _userId));
        Assert.Equal(Plate, Read(pending).Plate);
    }

    [Fact]
    public async Task Kullanici_silinince_aboneliklerindeki_kisisel_veri_de_silinir()
    {
        var expired = Add(SubscriptionStatus.Active, paid: true, endsInDays: -1);
        var second = Add(SubscriptionStatus.Rejected, plate: "06BAS456");

        await _admin.DeleteUser(_userId, default);

        Assert.False(_t.Db.Users.Any(u => u.Id == _userId));
        AssertErased(expired);
        AssertErased(second);
    }

    [Fact]
    public async Task Onceden_silinmis_kullanicidan_kalan_abonelik_acilista_temizlenir()
    {
        var ended = Add(SubscriptionStatus.Cancelled);
        var running = Add(SubscriptionStatus.Active, paid: true);
        _t.Db.Subscriptions.ExecuteUpdate(s => s.SetProperty(x => x.UserId, (int?)null));
        _t.Db.ChangeTracker.Clear();
        var owned = Add(SubscriptionStatus.Cancelled);

        Assert.Equal(1, await SubscriptionErasure.EraseOrphansAsync(_t.Db, _t.Now));
        AssertErased(ended);
        Assert.Equal(Plate, Read(running).Plate); // süresi bitince temizlenir
        Assert.Equal(Plate, Read(owned).Plate);
        Assert.Equal(1, await SubscriptionErasure.EraseOrphansAsync(_t.Db, _t.Now.AddDays(21)));
        AssertErased(running);
    }

    // ---------------- Engelli izni ----------------

    private int AddPermit(PermitStatus status, int validDays = 30, string plate = Plate, int? userId = null, string holder = "Silinecek Kişi")
    {
        var permit = new DisabledPermit
        {
            UserId = userId, Plate = plate, HolderName = holder, DocumentNo = "EK-1", Note = "Silinecek Kişi arandı",
            Status = status, ValidUntil = _t.Now.AddDays(validDays), CreatedAt = _t.Now.AddDays(-40)
        };
        _t.Db.DisabledPermits.Add(permit);
        _t.Db.SaveChanges();
        return permit.Id;
    }

    private DisabledPermit ReadPermit(int id) => _t.Db.DisabledPermits.AsNoTracking().Single(p => p.Id == id);

    private void AssertPermitErased(int id)
    {
        var p = ReadPermit(id);
        Assert.StartsWith(PlateHelper.TokenPrefix, p.Plate);
        Assert.Equal(SubscriptionErasure.ErasedHolderName, p.HolderName);
        Assert.Null(p.DocumentNo);
        Assert.Null(p.Note);
        Assert.Null(p.UserId);
    }

    [Fact]
    public async Task Silme_talebi_biten_reddedilen_ve_bekleyen_engelli_iznini_de_siler()
    {
        var expired = AddPermit(PermitStatus.Approved, validDays: -1);
        var rejected = AddPermit(PermitStatus.Rejected);
        var revoked = AddPermit(PermitStatus.Revoked);
        var pending = AddPermit(PermitStatus.Pending);
        var other = AddPermit(PermitStatus.Rejected, plate: "06BAS456");

        await ResolveDeleteRequestAsync();

        foreach (var id in new[] { expired, rejected, revoked, pending }) AssertPermitErased(id);
        Assert.Equal(PermitStatus.Revoked, ReadPermit(pending).Status);
        Assert.Equal("06BAS456", ReadPermit(other).Plate);
        Assert.Equal(4, _t.Db.PrivacyRequests.AsNoTracking().Single().ErasedRecords);

        // Silinmiş kayıt yeniden onaylanamaz
        var ex = await Assert.ThrowsAsync<AppException>(() => _t.Permits.AdminUpdateAsync(rejected, new UpdatePermitRequest(PermitStatus.Approved, null, null), "a@test.co"));
        Assert.Equal(409, ex.StatusCode);
    }

    [Fact]
    public async Task Gecerli_izin_ya_da_iceride_arac_varken_silme_yapilmaz_ve_talep_acik_kalir()
    {
        var valid = AddPermit(PermitStatus.Approved, userId: _userId);
        await _t.Gate.ProcessAsync(new GateInput(null, GateType.Entry, Plate, 1d, true, IsManual: true));

        var ex = await Assert.ThrowsAsync<AppException>(ResolveDeleteRequestAsync);
        Assert.Equal(409, ex.StatusCode);
        Assert.Contains("Engelli İzinleri", ex.Message);
        Assert.Contains("otoparkta", ex.Message);
        _t.Db.ChangeTracker.Clear();
        Assert.Equal(PrivacyRequestStatus.Open, _t.Db.PrivacyRequests.Single().Status);
        Assert.Equal(Plate, ReadPermit(valid).Plate);
        Assert.Equal(409, (await Assert.ThrowsAsync<AppException>(() => _admin.DeleteUser(_userId, default))).StatusCode);
    }

    [Fact]
    public async Task Kullanici_silinince_engelli_izni_de_silinir()
    {
        var ended = AddPermit(PermitStatus.Revoked, userId: _userId);
        await _admin.DeleteUser(_userId, default);
        AssertPermitErased(ended);
    }

    [Fact]
    public async Task Silme_talebinde_yalniz_basvuranin_arac_kaydi_kaldirilir()
    {
        var other = new User { FullName = "Yeni Sahip", Email = "yeni@test.co", Role = UserRole.Driver, CreatedAt = _t.Now };
        other.Vehicles.Add(new Vehicle { Plate = Plate, CreatedAt = _t.Now });
        _t.Db.Users.Add(other);
        _t.Db.Vehicles.Add(new Vehicle { UserId = _userId, Plate = Plate, CreatedAt = _t.Now });
        await _t.Db.SaveChangesAsync();

        await ResolveDeleteRequestAsync();

        Assert.Equal(other.Id, _t.Db.Vehicles.AsNoTracking().Single(v => v.Plate == Plate).UserId);
        Assert.True(_t.Db.Users.Any(u => u.Id == _userId)); // plakalı talep hesabı kapatmaz
    }

    // ---------------- Plakasız talep ----------------

    private async Task<int> AddRequestAsync(string email = "sil@test.co", string? plate = null,
        PrivacyRequestStatus status = PrivacyRequestStatus.Open, DateTime? resolvedAt = null)
    {
        var request = new PrivacyRequest
        {
            FullName = "Silinecek Kişi", Email = email, Plate = plate, Type = PrivacyRequestType.Delete, Status = status,
            CreatedAt = _t.Now.AddDays(-5), ResolvedAt = resolvedAt
        };
        _t.Db.PrivacyRequests.Add(request);
        await _t.Db.SaveChangesAsync();
        return request.Id;
    }

    private Task Resolve(int id, string? plate = null) =>
        _admin.UpdatePrivacy(id, new UpdatePrivacyRequest(PrivacyRequestStatus.Resolved, "Silindi", plate), default);

    private void AddSession(string plate, Reservation? reservation = null)
    {
        _t.Db.ParkingSessions.Add(new ParkingSession
        {
            Plate = plate, Reservation = reservation, LotId = _t.Db.ParkingLots.First().Id,
            EntryTime = _t.Now.AddDays(-2), ExitTime = _t.Now.AddDays(-2).AddHours(1), Status = SessionStatus.Completed
        });
        _t.Db.SaveChanges();
    }

    [Fact]
    public async Task Plakasiz_talep_hesabi_ve_hesaba_bagli_kayitlari_siler()
    {
        var sub = Add(SubscriptionStatus.Rejected, plate: "06BAS456");
        var permit = AddPermit(PermitStatus.Rejected, plate: "35IZM35", userId: _userId);
        _t.Db.Vehicles.Add(new Vehicle { UserId = _userId, Plate = Plate, CreatedAt = _t.Now, VerifiedAt = _t.Now });
        var reservation = new Reservation
        {
            UserId = _userId, Plate = "07ANT007", ZoneId = _t.Db.Zones.First().Id, Status = ReservationStatus.Completed,
            StartTime = _t.Now.AddDays(-2), EndTime = _t.Now.AddDays(-1), CreatedAt = _t.Now.AddDays(-3)
        };
        AddSession(Plate);
        AddSession("07ANT007", reservation);
        AddSession("16BRS016"); // başkasının

        await Resolve(await AddRequestAsync());

        _t.Db.ChangeTracker.Clear();
        Assert.False(_t.Db.Users.Any(u => u.Id == _userId));
        Assert.False(_t.Db.Vehicles.Any(v => v.Plate == Plate));
        AssertErased(sub);
        AssertPermitErased(permit);
        var plates = _t.Db.ParkingSessions.Select(s => s.Plate).ToList();
        Assert.DoesNotContain(Plate, plates);
        Assert.DoesNotContain("07ANT007", plates);
        Assert.Contains("16BRS016", plates);
        var done = _t.Db.PrivacyRequests.Single();
        Assert.Equal(PrivacyRequestStatus.Resolved, done.Status);
        Assert.Equal("34 *** 23", done.Plate);
        Assert.Equal(7, done.ErasedRecords); // abonelik, izin, araç, rezervasyon, 2 oturum, hesap
    }

    [Fact]
    public async Task Plakasiz_talepte_hesap_yoksa_plaka_istenir()
    {
        AddSession(Plate);
        var id = await AddRequestAsync(email: "hesapsiz@test.co");

        var ex = await Assert.ThrowsAsync<AppException>(() => Resolve(id));
        Assert.Equal(409, ex.StatusCode);
        _t.Db.ChangeTracker.Clear();
        Assert.Equal(PrivacyRequestStatus.Open, _t.Db.PrivacyRequests.Single().Status);
        Assert.Equal(400, (await Assert.ThrowsAsync<AppException>(() => Resolve(id, "X"))).StatusCode);

        await Resolve(id, "34 kvk 123");
        Assert.False(_t.Db.ParkingSessions.Any(s => s.Plate == Plate));
        Assert.Equal(1, _t.Db.PrivacyRequests.AsNoTracking().Single().ErasedRecords);
    }

    [Fact]
    public async Task Dogrulanmamis_plakanin_park_kaydi_kendiliginden_silinmez()
    {
        _t.Db.Vehicles.Add(new Vehicle { UserId = _userId, Plate = Plate, CreatedAt = _t.Now });
        AddSession(Plate);
        var id = await AddRequestAsync();

        var ex = await Assert.ThrowsAsync<AppException>(() => Resolve(id));
        Assert.Contains("34 KVK 123", ex.Message);
        Assert.True(_t.Db.Users.Any(u => u.Id == _userId));
        Assert.True(_t.Db.ParkingSessions.Any(s => s.Plate == Plate));

        _t.Db.ChangeTracker.Clear();
        await Resolve(id, "34KVK123, 06BAS456");
        Assert.False(_t.Db.Users.Any(u => u.Id == _userId));
        Assert.False(_t.Db.ParkingSessions.Any(s => s.Plate == Plate));
    }

    [Fact]
    public async Task Plakasiz_talep_yonetici_hesabini_silmez()
    {
        var staff = new User { FullName = "Görevli", Email = "gorevli@test.co", Role = UserRole.Operator, CreatedAt = _t.Now };
        _t.Db.Users.Add(staff);
        await _t.Db.SaveChangesAsync();
        var id = await AddRequestAsync(email: "gorevli@test.co");
        Assert.Equal(409, (await Assert.ThrowsAsync<AppException>(() => Resolve(id))).StatusCode);
        Assert.True(_t.Db.Users.Any(u => u.Id == staff.Id));
    }

    // ---------------- Önceden sonuçlandırılmış talepler ----------------

    [Fact]
    public async Task Onceden_sonuclandirilmis_talebin_abonelik_ve_izni_sonradan_temizlenir()
    {
        await AddRequestAsync(plate: "34 *** 23", status: PrivacyRequestStatus.Resolved, resolvedAt: _t.Now.AddDays(-1));
        var ended = Add(SubscriptionStatus.Rejected);
        var running = Add(SubscriptionStatus.Active, paid: true);
        var permit = AddPermit(PermitStatus.Revoked);
        var stranger = AddPermit(PermitStatus.Revoked, plate: "34ABC723", holder: "Başka Biri"); // maskesi aynı, kişi farklı
        var otherPlate = Add(SubscriptionStatus.Rejected, plate: "06BAS456");
        _t.Db.Subscriptions.Add(new Subscription
        {
            UserId = _userId, Plate = Plate, HolderName = "Silinecek Kişi", LotId = _t.Db.ParkingLots.First().Id,
            Status = SubscriptionStatus.Rejected, StartDate = _t.Now, CreatedAt = _t.Now
        });
        await _t.Db.SaveChangesAsync();
        var newer = _t.Db.Subscriptions.OrderBy(s => s.Id).Last().Id;

        Assert.Equal((2, 0), await PersonalDataErasure.CompletePastErasuresAsync(_t.Db, _t.Now));
        AssertErased(ended);
        AssertPermitErased(permit);
        Assert.Equal(Plate, Read(running).Plate);
        Assert.Equal("34ABC723", ReadPermit(stranger).Plate);
        Assert.Equal("06BAS456", Read(otherPlate).Plate);
        Assert.Equal(Plate, Read(newer).Plate); // talepten sonra açılan kayıt yeni veridir
        Assert.Null(_t.Db.PrivacyRequests.AsNoTracking().Single().ErasedRecords);

        // Süren abonelik bitince tamamlanır ve talep bir daha işlenmez
        Assert.Equal((1, 0), await PersonalDataErasure.CompletePastErasuresAsync(_t.Db, _t.Now.AddDays(21)));
        AssertErased(running);
        Assert.NotNull(_t.Db.PrivacyRequests.AsNoTracking().Single().ErasedRecords);
        Assert.Equal((0, 0), await PersonalDataErasure.CompletePastErasuresAsync(_t.Db, _t.Now.AddDays(21)));
    }

    [Fact]
    public async Task Silme_uygulanmadan_kapanmis_plakasiz_talep_hesap_duruyorsa_yeniden_acilir()
    {
        _t.Db.Users.Single(u => u.Id == _userId).CreatedAt = _t.Now.AddDays(-30);
        var mine = await AddRequestAsync(status: PrivacyRequestStatus.Resolved, resolvedAt: _t.Now.AddDays(-1));
        var unknown = await AddRequestAsync(email: "yok@test.co", status: PrivacyRequestStatus.Resolved, resolvedAt: _t.Now.AddDays(-1));

        Assert.Equal((0, 1), await PersonalDataErasure.CompletePastErasuresAsync(_t.Db, _t.Now));
        Assert.Equal(PrivacyRequestStatus.Open, _t.Db.PrivacyRequests.Single(r => r.Id == mine).Status);
        Assert.Equal(PrivacyRequestStatus.Resolved, _t.Db.PrivacyRequests.Single(r => r.Id == unknown).Status);
        Assert.True(_t.Db.Users.Any(u => u.Id == _userId));

        await Resolve(mine);
        Assert.Equal((0, 0), await PersonalDataErasure.CompletePastErasuresAsync(_t.Db, _t.Now));
    }
}

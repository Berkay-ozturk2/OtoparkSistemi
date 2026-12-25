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

/// <summary>KVKK silme talebi ve kullanıcı silme, abonelikteki plaka, ad ve telefonu da siler.</summary>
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
}

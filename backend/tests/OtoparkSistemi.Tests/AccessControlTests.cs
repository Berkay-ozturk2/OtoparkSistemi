using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Controllers;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Tests;

/// <summary>Başkasının plakasını ekleyen sürücü veri göremez; kapatılan hesabın eski token'ı geçersizdir.</summary>
public sealed class AccessControlTests : IDisposable
{
    private const string VictimPlate = "06ENG061"; // hazır sürücünün onaylı engelli izinli aracı
    private readonly TestDb _t = new();
    private readonly int _strangerId;

    public AccessControlTests()
    {
        var stranger = new User { FullName = "Yabancı", Email = "yabanci@test.co", Role = UserRole.Driver, CreatedAt = _t.Now };
        stranger.Vehicles.Add(new Vehicle { Plate = VictimPlate, CreatedAt = _t.Now });
        _t.Db.Users.Add(stranger);
        _t.Db.ParkingSessions.Add(new ParkingSession
        {
            Plate = VictimPlate, EntryTime = _t.Now.AddDays(-2), ExitTime = _t.Now.AddDays(-2).AddHours(1), Status = SessionStatus.Completed
        });
        _t.Db.SaveChanges();
        _strangerId = stranger.Id;
    }

    private int OwnerId => _t.Db.Users.Single(u => u.Email == "surucu@otopark.local").Id;

    private T As<T>(T controller, int userId) where T : ControllerBase
    {
        controller.ControllerContext = new ControllerContext
        {
            HttpContext = new DefaultHttpContext { User = new ClaimsPrincipal(new ClaimsIdentity([new Claim("sub", userId.ToString())], "test")) }
        };
        return controller;
    }

    private static T Value<T>(ActionResult<T> result) => Assert.IsType<T>(Assert.IsAssignableFrom<ObjectResult>(result.Result).Value);

    private async Task<List<SessionDto>> SessionsAsync(int userId) =>
        Value(await As(new SessionsController(_t.Db, _t.Parking), userId).My(default));

    private async Task<List<VehicleDto>> VehiclesAsync(int userId) =>
        Value(await As(new VehiclesController(_t.Db, _t.Audit, _t.Clock), userId).My(default));

    [Fact]
    public async Task Dogrulanmamis_plakada_gecmis_ve_engelli_izni_gorunmez()
    {
        Assert.Empty(await SessionsAsync(_strangerId));
        Assert.Empty(await _t.Permits.GetMyAsync(_strangerId));
        var vehicle = Assert.Single(await VehiclesAsync(_strangerId));
        Assert.False(vehicle.IsVerified);
        Assert.Null(vehicle.DisabledPermitStatus);

        // Asıl sahibi görmeye devam eder
        Assert.Single(await SessionsAsync(OwnerId));
        Assert.Contains(await _t.Permits.GetMyAsync(OwnerId), p => p.Plate == VictimPlate);
        Assert.Equal(PermitStatus.Approved, (await VehiclesAsync(OwnerId)).Single(v => v.Plate == VictimPlate).DisabledPermitStatus);
    }

    [Fact]
    public async Task Dogrulanmamis_plakada_acik_oturum_izin_bilgisi_olmadan_gorunur()
    {
        await _t.Gate.ProcessAsync(new GateInput(null, GateType.Entry, VictimPlate, 1d, true, IsManual: true));

        var session = Assert.Single(await SessionsAsync(_strangerId));
        Assert.Equal(SessionStatus.Active, session.Status);
        Assert.False(session.IsDisabledPermit);
    }

    [Fact]
    public async Task Gorevli_dogrulayinca_gecmis_acilir_kaldirinca_kapanir()
    {
        var ownership = new VehicleOwnership(_t.Db, _t.Clock);
        var owner = (await ownership.FindAsync("06 eng 061")).Single(v => v.OwnerEmail == "yabanci@test.co");

        var verified = await ownership.SetVerifiedAsync(owner.Id, true, "gorevli@test");
        Assert.Equal("gorevli@test", verified.VerifiedBy);
        Assert.Single(await SessionsAsync(_strangerId));
        // Doğrulanmış olsa bile başka bir hesabın izni (ad, belge no, e-posta) gösterilmez
        Assert.Empty(await _t.Permits.GetMyAsync(_strangerId));

        await ownership.SetVerifiedAsync(owner.Id, false, "gorevli@test");
        Assert.Empty(await SessionsAsync(_strangerId));
    }

    [Fact]
    public async Task Gisede_verilen_izin_plakayi_ekleyen_yabanciya_baglanmaz()
    {
        _t.Db.Vehicles.Add(new Vehicle { UserId = _strangerId, Plate = "34GSE001", CreatedAt = _t.Now });
        await _t.Db.SaveChangesAsync();

        var permit = await _t.Permits.AdminCreateAsync(new AdminCreatePermitRequest("34GSE001", "Gerçek Sahip", "EK-1", null), "admin@test");

        Assert.Null(permit.UserId);
        Assert.Empty(await _t.Permits.GetMyAsync(_strangerId));
    }

    private static ClaimsPrincipal Token(User user) => new(new ClaimsIdentity(
        [new Claim("sub", user.Id.ToString()), new Claim("role", user.Role.ToString())], "test"));

    [Fact]
    public async Task Pasif_silinmis_veya_rolu_degismis_hesabin_tokeni_gecersizdir()
    {
        var staff = new User { FullName = "Görevli", Email = "g@test.co", Role = UserRole.Operator, CreatedAt = _t.Now };
        _t.Db.Users.Add(staff);
        await _t.Db.SaveChangesAsync();
        var token = Token(staff);
        Assert.True(await TokenService.IsAccountCurrentAsync(_t.Db, token));

        staff.IsActive = false;
        await _t.Db.SaveChangesAsync();
        Assert.False(await TokenService.IsAccountCurrentAsync(_t.Db, token));

        staff.IsActive = true;
        staff.Role = UserRole.Driver;
        await _t.Db.SaveChangesAsync();
        Assert.False(await TokenService.IsAccountCurrentAsync(_t.Db, token));

        _t.Db.Users.Remove(staff);
        await _t.Db.SaveChangesAsync();
        Assert.False(await TokenService.IsAccountCurrentAsync(_t.Db, token));
    }

    public void Dispose() => _t.Dispose();
}

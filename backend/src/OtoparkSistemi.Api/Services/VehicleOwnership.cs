using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Araç sahipliği doğrulaması. Hesaba plaka eklemek serbesttir ve tek başına sahiplik kanıtı DEĞİLDİR; park geçmişi ve
/// engelli izni bilgisi yalnızca görevlinin ruhsatı görerek doğruladığı araçta gösterilir.
/// </summary>
public class VehicleOwnership(AppDbContext db, TimeProvider clock)
{
    /// <summary>Kullanıcının doğrulanmış araçlarının plakaları.</summary>
    public static async Task<HashSet<string>> VerifiedPlatesAsync(AppDbContext db, int userId, CancellationToken ct = default) =>
        (await db.Vehicles.AsNoTracking()
            .Where(v => v.UserId == userId && v.VerifiedAt != null)
            .Select(v => v.Plate)
            .ToListAsync(ct)).ToHashSet(StringComparer.Ordinal);

    /// <summary>
    /// Kullanıcının görebileceği izinler: kendi başvuruları + doğrulanmış aracına gişede verilmiş (hiçbir hesaba bağlı
    /// olmayan) izinler. Başka bir hesabın izni hiçbir durumda gösterilmez.
    /// </summary>
    public static IQueryable<DisabledPermit> VisiblePermits(AppDbContext db, int userId, IReadOnlyCollection<string> verifiedPlates) =>
        db.DisabledPermits.AsNoTracking()
            .Where(p => p.UserId == userId || (p.UserId == null && verifiedPlates.Contains(p.Plate)));

    /// <summary>Gişe: plakayı hesabına eklemiş kullanıcılar.</summary>
    public async Task<List<VehicleOwnerDto>> FindAsync(string? plate, CancellationToken ct = default)
    {
        var normalized = PlateHelper.Normalize(plate);
        if (normalized.Length == 0) throw AppException.BadRequest("Plaka giriniz.");
        var list = await db.Vehicles.AsNoTracking().Include(v => v.User)
            .Where(v => v.Plate == normalized)
            .OrderBy(v => v.Id)
            .ToListAsync(ct);
        return list.Select(ToDto).ToList();
    }

    public async Task<VehicleOwnerDto> SetVerifiedAsync(int vehicleId, bool verified, string? staffEmail, CancellationToken ct = default)
    {
        var vehicle = await db.Vehicles.Include(v => v.User).FirstOrDefaultAsync(v => v.Id == vehicleId, ct)
                      ?? throw AppException.NotFound("Araç bulunamadı.");
        vehicle.VerifiedAt = verified ? clock.GetUtcNow().UtcDateTime : null;
        vehicle.VerifiedBy = verified ? staffEmail : null;
        await db.SaveChangesAsync(ct);
        return ToDto(vehicle);
    }

    private static VehicleOwnerDto ToDto(Vehicle v) =>
        new(v.Id, v.Plate, v.User?.FullName ?? string.Empty, v.User?.Email ?? string.Empty, v.VerifiedAt, v.VerifiedBy);
}

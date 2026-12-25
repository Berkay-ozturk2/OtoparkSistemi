using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;

namespace OtoparkSistemi.Api.Data;

/// <summary>
/// "Önce bak, sonra yaz" yapan işlemleri (giriş, rezervasyon, ödeme …) sıraya sokan veritabanı kilidi.
/// İşlem kapanınca (commit / rollback) kilit kendiliğinden bırakılır.
///  - PostgreSQL: anahtar başına pg_advisory_xact_lock; farklı plakalar birbirini beklemez.
///  - SQLite: işlem BEGIN IMMEDIATE ile açılır; aynı anda tek yazar olduğu için anahtar gerekmez.
/// Kilitli bölümde kullanılacak kayıtlar kilit ALINDIKTAN SONRA okunmalıdır.
/// Kilitlenme (deadlock) olmaması için sıra hep aynıdır: önce otopark, sonra plaka, sonra hesap.
/// </summary>
public static class WriteLock
{
    /// <summary>Tek araca bağlı işlemler: çıkış, ödeme, iptal, abonelik / izin başvurusu.</summary>
    public static Task<IDbContextTransaction> ForPlateAsync(AppDbContext db, string plate, CancellationToken ct = default) =>
        BeginAsync(db, ct, PlateKey(plate));

    /// <summary>Birden çok aracı etkileyen işlemler (kullanıcı silme). Kilitler hep aynı sırayla alınır.</summary>
    public static Task<IDbContextTransaction> ForPlatesAsync(AppDbContext db, IEnumerable<string> plates, CancellationToken ct = default) =>
        BeginAsync(db, ct, plates.Distinct().Order(StringComparer.Ordinal).Select(PlateKey).ToArray());

    /// <summary>Otoparkın kapasitesini de kullanan işlemler: giriş.</summary>
    public static Task<IDbContextTransaction> ForLotAndPlateAsync(AppDbContext db, int lotId, string plate, CancellationToken ct = default) =>
        BeginAsync(db, ct, $"lot:{lotId}", PlateKey(plate));

    /// <summary>Rezervasyon: kapasiteyle birlikte hesabın ödenmemiş rezervasyon sınırına da bakılır.</summary>
    public static Task<IDbContextTransaction> ForReservationAsync(AppDbContext db, int lotId, string plate, int userId, CancellationToken ct = default) =>
        BeginAsync(db, ct, $"lot:{lotId}", PlateKey(plate), $"user:{userId}");

    /// <summary>Aynı anda yalnızca bir kez çalışması gereken yönetici işlemleri (tarife kaydı, demo verisi).</summary>
    public static Task<IDbContextTransaction> ForAdminTaskAsync(AppDbContext db, string task, CancellationToken ct = default) =>
        BeginAsync(db, ct, $"admin:{task}");

    private static string PlateKey(string plate) => $"plate:{plate}";

    private static async Task<IDbContextTransaction> BeginAsync(AppDbContext db, CancellationToken ct, params string[] keys)
    {
        var tx = await db.Database.BeginTransactionAsync(ct);
        try
        {
            if (db.Database.IsNpgsql())
            {
                foreach (var key in keys)
                    await db.Database.ExecuteSqlAsync($"SELECT pg_advisory_xact_lock(hashtextextended({key}, 0))", ct);
            }
            return tx;
        }
        catch
        {
            await tx.DisposeAsync();
            throw;
        }
    }
}

using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.Data;

/// <summary>Veritabanı şema sürümü. Şemayı değiştiren her sürümde bir artırılır.</summary>
public static class SchemaInfo
{
    /// <summary>1: tek otopark (ilk sürüm, SchemaVersion sütunu yoktu), 2: çoklu otopark + engelli yerleri.</summary>
    public const int CurrentVersion = 2;
}

/// <summary>
/// EnsureCreated ile oluşturulmuş ESKİ şemalı veritabanını tespit eder ve (prototip/geliştirme kolaylığı için)
/// silip yeniden oluşturur. Migration kullanılmadığı için eski bir otopark.db üzerinde yeni tablolar oluşmaz;
/// bu durumda uygulama ilk sorguda çökerdi.
/// Şema güncelse HİÇBİR ŞEY silinmez (ikinci ve sonraki açılışlarda veri korunur).
/// </summary>
public static class SchemaGuard
{
    public static async Task EnsureDatabaseAsync(AppDbContext db, ILogger logger, CancellationToken ct = default, SharedTestSettings? sharedTest = null)
    {
        if (await NeedsResetAsync(db, logger, ct))
        {
            if (sharedTest is not null)
                throw new InvalidOperationException("Ortak test veritabanı eski şemada. Başlatmadan önce şema güncellenmelidir.");

            logger.LogWarning(
                "Veritabanı şeması eski sürümde (beklenen sürüm: {Version}). Prototip modunda veritabanı SİLİNİP yeniden oluşturuluyor; " +
                "önceki oturum/ödeme kayıtları kaybolur. Hazır kullanıcılar ve otoparklar yeniden eklenecek.",
                SchemaInfo.CurrentVersion);
            // SQLite bağlantı havuzu dosyayı açık tutabilir (Windows'ta silmeyi engeller)
            if (db.Database.IsSqlite()) SqliteConnection.ClearAllPools();
            await db.Database.EnsureDeletedAsync(ct);
        }

        await db.Database.EnsureCreatedAsync(ct);
        await AddMissingColumnsAsync(db, logger, ct);
        await CreateMissingTablesAsync(db, logger, ct);
        await CreateMissingUniqueIndexesAsync(db, logger, ct);
        await DbSeeder.SeedAsync(db, ct, sharedTest);
        // Şarj yerleri: yeni veritabanında seed (LotLayouts) yönetmeliğe göre işaretler ve kural sürümünü yazar.
        // Eski veritabanında (sürüm 0 ya da 3/5/7 dönemi) eksikler bir kez tamamlanır; sonra yöneticinin kararı korunur.
        await EvCharging.EnsurePolicyAsync(db, logger, ct);
    }

    /// <summary>
    /// Veri SİLMEDEN eklenebilen yeni sütunlar. EnsureCreated var olan tabloya sütun eklemediği için
    /// sonradan eklenen alanlar burada ALTER TABLE ile eklenir (ör. otopark konumu — yol tarifi özelliği).
    /// Sütun zaten varsa hiçbir şey yapılmaz.
    /// </summary>
    public static async Task AddMissingColumnsAsync(AppDbContext db, ILogger logger, CancellationToken ct = default)
    {
        var sqlite = db.Database.IsSqlite();
        // (tablo, sütun, tür, varsayılan): varsayılan null ise sütun NULL olabilir; değilse NOT NULL DEFAULT ile eklenir
        // (EF null olamayan alanı NULL okuyamaz; mevcut satırlar varsayılan değeri alır).
        var columns = new (string Table, string Column, string Type, string? Default)[]
        {
            ("ParkingLots", "Latitude", sqlite ? "REAL" : "double precision", null),
            ("ParkingLots", "Longitude", sqlite ? "REAL" : "double precision", null),
            // Krokiden cep ataması: eski veritabanında FK kısıtı olmadan eklenir, ilişki EF tarafında çalışır.
            ("ParkingSessions", "SlotId", sqlite ? "INTEGER" : "integer", null),
            // Rezervasyona ayrılan cep (otomatik veya sürücünün seçtiği) + yer seçim ücreti
            ("Reservations", "SlotId", sqlite ? "INTEGER" : "integer", null),
            ("Reservations", "SlotChosen", sqlite ? "INTEGER" : "boolean", sqlite ? "0" : "false"),
            ("Reservations", "SlotSelectionFee", sqlite ? "TEXT" : "numeric(10,2)", sqlite ? "'0.0'" : "0"),
            ("Settings", "ReservationSlotSelectionFee", sqlite ? "TEXT" : "numeric(10,2)", sqlite ? "'15.0'" : "15"),
            // Diferansiyel mahremiyet katkı sınırı: aynı plakanın gün içindeki giriş sırası (0 = bilinmiyor)
            ("ParkingSessions", "DailyEntryRank", sqlite ? "INTEGER" : "integer", "0"),
            // Konu 1: elektrikli araç şarj ünitesi olan cep
            ("ParkingSlots", "HasCharger", sqlite ? "INTEGER" : "boolean", sqlite ? "0" : "false"),
            // Şarj yeri kural sürümü: eski satır 0 alır → açılışta yönetmeliğe göre tamamlanır
            ("Settings", "EvPolicyVersion", sqlite ? "INTEGER" : "integer", "0"),
            // Rezervasyon iadesi ve abonelik ödemesi
            ("Reservations", "RefundedAt", sqlite ? "TEXT" : "timestamp with time zone", null),
            ("Payments", "SubscriptionId", sqlite ? "INTEGER" : "integer", null),
            ("Subscriptions", "PaidAt", sqlite ? "TEXT" : "timestamp with time zone", null),
            ("Subscriptions", "RefundedAt", sqlite ? "TEXT" : "timestamp with time zone", null),
            // Araç sahipliği doğrulaması: var olan araçlar doğrulanmamış başlar (plaka eklemek sahiplik kanıtı değildi)
            ("Vehicles", "VerifiedBy", sqlite ? "TEXT" : "character varying(150)", null),
            ("Vehicles", "VerifiedAt", sqlite ? "TEXT" : "timestamp with time zone", null),
            // Boş kalan eski silme talepleri açılışta tamamlanır (bkz. PersonalDataErasure.CompletePastErasuresAsync)
            ("PrivacyRequests", "ErasedRecords", sqlite ? "INTEGER" : "integer", null),
        };
        foreach (var (table, column, type, defaultSql) in columns)
        {
            // Tablo da yoksa CreateMissingTablesAsync onu güncel sütunlarla oluşturur
            if (!await TableExistsAsync(db, table, ct)) continue;
            if (await ColumnExistsAsync(db, table, column, ct)) continue;
            var nullability = defaultSql == null ? "NULL" : $"NOT NULL DEFAULT {defaultSql}";
            // Tablo/sütun adları ve varsayılanlar sabit listeden gelir (kullanıcı girdisi değildir)
#pragma warning disable EF1002
            await db.Database.ExecuteSqlRawAsync($"ALTER TABLE \"{table}\" ADD COLUMN \"{column}\" {type} {nullability}", ct);
#pragma warning restore EF1002
            // Ödeme adımından önce onaylanmış abonelikler ödenmiş sayılır (aboneler haklarını kaybetmesin)
            if (table == "Subscriptions" && column == "PaidAt")
                await db.Database.ExecuteSqlRawAsync(
                    "UPDATE \"Subscriptions\" SET \"PaidAt\" = COALESCE(\"ReviewedAt\", \"CreatedAt\") WHERE \"Status\" = 'Active'", ct);
            // Hazır (örnek) sürücünün örnek araçları yeni veritabanındaki gibi doğrulanmış sayılır
            if (table == "Vehicles" && column == "VerifiedAt")
                await db.Database.ExecuteSqlRawAsync(
                    "UPDATE \"Vehicles\" SET \"VerifiedAt\" = \"CreatedAt\" WHERE \"Plate\" IN ('06ABC123', '06ENG061') " +
                    "AND \"UserId\" IN (SELECT \"Id\" FROM \"Users\" WHERE \"Email\" = 'surucu@otopark.local')", ct);
            logger.LogInformation("Veritabanına sütun eklendi: {Table}.{Column} (veriler korundu)", table, column);
        }
    }

    /// <summary>Sonradan eklenen, veri silmeden oluşturulabilen tablolar.</summary>
    public static readonly string[] AddableTables = ["Subscriptions", "DpReleases", "OccupancyObservations", "GuidanceEvents"];

    /// <summary>
    /// EnsureCreated var olan veritabanına yeni tablo eklemez. Eksik tablolar, EF'in bu sağlayıcı için ürettiği
    /// oluşturma betiğinden yalnızca o tabloya ait CREATE TABLE / CREATE INDEX ifadeleri çalıştırılarak eklenir
    /// (şema sürümü artırılmaz, mevcut veri korunur).
    /// </summary>
    public static async Task CreateMissingTablesAsync(AppDbContext db, ILogger logger, CancellationToken ct = default)
    {
        string? script = null;
        foreach (var table in AddableTables)
        {
            if (await TableExistsAsync(db, table, ct)) continue;
            script ??= db.Database.GenerateCreateScript();
            var quoted = $"\"{table}\"";
            var statements = script
                .Split(';', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                .Where(s =>
                    s.StartsWith($"CREATE TABLE {quoted}", StringComparison.Ordinal) ||
                    (s.StartsWith("CREATE", StringComparison.Ordinal) && s.Contains("INDEX", StringComparison.Ordinal) &&
                     s.Contains($" ON {quoted}", StringComparison.Ordinal)))
                .ToList();
            if (statements.Count == 0)
            {
                logger.LogWarning("{Table} tablosu için oluşturma ifadesi bulunamadı.", table);
                continue;
            }
            // İfadeler EF modelinden üretilir (kullanıcı girdisi değildir)
#pragma warning disable EF1002
            foreach (var sql in statements)
                await db.Database.ExecuteSqlRawAsync(sql, ct);
#pragma warning restore EF1002
            logger.LogInformation("Veritabanına tablo eklendi: {Table} (veriler korundu)", table);
        }
    }

    public const string ActiveSessionIndex = "UX_ParkingSessions_ActivePlate";
    public const string ReservationPaymentIndex = "UX_Payments_ReservationSuccess";
    public const string SubscriptionPaymentIndex = "UX_Payments_SubscriptionSuccess";

    /// <summary>
    /// Çift kaydı engelleyen benzersiz indeksleri eski veritabanına ekler. Veritabanında önceden oluşmuş çift kayıt varsa
    /// indeks kurulamaz: kayıtlara dokunulmaz, uyarı yazılır ve sonraki açılışta yeniden denenir (bu arada
    /// <see cref="WriteLock"/> yeni çift kaydı yine engeller).
    /// </summary>
    public static async Task CreateMissingUniqueIndexesAsync(AppDbContext db, ILogger logger, CancellationToken ct = default)
    {
        string[] statements =
        [
            $"CREATE UNIQUE INDEX IF NOT EXISTS \"{ActiveSessionIndex}\" ON \"ParkingSessions\" (\"Plate\") WHERE \"Status\" = 'Active'",
            $"CREATE UNIQUE INDEX IF NOT EXISTS \"{ReservationPaymentIndex}\" ON \"Payments\" (\"ReservationId\") WHERE \"Status\" = 'Success'",
            $"CREATE UNIQUE INDEX IF NOT EXISTS \"{SubscriptionPaymentIndex}\" ON \"Payments\" (\"SubscriptionId\") WHERE \"Status\" = 'Success'",
        ];
        foreach (var sql in statements)
        {
            try
            {
                await db.Database.ExecuteSqlRawAsync(sql, ct);
            }
            catch (System.Data.Common.DbException ex)
            {
                logger.LogWarning(ex, "Benzersiz indeks kurulamadı; veritabanında önceden oluşmuş çift kayıt olabilir. İfade: {Sql}", sql);
            }
        }
    }

    public static async Task<bool> TableExistsAsync(AppDbContext db, string table, CancellationToken ct = default)
    {
#pragma warning disable EF1002
        var sql = db.Database.IsSqlite()
            ? $"SELECT COUNT(*) AS \"Value\" FROM sqlite_master WHERE type = 'table' AND name = '{table}'"
            : $"SELECT COUNT(*)::int AS \"Value\" FROM information_schema.tables WHERE table_name = '{table}'";
        var count = await db.Database.SqlQueryRaw<int>(sql).SingleAsync(ct);
#pragma warning restore EF1002
        return count > 0;
    }

    /// <summary>
    /// Sütun var mı? Şema kataloğundan bakılır. (Not: SQLite'ta SELECT "YokSutun" hata VERMEZ; bilinmeyen
    /// çift tırnaklı ad metin sabiti sayılır. Bu yüzden deneme-sorgusu yerine katalog kullanılır.)
    /// </summary>
    public static async Task<bool> ColumnExistsAsync(AppDbContext db, string table, string column, CancellationToken ct = default)
    {
#pragma warning disable EF1002
        var sql = db.Database.IsSqlite()
            ? $"SELECT COUNT(*) AS \"Value\" FROM pragma_table_info('{table}') WHERE name = '{column}'"
            : $"SELECT COUNT(*)::int AS \"Value\" FROM information_schema.columns WHERE table_name = '{table}' AND column_name = '{column}'";
        var count = await db.Database.SqlQueryRaw<int>(sql).SingleAsync(ct);
#pragma warning restore EF1002
        return count > 0;
    }

    /// <summary>
    /// true: veritabanı var, içinde tablo var ama şema eski (ParkingLots tablosu ya da SchemaVersion sütunu yok
    /// veya kayıtlı sürüm düşük). Veritabanı hiç yoksa veya boşsa false (EnsureCreated oluşturur).
    /// </summary>
    private static async Task<bool> NeedsResetAsync(AppDbContext db, ILogger logger, CancellationToken ct)
    {
        bool canConnect;
        try
        {
            canConnect = await db.Database.CanConnectAsync(ct);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            logger.LogDebug(ex, "Veritabanına bağlanılamadı; yeni veritabanı oluşturulacak.");
            return false;
        }
        if (!canConnect) return false;

        // Eski şemada bile var olan "Users" tablosu yoksa veritabanı boştur → sıfırlamaya gerek yok
        bool hasUsersTable;
        try
        {
            await db.Users.AsNoTracking().AnyAsync(ct);
            hasUsersTable = true;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            hasUsersTable = false;
        }
        if (!hasUsersTable) return false;

        try
        {
            // Eski şemada bu tablo / sütunlar yoktur → istisna fırlar
            await db.ParkingLots.AsNoTracking().AnyAsync(ct);
            await db.DisabledPermits.AsNoTracking().AnyAsync(ct);
            var version = await db.Settings.AsNoTracking()
                .OrderBy(s => s.Id)
                .Select(s => (int?)s.SchemaVersion)
                .FirstOrDefaultAsync(ct);
            // Ayar satırı yoksa seed ekler (sürüm güncel kabul edilir)
            return version.HasValue && version.Value < SchemaInfo.CurrentVersion;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            logger.LogDebug(ex, "Şema denetimi başarısız: eski şema varsayılıyor.");
            return true;
        }
    }
}

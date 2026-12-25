using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Rapor ekranları için son 30 güne ait gerçekçi örnek veri üretir
/// (sabah 08-10 ve akşam 17-19 pikli girişler, kart/nakit ödemeler, açık ve terk edilmiş oturumlar).
/// Oturumlar aktif otoparklara dağıtılır (her otopark için ayrı günlük giriş sayısı, kapasiteyle orantılı).
/// Her otoparkın küçük bir "düzenli araç" havuzu vardır: bu araçlar birçok gün ve bazen günde birden çok kez gelir;
/// böylece diferansiyel mahremiyet katkı sınırı (günde en çok k giriş) demo verisinde de etkisini gösterir.
/// Akıllı ulaşım için de örnek veri üretir: oturumlardan türetilen 15 dakikalık doluluk geçmişi (tahmin modeli ve
/// grafikler) ve örnek yönlendirme kayıtları (tahmini CO2). Bunlar IsSample = true ile işaretlenir; arayüzde
/// "örnek veri" yazar ve her üretimde öncekiler silinip yeniden oluşturulur.
/// Yeniden üretildiğinde önceki demo oturumları ve ödemeleri silinir; gelir ve doluluk katlanmaz.
/// Yalnızca /api/admin/demo-data ile çağrılır; uygulama açılışında otomatik çalışmaz.
/// Plakalar rastgele üretilir (gerçek araç plakası kullanılmaz).
/// </summary>
public class DemoDataService(AppDbContext db, ParkingService parking, TimeProvider clock)
{
    // Saat bazında giriş ağırlıkları (Türkiye saati 00..23)
    private static readonly int[] HourWeights =
    {
        0, 0, 0, 0, 0, 1, 2, 6, 12, 12, 6, 5, 6, 6, 5, 5, 6, 11, 12, 9, 5, 3, 2, 1
    };

    private const string TransactionPrefix = "DEMO-";

    private const string PlateLetters = "ABCDEFGHJKLMNPRSTUVYZ";

    /// <summary>Otopark başına düzenli araç sayısı ve bir girişin bu havuzdan gelme olasılığı.</summary>
    private const int RegularsPerLot = 10;
    private const double RegularShare = 0.25;

    public async Task<DemoDataResultDto> GenerateAsync(CancellationToken ct = default)
    {
        var now = clock.GetUtcNow().UtcDateTime;
        var rnd = new Random();
        var lots = await db.ParkingLots.AsNoTracking()
            .Where(l => l.IsActive)
            .OrderBy(l => l.Id)
            .ToListAsync(ct);
        var lotIds = lots.Select(l => l.Id).ToList();
        var zones = await db.Zones.AsNoTracking()
            .Include(z => z.Slots)
            .Where(z => lotIds.Contains(z.LotId))
            .OrderBy(z => z.Code)
            .ToListAsync(ct);
        if (zones.Count == 0) throw AppException.BadRequest("Önce otopark/bölge/cep verisi oluşturulmalıdır.");

        // Otopark → bölgeleri ve kapasitesi (günlük giriş sayısı kapasiteyle orantılı)
        var lotZones = lots
            .Select(l => (Lot: l, Zones: zones.Where(z => z.LotId == l.Id).ToList()))
            .Where(x => x.Zones.Count > 0)
            .Select(x => (x.Lot, x.Zones, Capacity: x.Zones.Sum(z => z.Slots.Count(s => s.IsActive))))
            .ToList();

        var ctx = await parking.GetFeeContextAsync(ct);
        var settings = ctx.Settings;

        // Düğmeye iki kez basılsa da (aynı anda bile) tek set kalır; hata olursa eski veri geri gelir
        await using var tx = await WriteLock.ForAdminTaskAsync(db, "demo-data", ct);
        await RemovePreviousAsync(ct);

        var todayLocal = TurkeyTime.ToLocal(now).Date;

        var sessions = new List<ParkingSession>();
        var payments = new List<Payment>();
        var regulars = lotZones.ToDictionary(
            x => x.Lot.Id,
            x => Enumerable.Range(0, RegularsPerLot).Select(i => RandomPlate(rnd)).ToArray());

        for (var offset = 30; offset >= 0; offset--)
        {
            var dayLocal = todayLocal.AddDays(-offset);
            var weekend = dayLocal.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday;
            foreach (var (lot, lotZoneList, capacity) in lotZones)
            {
                // Pilot otopark (28 cep) için günde 25-45 giriş; diğerleri kapasiteyle orantılı
                var scale = Math.Max(0.5, capacity / 28d);
                var count = (int)(rnd.Next(25, 46) * Math.Min(scale, 3d));
                if (weekend) count = (int)(count * 0.6);

                for (var i = 0; i < count; i++)
                {
                    var hour = PickHour(rnd);
                    var entryLocal = dayLocal.AddHours(hour).AddMinutes(rnd.Next(60));
                    var entryUtc = TurkeyTime.ToUtc(entryLocal);
                    var exitUtc = entryUtc.AddMinutes(PickDurationMinutes(rnd));
                    if (exitUtc > now.AddMinutes(-5)) continue; // gelecekte biten oturum üretme

                    var fee = FeeCalculator.Calculate(exitUtc - entryUtc, ctx.Tariffs, settings.FreeMinutes, settings.DailyMaxFee);
                    DateTime? paidAt = fee > 0m ? exitUtc.AddMinutes(-rnd.Next(1, 10)) : null;
                    var plate = rnd.NextDouble() < RegularShare
                        ? regulars[lot.Id][rnd.Next(RegularsPerLot)]
                        : RandomPlate(rnd);
                    var session = new ParkingSession
                    {
                        Plate = plate,
                        LotId = lot.Id,
                        ZoneId = lotZoneList[rnd.Next(lotZoneList.Count)].Id,
                        EntryTime = entryUtc,
                        ExitTime = exitUtc,
                        Fee = fee,
                        PaidAmount = fee,
                        IsPaid = true,
                        PaidAt = paidAt,
                        Status = SessionStatus.Completed
                    };
                    sessions.Add(session);

                    if (fee > 0m && paidAt.HasValue)
                    {
                        var isCard = rnd.NextDouble() < 0.7;
                        payments.Add(new Payment
                        {
                            Session = session,
                            Amount = fee,
                            Method = isCard ? PaymentMethod.Card : PaymentMethod.Cash,
                            Status = PaymentStatus.Success,
                            Provider = isCard ? "Mock" : "Gise",
                            TransactionId = TransactionPrefix + Guid.NewGuid().ToString("N").Substring(0, 12).ToUpperInvariant(),
                            CardLast4 = isCard ? "0008" : null,
                            Message = "Demo verisi",
                            CreatedAt = paidAt.Value
                        });
                    }
                }
            }
        }

        // İçerideki plakalar benzersizdir (bir araç aynı anda tek yerde olabilir)
        var insidePlates = (await db.ParkingSessions
            .Where(s => s.Status == SessionStatus.Active)
            .Select(s => s.Plate)
            .ToListAsync(ct)).ToHashSet(StringComparer.Ordinal);
        string NewInsidePlate()
        {
            string plate;
            do plate = RandomPlate(rnd); while (!insidePlates.Add(plate));
            return plate;
        }

        // Şu an içeride olan araçlar (her otoparkta birkaç tane)
        var activeCount = 0;
        foreach (var (lot, lotZoneList, capacity) in lotZones)
        {
            var perLot = Math.Min(Math.Max(2, capacity / 12), Math.Max(0, capacity - 2));
            for (var i = 0; i < perLot; i++)
            {
                sessions.Add(new ParkingSession
                {
                    Plate = NewInsidePlate(),
                    LotId = lot.Id,
                    ZoneId = lotZoneList[rnd.Next(lotZoneList.Count)].Id,
                    EntryTime = now.AddMinutes(-rnd.Next(10, 300)),
                    Status = SessionStatus.Active
                });
                activeCount++;
            }
        }

        // Terk edilmiş (azami süreyi aşan) araçlar — rastgele otoparklarda
        var abandonedCount = 3;
        for (var i = 0; i < abandonedCount; i++)
        {
            var (lot, lotZoneList, _) = lotZones[rnd.Next(lotZones.Count)];
            sessions.Add(new ParkingSession
            {
                Plate = NewInsidePlate(),
                LotId = lot.Id,
                ZoneId = lotZoneList[rnd.Next(lotZoneList.Count)].Id,
                EntryTime = now.AddHours(-(settings.AbandonedThresholdHours + rnd.Next(2, 49))),
                Status = SessionStatus.Active
            });
        }

        db.ParkingSessions.AddRange(sessions);
        db.Payments.AddRange(payments);
        await db.SaveChangesAsync(ct);

        // ---- Akıllı ulaşım örnek verisi (Konu 1) ----
        var fromUtc = TurkeyTime.ToUtc(todayLocal.AddDays(-30));
        await db.OccupancyObservations.Where(o => o.IsSample).ExecuteDeleteAsync(ct);
        var observationCount = 0;
        foreach (var (lot, _, capacity) in lotZones)
        {
            var lotSessions = sessions.Where(s => s.LotId == lot.Id).Select(s => (s.EntryTime, s.ExitTime)).ToList();
            var observations = OccupancyRecorder.FromSessions(lot.Id, capacity, lotSessions, fromUtc, now);
            db.OccupancyObservations.AddRange(observations);
            observationCount += observations.Count;
        }
        await db.GuidanceEvents.Where(g => g.IsSample).ExecuteDeleteAsync(ct);
        var guidance = SampleGuidance(rnd, lotZones.Select(x => x.Lot.Code).ToList(), todayLocal, now);
        db.GuidanceEvents.AddRange(guidance);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);

        var completed = sessions.Count - activeCount - abandonedCount;
        return new DemoDataResultDto(completed, payments.Count, activeCount, abandonedCount,
            $"Demo verisi yenilendi: {completed} tamamlanmış oturum, {payments.Count} ödeme, {activeCount} açık ve {abandonedCount} terk edilmiş oturum. " +
            $"Akıllı ulaşım için {observationCount} örnek doluluk gözlemi ve {guidance.Count} örnek yönlendirme kaydı eklendi.");
    }

    /// <summary>
    /// Önceki üretimin ödemelerini ve oturumlarını siler. Gerçek oturum her zaman bir geçiş olayıyla açılır; demo oturumunun
    /// geçiş olayı yoktur. Görevlinin sonradan işlem yaptığı demo aracı (çıkış, gerçek ödeme, cep ataması) korunur.
    /// </summary>
    private async Task RemovePreviousAsync(CancellationToken ct)
    {
        await db.Payments.Where(p => p.TransactionId != null && p.TransactionId.StartsWith(TransactionPrefix)).ExecuteDeleteAsync(ct);
        await db.ParkingSessions
            .Where(s => !s.IsManualEntry && s.ReservationId == null && s.SlotId == null
                        && !db.GateEvents.Any(e => e.SessionId == s.Id)
                        && !db.Payments.Any(p => p.SessionId == s.Id))
            .ExecuteDeleteAsync(ct);
    }

    /// <summary>
    /// Son 30 güne ait örnek yönlendirme kayıtları: kayıtların yaklaşık %35'inde en yakın otopark varışta dolu tahmin
    /// edilmiş ve sürücü başka otoparka yönelmiştir. Yalnızca demo içindir (IsSample).
    /// </summary>
    private static List<GuidanceEvent> SampleGuidance(Random rnd, List<string> lotCodes, DateTime todayLocal, DateTime nowUtc)
    {
        var result = new List<GuidanceEvent>();
        if (lotCodes.Count == 0) return result;
        var quarter = TimeSpan.FromMinutes(15).Ticks;
        for (var offset = 29; offset >= 0; offset--)
        {
            var day = todayLocal.AddDays(-offset);
            var weekend = day.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday;
            var count = weekend ? rnd.Next(4, 10) : rnd.Next(8, 19);
            for (var i = 0; i < count; i++)
            {
                var utc = TurkeyTime.ToUtc(day.AddHours(PickHour(rnd)).AddMinutes(rnd.Next(60)));
                if (utc > nowUtc) continue;
                var nearest = lotCodes[rnd.Next(lotCodes.Count)];
                var redirect = lotCodes.Count > 1 && rnd.NextDouble() < 0.35;
                var chosen = nearest;
                if (redirect)
                {
                    while (chosen == nearest) chosen = lotCodes[rnd.Next(lotCodes.Count)];
                }
                var nearestFree = redirect ? 0 : rnd.Next(2, 21);
                result.Add(new GuidanceEvent
                {
                    CreatedAt = new DateTime(utc.Ticks - utc.Ticks % quarter, DateTimeKind.Utc),
                    NearestLotCode = nearest,
                    ChosenLotCode = chosen,
                    NearestPredictedFree = nearestFree,
                    ChosenPredictedFree = redirect ? rnd.Next(3, 16) : nearestFree,
                    // Örnek: yakındaki başka bir otoparka 100–600 m ek yol (gerçek kayıtta tarayıcıdaki mesafe farkı)
                    DetourMeters = redirect ? rnd.Next(1, 7) * 100 : 0,
                    EtaMinutes = rnd.Next(5, 26),
                    Method = "model",
                    Redirected = redirect,
                    IsSample = true
                });
            }
        }
        return result;
    }

    private static int PickHour(Random rnd)
    {
        var total = HourWeights.Sum();
        var x = rnd.Next(total);
        for (var h = 0; h < HourWeights.Length; h++)
        {
            x -= HourWeights[h];
            if (x < 0) return h;
        }
        return 12;
    }

    private static int PickDurationMinutes(Random rnd)
    {
        var p = rnd.NextDouble();
        if (p < 0.15) return rnd.Next(5, 15);     // ücretsiz kısa duruş
        if (p < 0.55) return rnd.Next(20, 121);   // 20 dk - 2 saat
        if (p < 0.85) return rnd.Next(121, 301);  // 2 - 5 saat
        return rnd.Next(301, 601);                // 5 - 10 saat
    }

    private static string RandomPlate(Random rnd)
    {
        var city = rnd.Next(1, 82).ToString("00");
        var letterCount = rnd.Next(1, 4);
        var letters = new string(Enumerable.Range(0, letterCount).Select(_ => PlateLetters[rnd.Next(PlateLetters.Length)]).ToArray());
        var digitCount = letterCount switch
        {
            1 => 4,
            2 => rnd.Next(3, 5),
            _ => rnd.Next(2, 4)
        };
        var digits = new string(Enumerable.Range(0, digitCount).Select(_ => (char)('0' + rnd.Next(10))).ToArray());
        if (digits[0] == '0') digits = "1" + digits.Substring(1);
        return city + letters + digits;
    }
}

using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Rezervasyon: bölge + zaman aralığı + cep.
/// Cep oluştururken otomatik atanır (ücretsiz); sürücü kendisi seçerse ayarlardaki yer seçim ücreti eklenir.
/// Kapasite kuralı korunur: bölgedeki uygun cep sayısı − çakışan rezervasyon sayısı &gt; 0 olmalı
/// (bu özellikten önceki, cebi olmayan eski rezervasyonlar da kapasiteden düşer).
/// </summary>
public class ReservationService(AppDbContext db, ParkingService parking, IPaymentProvider provider, EmailNotifier emails, TimeProvider clock)
{
    public const int MaxDurationHours = 24;
    public const int MaxDaysAhead = 30;
    public const int MaxStaffList = 500;

    private DateTime Now => clock.GetUtcNow().UtcDateTime;

    /// <summary>
    /// lotCode boşsa varsayılan otopark (GAZI); bilinmeyen otopark → 404. slotType boşsa Standard.
    /// slotCode verilirse o cep uygun mu bakılır ve fiyata yer seçim ücreti eklenir.
    /// </summary>
    public async Task<ReservationQuoteDto> QuoteAsync(string? lotCode, string? zoneCode, SlotType? slotType, DateTime startTime, DateTime endTime,
        CancellationToken ct = default) =>
        await QuoteAsync(lotCode, zoneCode, slotType, startTime, endTime, null, ct);

    public async Task<ReservationQuoteDto> QuoteAsync(string? lotCode, string? zoneCode, SlotType? slotType, DateTime startTime, DateTime endTime,
        string? slotCode, CancellationToken ct = default)
    {
        var lot = await parking.ResolveLotAsync(lotCode, ct);
        var settings = await parking.GetSettingsAsync(ct);
        var selectionFee = settings.ReservationSlotSelectionFee;
        var type = slotType ?? SlotType.Standard;
        var start = TimeHelper.AsUtc(startTime);
        var end = TimeHelper.AsUtc(endTime);
        var error = ValidateRange(start, end, Now);
        if (error != null) return new ReservationQuoteDto(0m, false, error, SelectionFee: selectionFee);
        if (!lot.IsActive) return new ReservationQuoteDto(0m, false, "Bu otopark şu anda hizmet dışı.", SelectionFee: selectionFee);

        var zone = await FindZoneAsync(lot.Id, zoneCode, ct);
        if (zone == null) return new ReservationQuoteDto(0m, false, "Bölge bulunamadı.", SelectionFee: selectionFee);

        var baseAmount = CalculateAmount(settings, start, end);
        var free = await AvailableCountAsync(zone.Id, type, start, end, ct);
        var kind = type == SlotType.Disabled ? "engelli park yeri" : "cep";

        if (free <= 0)
            return new ReservationQuoteDto(baseAmount, false, $"Seçilen zaman aralığında bu bölgede ayrılabilir {kind} kalmadı.",
                baseAmount, 0m, selectionFee);

        // Sürücünün seçtiği cep
        if (!string.IsNullOrWhiteSpace(slotCode))
        {
            var (slot, reason) = await CheckChosenSlotAsync(zone, type, slotCode, start, end, ct);
            if (slot == null)
                return new ReservationQuoteDto(baseAmount + selectionFee, false, reason!, baseAmount, selectionFee, selectionFee, NormalizeCode(slotCode));
            return new ReservationQuoteDto(baseAmount + selectionFee, true,
                $"{slot.Code} cebi seçilen aralıkta sizin için ayrılabilir.", baseAmount, selectionFee, selectionFee, slot.Code);
        }

        // Otomatik atama
        var auto = await PickAutoSlotAsync(zone.Id, type, start, end, ct);
        return auto == null
            ? new ReservationQuoteDto(baseAmount, false, $"Seçilen zaman aralığında bu bölgede ayrılabilir {kind} kalmadı.",
                baseAmount, 0m, selectionFee)
            : new ReservationQuoteDto(baseAmount, true,
                $"{zone.Name} için seçilen aralıkta {free} {kind} ayrılabilir; cebiniz otomatik atanacak.", baseAmount, 0m, selectionFee);
    }

    public async Task<ReservationDto> CreateAsync(int userId, CreateReservationRequest req, CancellationToken ct = default)
    {
        var plate = PlateHelper.Normalize(req.Plate);
        if (!PlateHelper.IsValid(plate))
            throw AppException.BadRequest("Geçerli bir Türk plakası giriniz (ör. 34 ABC 123).");

        var start = TimeHelper.AsUtc(req.StartTime);
        var end = TimeHelper.AsUtc(req.EndTime);
        var error = ValidateRange(start, end, Now);
        if (error != null) throw AppException.BadRequest(error);

        var lot = await parking.ResolveLotAsync(req.LotCode, ct);
        if (!lot.IsActive) throw AppException.BadRequest("Bu otopark şu anda hizmet dışı.");
        var zone = await FindZoneAsync(lot.Id, req.ZoneCode, ct) ?? throw AppException.NotFound("Bölge bulunamadı.");
        var type = req.SlotType ?? SlotType.Standard;

        // Engelli park yeri yalnızca geçerli engelli izni olan plakaya ayrılabilir
        if (type == SlotType.Disabled && !await PermitRules.HasValidPermitAsync(db, plate, Now, ct))
            throw AppException.Forbidden("Engelli park yeri rezervasyonu için onaylı engelli izni gerekir");

        // Boş cep denetimi ile kayıt arasına başka rezervasyon giremez
        await using var tx = await WriteLock.ForLotAndPlateAsync(db, lot.Id, plate, ct);

        var plateOverlap = await db.Reservations.AnyAsync(r =>
            r.Plate == plate
            && (r.Status == ReservationStatus.PendingPayment || r.Status == ReservationStatus.Confirmed || r.Status == ReservationStatus.CheckedIn)
            && r.StartTime < end && r.EndTime > start, ct);
        if (plateOverlap)
            throw AppException.Conflict("Bu plaka için seçilen aralıkla çakışan bir rezervasyon zaten var.");

        var noCapacity = type == SlotType.Disabled
            ? "Seçilen zaman aralığında bu bölgede ayrılabilir engelli park yeri kalmadı."
            : "Seçilen zaman aralığında bu bölgede ayrılabilir cep kalmadı.";
        if (await AvailableCountAsync(zone.Id, type, start, end, ct) <= 0)
            throw AppException.Conflict(noCapacity);

        var settings = await parking.GetSettingsAsync(ct);
        var chosen = !string.IsNullOrWhiteSpace(req.SlotCode);
        ParkingSlot slot;
        if (chosen)
        {
            var (picked, reason) = await CheckChosenSlotAsync(zone, type, req.SlotCode!, start, end, ct);
            slot = picked ?? throw AppException.Conflict(reason!);
        }
        else
        {
            slot = await PickAutoSlotAsync(zone.Id, type, start, end, ct) ?? throw AppException.Conflict(noCapacity);
        }

        var selectionFee = chosen ? settings.ReservationSlotSelectionFee : 0m;
        var amount = CalculateAmount(settings, start, end) + selectionFee;
        var reservation = new Reservation
        {
            UserId = userId,
            Plate = plate,
            ZoneId = zone.Id,
            Zone = zone,
            SlotType = type,
            SlotId = slot.Id,
            Slot = slot,
            SlotChosen = chosen,
            SlotSelectionFee = selectionFee,
            StartTime = start,
            EndTime = end,
            Amount = amount,
            // Ücretsiz rezervasyon (saatlik ücret 0, yer seçimi yok) doğrudan onaylanır
            Status = amount > 0m ? ReservationStatus.PendingPayment : ReservationStatus.Confirmed,
            CreatedAt = Now
        };
        db.Reservations.Add(reservation);
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        // Ücretli rezervasyonun onayı ödemeyle gelir (PaymentService)
        if (reservation.Status == ReservationStatus.Confirmed) await emails.ReservationConfirmedAsync(reservation.Id);
        return ToDto(reservation);
    }

    /// <summary>
    /// "Yerimi kendim seçeyim" için bölgenin cepleri: türü uyan ve kullanımda olanlar, aralıkta uygun olup olmadıklarıyla.
    /// </summary>
    public async Task<List<ReservationSlotOptionDto>> GetSlotOptionsAsync(string? lotCode, string? zoneCode, SlotType? slotType,
        DateTime startTime, DateTime endTime, CancellationToken ct = default)
    {
        var lot = await parking.ResolveLotAsync(lotCode, ct);
        var zone = await FindZoneAsync(lot.Id, zoneCode, ct) ?? throw AppException.NotFound("Bölge bulunamadı.");
        var type = slotType ?? SlotType.Standard;
        var start = TimeHelper.AsUtc(startTime);
        var end = TimeHelper.AsUtc(endTime);
        var error = ValidateRange(start, end, Now);
        if (error != null) throw AppException.BadRequest(error);

        var taken = await TakenSlotIdsAsync(zone.Id, start, end, ct);
        var soon = StartsSoon(start);
        var slots = await db.ParkingSlots.AsNoTracking()
            .Where(s => s.ZoneId == zone.Id && s.IsActive && s.Type == type)
            .ToListAsync(ct);
        return slots
            .OrderBy(s => s.Code, StringComparer.Ordinal)
            .Select(s =>
            {
                string? reason = taken.Contains(s.Id) ? "Bu aralıkta ayrılmış"
                    : soon && s.IsOccupied ? "Şu an dolu"
                    : null;
                return new ReservationSlotOptionDto(s.Id, s.Code, s.Type, reason == null, reason, s.HasCharger);
            })
            .ToList();
    }

    public async Task<List<ReservationDto>> GetMyAsync(int userId, CancellationToken ct = default)
    {
        var list = await db.Reservations.AsNoTracking()
            .Include(r => r.Zone).ThenInclude(z => z!.Lot)
            .Include(r => r.Slot)
            .Where(r => r.UserId == userId)
            .OrderByDescending(r => r.StartTime)
            .ToListAsync(ct);
        return list.Select(ToDto).ToList();
    }

    /// <summary>
    /// Görevli listesi (salt okunur): lotId, period ve plate (içinde geçen) isteğe bağlı süzgeçlerdir.
    /// Bugün ve yaklaşan yakından uzağa, geçmiş ve dönemsiz liste yeniden eskiye sıralanır.
    /// </summary>
    public async Task<List<ReservationDto>> GetForStaffAsync(int? lotId, ReservationPeriod? period, string? plate, CancellationToken ct = default)
    {
        var query = db.Reservations.AsNoTracking()
            .Include(r => r.Zone).ThenInclude(z => z!.Lot)
            .Include(r => r.Slot)
            .AsQueryable();
        if (lotId != null) query = query.Where(r => r.Zone!.LotId == lotId);

        var today = TurkeyTime.ToLocal(Now).Date;
        var dayStart = TurkeyTime.ToUtc(today);
        var dayEnd = TurkeyTime.ToUtc(today.AddDays(1));
        query = period switch
        {
            ReservationPeriod.Today => query.Where(r => r.StartTime < dayEnd && r.EndTime > dayStart),
            ReservationPeriod.Upcoming => query.Where(r => r.StartTime >= dayEnd),
            ReservationPeriod.Past => query.Where(r => r.EndTime <= dayStart),
            _ => query
        };

        if (!string.IsNullOrWhiteSpace(plate))
        {
            var search = PlateHelper.Normalize(plate);
            if (search.Length == 0) return [];
            // Anonimleştirilmiş takma adlar rastgele harf içerir; aramada eşleşmemeli
            query = query.Where(r => r.Plate.Contains(search) && !r.Plate.Contains(PlateHelper.AnonymizedMarker));
        }

        query = period is ReservationPeriod.Today or ReservationPeriod.Upcoming
            ? query.OrderBy(r => r.StartTime).ThenBy(r => r.Id)
            : query.OrderByDescending(r => r.StartTime).ThenByDescending(r => r.Id);
        var list = await query.Take(MaxStaffList).ToListAsync(ct);
        return list.Select(ToDto).ToList();
    }

    public async Task<ReservationDto> CancelAsync(int userId, int reservationId, CancellationToken ct = default)
    {
        var plate = await db.Reservations.Where(x => x.Id == reservationId && x.UserId == userId).Select(x => x.Plate).FirstOrDefaultAsync(ct);
        await using var tx = await WriteLock.ForPlateAsync(db, plate ?? string.Empty, ct);

        var r = await db.Reservations.Include(x => x.Zone).ThenInclude(z => z!.Lot)
                    .Include(x => x.Slot)
                    .FirstOrDefaultAsync(x => x.Id == reservationId && x.UserId == userId, ct)
                ?? throw AppException.NotFound("Rezervasyon bulunamadı.");

        if (r.Status != ReservationStatus.PendingPayment && r.Status != ReservationStatus.Confirmed)
            throw AppException.BadRequest("Bu rezervasyon iptal edilemez (durum: " + r.Status + ").");

        // Başlangıç saatinden önce iptal → ön ödemenin tamamı karta iade edilir; başladıktan sonra iade yoktur
        var now = Now;
        if (r.PaidAt.HasValue && now < r.StartTime)
        {
            var paid = await db.Payments
                .Where(p => p.ReservationId == r.Id && p.Status == PaymentStatus.Success)
                .ToListAsync(ct);
            foreach (var payment in paid)
            {
                var refund = await provider.RefundAsync(payment.TransactionId, payment.Amount, ct);
                if (!refund.Success)
                    throw AppException.BadRequest("İade yapılamadı, rezervasyon iptal edilmedi: " + refund.Message);
                payment.Status = PaymentStatus.Refunded;
                payment.Message = refund.Message;
            }
            if (paid.Count > 0) r.RefundedAt = now;
        }

        r.Status = ReservationStatus.Cancelled;
        await db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);
        await emails.ReservationCancelledAsync(r.Id);
        return ToDto(r);
    }

    /// <summary>Otopark bilgisi için r.Zone.Lot, cep kodu için r.Slot yüklenmiş olmalıdır.</summary>
    public static ReservationDto ToDto(Reservation r) =>
        new(r.Id, r.Plate, r.Zone?.Lot?.Code, r.Zone?.Lot?.Name, r.Zone?.Code ?? string.Empty, r.Zone?.Name ?? string.Empty,
            r.SlotType, r.StartTime, r.EndTime, r.Amount, r.Status, r.CreatedAt,
            r.Slot?.Code, r.SlotChosen, r.SlotSelectionFee, r.PaidAt, r.RefundedAt);

    // ---------------- yardımcılar ----------------

    private static string? ValidateRange(DateTime start, DateTime end, DateTime now)
    {
        if (end <= start) return "Bitiş zamanı başlangıçtan sonra olmalıdır.";
        if (start < now.AddMinutes(-5)) return "Geçmiş bir zaman için rezervasyon yapılamaz.";
        if (start > now.AddDays(MaxDaysAhead)) return $"En fazla {MaxDaysAhead} gün sonrası için rezervasyon yapılabilir.";
        if ((end - start).TotalHours > MaxDurationHours) return $"Rezervasyon süresi en fazla {MaxDurationHours} saat olabilir.";
        return null;
    }

    private static string NormalizeCode(string code) => code.Trim().ToUpperInvariant();

    /// <summary>Bölge kodu otopark içinde benzersizdir.</summary>
    private async Task<Zone?> FindZoneAsync(int lotId, string? zoneCode, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(zoneCode)) return null;
        var code = NormalizeCode(zoneCode);
        return await db.Zones.Include(z => z.Lot).FirstOrDefaultAsync(z => z.LotId == lotId && z.Code == code, ct);
    }

    /// <summary>Saat başı ücret × yukarı yuvarlanmış saat.</summary>
    private static decimal CalculateAmount(SystemSettings settings, DateTime start, DateTime end)
    {
        var hours = Math.Max(1, (int)Math.Ceiling((end - start).TotalHours));
        return hours * settings.ReservationHourlyPrice;
    }

    /// <summary>
    /// Rezervasyon yakında başlıyorsa (araç erken gelebileceği pencere içinde) şu an dolu olan cep atanmaz/seçilemez.
    /// Daha ileri tarihli rezervasyonda bugünkü doluluk belirleyici değildir.
    /// </summary>
    private bool StartsSoon(DateTime start) => start <= Now.AddMinutes(ParkingService.ReservationEarlyArrivalMinutes);

    /// <summary>Aralıkla çakışan (PendingPayment/Confirmed/CheckedIn) ve cebi atanmış rezervasyonların cepleri.</summary>
    private async Task<HashSet<int>> TakenSlotIdsAsync(int zoneId, DateTime start, DateTime end, CancellationToken ct)
    {
        var ids = await db.Reservations
            .Where(r => r.ZoneId == zoneId
                        && r.SlotId != null
                        && (r.Status == ReservationStatus.PendingPayment || r.Status == ReservationStatus.Confirmed || r.Status == ReservationStatus.CheckedIn)
                        && r.StartTime < end && r.EndTime > start)
            .Select(r => r.SlotId!.Value)
            .ToListAsync(ct);
        return ids.ToHashSet();
    }

    /// <summary>
    /// Otomatik atama: aralıkta ayrılmamış, türü uyan, kullanımdaki cepler; önce şu an boş olanlar, şarj üniteli cepler
    /// en sona (elektrikli araçlara kalsın), sonra kod sırası. Sürücü şarjlı cebi kendisi seçebilir.
    /// </summary>
    private async Task<ParkingSlot?> PickAutoSlotAsync(int zoneId, SlotType type, DateTime start, DateTime end, CancellationToken ct)
    {
        var taken = await TakenSlotIdsAsync(zoneId, start, end, ct);
        var soon = StartsSoon(start);
        var candidates = await db.ParkingSlots
            .Where(s => s.ZoneId == zoneId && s.IsActive && s.Type == type)
            .ToListAsync(ct);
        return candidates
            .Where(s => !taken.Contains(s.Id) && !(soon && s.IsOccupied))
            .OrderBy(s => s.IsOccupied)
            .ThenBy(s => s.HasCharger)
            .ThenBy(s => s.Code, StringComparer.Ordinal)
            .FirstOrDefault();
    }

    /// <summary>Sürücünün seçtiği cep: bu bölgede, bu türde, kullanımda ve aralıkta boş olmalı.</summary>
    private async Task<(ParkingSlot? Slot, string? Reason)> CheckChosenSlotAsync(Zone zone, SlotType type, string slotCode,
        DateTime start, DateTime end, CancellationToken ct)
    {
        var code = NormalizeCode(slotCode);
        var slot = await db.ParkingSlots.FirstOrDefaultAsync(s => s.ZoneId == zone.Id && s.Code == code, ct);
        if (slot == null) return (null, $"{code} cebi {zone.Name} bölgesinde bulunamadı.");
        if (!slot.IsActive) return (null, $"{code} cebi kullanım dışı.");
        if (slot.Type != type)
            return (null, slot.Type == SlotType.Disabled
                ? $"{code} engelli park yeridir; engelli park yeri seçeneğini açın."
                : $"{code} engelli park yeri değil.");
        var taken = await TakenSlotIdsAsync(zone.Id, start, end, ct);
        if (taken.Contains(slot.Id)) return (null, $"{code} cebi seçilen aralıkta başka bir rezervasyona ayrılmış.");
        if (StartsSoon(start) && slot.IsOccupied) return (null, $"{code} cebi şu an dolu; başka bir cep seçin.");
        return (slot, null);
    }

    /// <summary>
    /// Bölgenin ilgili türdeki (Standard / Disabled) kullanımdaki cep sayısı − aynı türde çakışan
    /// (PendingPayment/Confirmed/CheckedIn) rezervasyon sayısı.
    /// </summary>
    private async Task<int> AvailableCountAsync(int zoneId, SlotType type, DateTime start, DateTime end, CancellationToken ct)
    {
        var capacity = await db.ParkingSlots.CountAsync(s => s.ZoneId == zoneId && s.IsActive && s.Type == type, ct);
        var overlapping = await db.Reservations.CountAsync(r =>
            r.ZoneId == zoneId
            && r.SlotType == type
            && (r.Status == ReservationStatus.PendingPayment || r.Status == ReservationStatus.Confirmed || r.Status == ReservationStatus.CheckedIn)
            && r.StartTime < end && r.EndTime > start, ct);
        return capacity - overlapping;
    }
}

using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Elektrikli araç (EA) şarj yerleri — Konu 1, akıllı ulaşım. Sayılar yönetmeliğe göre belirlenir:
/// <list type="bullet">
/// <item>Otopark Yönetmeliği (RG 22.07.2018/30486; 25.03.2021 tarihli değişiklik) md. 6(5): bölge/genel
/// otoparklar ile alışveriş merkezi otoparklarında park yeri sayısının <b>en az %10'u</b> şarj ünitesi dâhil EA
/// park yeri olur. md. 5(1)(j): 20 ve üzeri otopark gereken yapılarda en az %5, 1'den az olamaz.
/// Sistem ikisini de karşılayan tek kuralı uygular: <b>en az %10, yukarı yuvarlanır, en az 1</b>
/// (GAZI 28 → 3, HASTANE 60 → 6, MERKEZ 96 → 10, AVM 144 → 15).</item>
/// <item>Bina Yangın Yönetmeliği (RG 27.11.2026/33443, yürürlük 01.01.2028): kapalı otoparklarda dışarıya
/// doğrudan giriş-çıkışı olan katta en çok %20, diğer katlarda en çok %10 şarj yeri olabilir; bir kat
/// payını karşılayamazsa toplam oran korunarak diğer katlar kullanılır. Araçların asansörle taşındığı
/// otoparklarda şarj sistemi kurulamaz (projedeki otoparkların hiçbiri öyle değildir).</item>
/// </list>
/// Atama: yeni veritabanında seed sırasında; var olan veritabanında kural sürümü (<see cref="PolicyVersion"/>)
/// yükseldiğinde bir kez eksikler tamamlanır. Yöneticinin kaldırdığı yerleri sistem kendiliğinden geri koymaz;
/// yönetici panelinde eksik gösterilir ve "Yönetmeliğe göre tamamla" ile tamamlanabilir.
/// </summary>
public static class EvCharging
{
    /// <summary>Şarj yeri kuralının sürümü. 1 = kapasiteye göre 3/5/7, 2 = yönetmelik (%10 + kapalı otopark kat sınırı).</summary>
    public const int PolicyVersion = 2;

    /// <summary>Yönetmeliğe göre gereken en az şarj yeri sayısı: kapasitenin %10'u, yukarı yuvarlanır, en az 1.</summary>
    public static int RequiredForCapacity(int capacity) => capacity <= 0 ? 0 : (capacity + 9) / 10;

    /// <summary>Kapalı (binalı / çok katlı) olduğu bilinen otoparklar. Diğerlerinde birden fazla kat varsa kapalı sayılır.</summary>
    public static readonly IReadOnlySet<string> EnclosedLots = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "MERKEZ" };

    /// <summary>
    /// Hazır otoparklar için seçilmiş cepler (öncelik sırasıyla). Gereken sayıdan fazla olabilir; kat sınırına
    /// takılan cep atlanır, sıradaki kullanılır.
    /// </summary>
    public static readonly IReadOnlyDictionary<string, string[]> PreferredSlots = new Dictionary<string, string[]>
    {
        // C sırasının sağ ucu: fakülte binasının yanı (elektrik hattına yakın), çıkış yolunun kenarı
        ["GAZI"] = ["C06", "C07", "C08"],
        // Kapalı otopark: zemin kat (sokağa açılan kat, en çok %20 → 6) giriş tarafı;
        // kalan 4 yer B1 ve K1 katlarına (her biri en çok %10 → 3) rampaya yakın uca dağıtılır
        ["MERKEZ"] = ["ZM-11", "ZM-12", "ZM-13", "ZM-14", "ZM-15", "ZM-16", "B1-15", "B1-16", "K1-15", "K1-16"],
        // Açık otopark: F bölgesi, ana yol ve girişe en yakın uç (2. sıra 17–24, 1. sıra 06–12)
        ["AVM"] = ["F-17", "F-18", "F-19", "F-20", "F-21", "F-22", "F-23", "F-24",
                   "F-06", "F-07", "F-08", "F-09", "F-10", "F-11", "F-12"],
        // Ziyaretçi bölgesi 1. sıranın giriş tarafı
        ["HASTANE"] = ["Z09", "Z10", "Z11", "Z12", "Z13", "Z14"],
    };

    /// <summary>Otopark kapalı mı (Bina Yangın Yönetmeliği kat sınırları yalnız kapalı otoparklarda uygulanır).</summary>
    public static bool IsEnclosed(ParkingLot lot, IEnumerable<int> floors) =>
        EnclosedLots.Contains(lot.Code) || floors.Distinct().Count() > 1;

    /// <summary>
    /// Bir kattaki en çok şarj yeri sayısı. Açık otoparkta sınır yoktur; kapalı otoparkta zemin kat (dışarıya
    /// doğrudan giriş-çıkış) kat kapasitesinin %20'si, diğer katlar %10'u (aşağı yuvarlanır).
    /// </summary>
    public static int FloorCap(bool enclosed, int floor, int floorCapacity)
    {
        if (!enclosed) return int.MaxValue;
        return floor == 0 ? floorCapacity * 2 / 10 : floorCapacity / 10;
    }

    /// <summary>
    /// Otoparkı yönetmelikteki en az sayıya tamamlamak için şarj ünitesi eklenecek cepleri seçer (veritabanına yazmaz).
    /// Mevcut şarj yerleri korunur; yalnızca kullanımdaki standart cepler aday olur ve kat sınırı aşılmaz.
    /// </summary>
    public static List<ParkingSlot> PickAdditional(ParkingLot lot, IEnumerable<(ParkingSlot Slot, int Floor)> slots)
    {
        var active = slots.Where(x => x.Slot.IsActive).ToList();
        var need = RequiredForCapacity(active.Count) - active.Count(x => x.Slot.HasCharger);
        if (need <= 0) return new List<ParkingSlot>();

        var enclosed = IsEnclosed(lot, active.Select(x => x.Floor));
        var floorCapacity = active.GroupBy(x => x.Floor).ToDictionary(g => g.Key, g => g.Count());
        var used = active.Where(x => x.Slot.HasCharger).GroupBy(x => x.Floor).ToDictionary(g => g.Key, g => g.Count());

        var picked = new List<ParkingSlot>();
        foreach (var c in OrderCandidates(lot, active.Where(x => !x.Slot.HasCharger && x.Slot.Type == SlotType.Standard)))
        {
            if (picked.Count == need) break;
            used.TryGetValue(c.Floor, out var u);
            if (u >= FloorCap(enclosed, c.Floor, floorCapacity[c.Floor])) continue;
            used[c.Floor] = u + 1;
            picked.Add(c.Slot);
        }
        return picked;
    }

    /// <summary>
    /// Cebe şarj ünitesi eklenebilir mi? Kapalı otoparkta kat sınırı doluysa nedenini döndürür, eklenebilirse null.
    /// </summary>
    public static string? CheckCanAdd(ParkingLot lot, IEnumerable<(ParkingSlot Slot, int Floor)> slots, ParkingSlot slot, int floor)
    {
        var active = slots.Where(x => x.Slot.IsActive).ToList();
        if (!IsEnclosed(lot, active.Select(x => x.Floor))) return null;
        var floorCapacity = active.Count(x => x.Floor == floor);
        var cap = FloorCap(true, floor, floorCapacity);
        var used = active.Count(x => x.Floor == floor && x.Slot.HasCharger && x.Slot.Id != slot.Id);
        if (used < cap) return null;
        var ratio = floor == 0 ? "%20" : "%10";
        return $"Bu katta en çok {cap} şarj yeri olabilir (kapalı otoparkta {(floor == 0 ? "dışarıya açılan katta" : "bu tür katlarda")} " +
               $"kat kapasitesinin {ratio}'u — Bina Yangın Yönetmeliği). Başka bir kattaki cebi seçin.";
    }

    /// <summary>Yeni oluşturulan (henüz kaydedilmemiş) otoparka yönetmelikteki şarj yerlerini işaretler.</summary>
    public static int ApplyDefaults(ParkingLot lot)
    {
        var picked = PickAdditional(lot, lot.Zones.SelectMany(z => z.Slots.Select(s => (s, z.Floor))));
        foreach (var s in picked) s.HasCharger = true;
        return picked.Count;
    }

    /// <summary>Tek otoparkı yönetmelikteki en az sayıya tamamlar (kaydetmez). Eklenen cepleri döndürür.</summary>
    public static List<ParkingSlot> Complete(ParkingLot lot)
    {
        var picked = PickAdditional(lot, lot.Zones.SelectMany(z => z.Slots.Select(s => (s, z.Floor))));
        foreach (var s in picked) s.HasCharger = true;
        return picked;
    }

    /// <summary>
    /// Var olan veritabanında kural sürümü eskiyse (ör. 3/5/7 ile atanmış ya da hiç atanmamış) her otoparkı
    /// yönetmelikteki en az sayıya bir kez tamamlar ve sürümü kaydeder. Eklenen cep sayısını döndürür.
    /// </summary>
    public static async Task<int> EnsurePolicyAsync(AppDbContext db, ILogger logger, CancellationToken ct = default)
    {
        var settings = await db.Settings.FirstOrDefaultAsync(ct);
        if (settings is null || settings.EvPolicyVersion >= PolicyVersion) return 0;

        var lots = await db.ParkingLots
            .Include(l => l.Zones).ThenInclude(z => z.Slots)
            .ToListAsync(ct);
        var total = 0;
        foreach (var lot in lots)
        {
            var picked = Complete(lot);
            total += picked.Count;
            if (picked.Count > 0)
                logger.LogInformation("Şarj yerleri yönetmeliğe göre tamamlandı: {Lot} → {Slots}", lot.Code,
                    string.Join(", ", picked.Select(s => s.Code)));
        }
        settings.EvPolicyVersion = PolicyVersion;
        await db.SaveChangesAsync(ct);
        return total;
    }

    private static IEnumerable<(ParkingSlot Slot, int Floor)> OrderCandidates(ParkingLot lot, IEnumerable<(ParkingSlot Slot, int Floor)> candidates)
    {
        var list = candidates.ToList();
        var rank = PreferredSlots.TryGetValue(lot.Code, out var preferred)
            ? preferred.Select((code, i) => (code, i)).ToDictionary(x => x.code, x => x.i, StringComparer.OrdinalIgnoreCase)
            : new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);

        // Önce krokiye göre seçilmiş cepler, sonra girişe en yakın olanlar (önce zemin kata yakın kat), sonra kod sırası
        var (ex, ey) = EntryPoint(lot);
        return list
            .OrderBy(x => rank.TryGetValue(x.Slot.Code, out var r) ? r : int.MaxValue)
            .ThenBy(x => Math.Abs(x.Floor))
            .ThenBy(x => Distance(x.Slot, ex, ey))
            .ThenBy(x => x.Slot.Code, StringComparer.Ordinal);
    }

    private static (double X, double Y) EntryPoint(ParkingLot lot)
    {
        var entry = LotJson.Decor(lot).FirstOrDefault(d => string.Equals(d.Type, "entry", StringComparison.OrdinalIgnoreCase));
        return entry is null ? (0, lot.MapHeight / 2.0) : (entry.X + entry.W / 2.0, entry.Y + entry.H / 2.0);
    }

    private static double Distance(ParkingSlot s, double x, double y)
    {
        var dx = s.MapX + s.MapW / 2.0 - x;
        var dy = s.MapY + s.MapH / 2.0 - y;
        return Math.Sqrt(dx * dx + dy * dy);
    }
}

using System.Collections.Concurrent;

namespace OtoparkSistemi.Api.Services;

/// <summary>Hesap başına başarısız giriş sınırı ayarları (appsettings.json → "RateLimiting:LoginAccount").</summary>
public sealed class LoginThrottleOptions
{
    /// <summary>Pencere içinde izin verilen en fazla başarısız deneme. Aşılınca hesap pencere bitene kadar kilitlenir.</summary>
    public int MaxFailures { get; set; } = 5;

    /// <summary>Pencere süresi (dakika). İlk başarısız denemeyle başlar.</summary>
    public int WindowMinutes { get; set; } = 15;
}

/// <summary>
/// E-posta (hesap) başına başarısız giriş sayacı. IP başına istek sınırını tamamlar: farklı IP'lerden aynı hesaba
/// yapılan parola denemelerini de durdurur. Kilit, hesabın var olup olmamasından bağımsız uygulanır; böylece
/// yanıt (429) hangi e-postaların kayıtlı olduğunu ele vermez. Başarılı giriş sayacı sıfırlar.
/// Sayaç bellekte tutulur (tek sunucu örneği için yeterli; yeniden başlatmada sıfırlanır).
/// </summary>
public sealed class LoginThrottle(LoginThrottleOptions options, TimeProvider clock)
{
    private const int PruneThreshold = 10_000;
    private readonly ConcurrentDictionary<string, Entry> _entries = new(StringComparer.Ordinal);

    private int MaxFailures => Math.Max(1, options.MaxFailures);
    private TimeSpan Window => TimeSpan.FromMinutes(Math.Max(1, options.WindowMinutes));

    /// <summary>Hesap kilitliyse 429 fırlatır. Mesaj kalan süreyi dakika olarak verir.</summary>
    public void EnsureAllowed(string email)
    {
        if (!_entries.TryGetValue(email, out var entry)) return;
        var now = clock.GetUtcNow();
        lock (entry)
        {
            if (now - entry.WindowStart >= Window)
                return;
            if (entry.Failures < MaxFailures)
                return;
            var minutes = (int)Math.Ceiling((entry.WindowStart + Window - now).TotalMinutes);
            throw AppException.TooManyRequests(
                $"Çok fazla başarısız giriş denemesi yapıldı. {Math.Max(1, minutes)} dakika sonra tekrar deneyin.");
        }
    }

    /// <summary>Başarısız denemeyi sayar. Pencere dolmuşsa yeni pencere başlatır.</summary>
    public void RecordFailure(string email)
    {
        var now = clock.GetUtcNow();
        if (_entries.Count > PruneThreshold) Prune(now);
        var entry = _entries.GetOrAdd(email, _ => new Entry(now));
        lock (entry)
        {
            if (now - entry.WindowStart >= Window)
            {
                entry.WindowStart = now;
                entry.Failures = 0;
            }
            entry.Failures++;
        }
    }

    /// <summary>Başarılı girişten sonra hesabın sayacını siler.</summary>
    public void Reset(string email) => _entries.TryRemove(email, out _);

    private void Prune(DateTimeOffset now)
    {
        foreach (var (key, entry) in _entries)
            if (now - entry.WindowStart >= Window)
                _entries.TryRemove(key, out _);
    }

    private sealed class Entry(DateTimeOffset windowStart)
    {
        public DateTimeOffset WindowStart { get; set; } = windowStart;
        public int Failures { get; set; }
    }
}

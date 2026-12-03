using System.Numerics;
using System.Security.Cryptography;

namespace OtoparkSistemi.Api.Services;

/// <summary>Tamsayı gürültü kaynağı (ölçek kesirle: b = num/den). Testlerde sıfır gürültüyle değiştirilebilir.</summary>
public interface IDiscreteNoise
{
    long Sample(long scaleNumerator, long scaleDenominator);
}

/// <summary>
/// Kesin (exact) ayrık Laplace örnekleyici — Canonne, Kamath, Steinke (2020), "The Discrete Gaussian for
/// Differential Privacy", Algoritma 1 ve 2. OpenDP de tamsayı sayımlarda Laplace mekanizmasını bu yöntemle uygular.
///
/// Neden elle yazılmış kayan noktalı Laplace değil:
/// <list type="bullet">
/// <item>Kayan noktalı Laplace örneklemesi (ör. −b·ln(U)) çıktının en düşük bitlerinden gerçek değeri sızdırabilir
/// (Mironov 2012). Bu sınıf yalnızca tamsayı aritmetiği ve kesirli Bernoulli denemeleri kullanır.</item>
/// <item>Rastgelelik <see cref="RandomNumberGenerator"/> (kriptografik) kaynağındandır; <see cref="Random"/> kullanılmaz.</item>
/// </list>
/// Çıktı dağılımı: P[Z = z] ∝ exp(−|z| / b), b = <c>scaleNumerator / scaleDenominator</c>.
/// Duyarlılığı Δ olan tamsayı sorguya b = Δ/ε ölçekli gürültü eklemek ε-diferansiyel mahremiyet sağlar.
/// </summary>
public sealed class DiscreteLaplaceSampler : IDiscreteNoise
{
    private readonly Func<long, long> _uniform;

    /// <param name="uniform">Test için: [0, n) aralığında düzgün tamsayı. Verilmezse kriptografik kaynak.</param>
    public DiscreteLaplaceSampler(Func<long, long>? uniform = null)
    {
        _uniform = uniform ?? SecureUniform;
    }

    /// <summary>Ölçek kesirle verilir (b = num/den). Her ikisi de pozitif olmalıdır.</summary>
    public long Sample(long scaleNumerator, long scaleDenominator)
    {
        if (scaleNumerator <= 0 || scaleDenominator <= 0)
            throw new ArgumentOutOfRangeException(nameof(scaleNumerator), "Ölçek pozitif olmalıdır.");
        var g = (long)BigInteger.GreatestCommonDivisor(scaleNumerator, scaleDenominator);
        var t = scaleNumerator / g;   // CKS20 Algoritma 2'deki t
        var s = scaleDenominator / g; // CKS20 Algoritma 2'deki s  (ölçek = t/s)

        while (true)
        {
            var u = _uniform(t);
            if (!BernoulliExp(u, t)) continue;

            long v = 0;
            while (BernoulliExpAtMostOne(1, 1)) v++;

            var x = checked(u + t * v);
            var y = x / s;
            var negative = Bernoulli(1, 2);
            if (negative && y == 0) continue;
            return negative ? -y : y;
        }
    }

    /// <summary>ε = num/den (ondalık, kesin) ve duyarlılık k için ölçek k/ε = k·den/num.</summary>
    public static (long Numerator, long Denominator) ScaleFor(decimal epsilon, int sensitivity)
    {
        if (epsilon <= 0m) throw new ArgumentOutOfRangeException(nameof(epsilon), "ε pozitif olmalıdır.");
        if (sensitivity < 1) throw new ArgumentOutOfRangeException(nameof(sensitivity), "Duyarlılık en az 1 olmalıdır.");
        var (num, den) = ToRational(epsilon);
        return (checked(sensitivity * den), num);
    }

    /// <summary>Ondalık sayıyı kesin kesire çevirir: 0.5 → (1, 2), 1.25 → (5, 4).</summary>
    public static (long Numerator, long Denominator) ToRational(decimal value)
    {
        var places = DecimalPlaces(value);
        long den = 1;
        for (var i = 0; i < places; i++) den = checked(den * 10);
        var num = (long)decimal.Round(value * den, 0);
        var g = (long)BigInteger.GreatestCommonDivisor(num, den);
        return g == 0 ? (num, den) : (num / g, den / g);
    }

    /// <summary>Anlamlı ondalık basamak sayısı (sondaki sıfırlar sayılmaz).</summary>
    public static int DecimalPlaces(decimal value)
    {
        value /= 1.000000000000000000000000000000000m; // sondaki sıfırları atar
        return (decimal.GetBits(value)[3] >> 16) & 0xFF;
    }

    /// <summary>Ayrık Laplace (ölçek b) için beklenen mutlak hata: 2·e^(−1/b) / (1 − e^(−2/b)).</summary>
    public static double ExpectedAbsoluteError(double scale)
    {
        if (scale <= 0) return 0;
        var q = Math.Exp(-1.0 / scale);
        return 2 * q / (1 - q * q);
    }

    // ---------------- CKS20 yardımcıları ----------------

    /// <summary>Bernoulli(num/den), 0 ≤ num ≤ den.</summary>
    private bool Bernoulli(long num, long den) => _uniform(den) < num;

    /// <summary>Bernoulli(exp(−γ)), γ = num/den ∈ [0, 1] (Algoritma 1).</summary>
    private bool BernoulliExpAtMostOne(long num, long den)
    {
        long k = 1;
        while (Bernoulli(num, checked(den * k))) k++;
        return k % 2 == 1;
    }

    /// <summary>Bernoulli(exp(−γ)), γ = num/den ≥ 0.</summary>
    private bool BernoulliExp(long num, long den)
    {
        while (num > den)
        {
            if (!BernoulliExpAtMostOne(1, 1)) return false;
            num -= den;
        }
        return BernoulliExpAtMostOne(num, den);
    }

    /// <summary>Kriptografik kaynaktan [0, n) aralığında düzgün tamsayı (reddetmeli örnekleme).</summary>
    public static long SecureUniform(long n)
    {
        if (n <= 0) throw new ArgumentOutOfRangeException(nameof(n));
        if (n == 1) return 0;
        if (n <= int.MaxValue) return RandomNumberGenerator.GetInt32((int)n);

        var un = (ulong)n;
        var limit = ulong.MaxValue - (ulong.MaxValue % un + 1) % un; // [0, limit] aralığı n'in tam katı
        Span<byte> buffer = stackalloc byte[8];
        while (true)
        {
            RandomNumberGenerator.Fill(buffer);
            var value = BitConverter.ToUInt64(buffer);
            if (value <= limit) return (long)(value % un);
        }
    }
}

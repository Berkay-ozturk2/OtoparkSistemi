using System.Globalization;
using System.Text;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed class AggregateReport(DateOnly from, DateOnly through, bool isMock, OccupancyReport occupancy, RevenueReport revenue)
{
    private static readonly CultureInfo Turkish = CultureInfo.GetCultureInfo("tr-TR");
    public DateOnly From { get; } = from;
    public DateOnly Through { get; } = through;
    public bool IsMock { get; } = isMock;
    public OccupancyReport Occupancy { get; } = occupancy;
    public RevenueReport Revenue { get; } = revenue;
    public string PeriodLabel => $"{From:dd.MM.yyyy} - {Through:dd.MM.yyyy}";
    public string SourceLabel => IsMock ? "Örnek veri · Tüm otoparklar" : "Tüm otoparklar";
    public string RevenueLabel => Money(Revenue.Total);
    public string StayLabel => $"{Occupancy.AverageDurationMinutes.ToString("0.#", Turkish)} dk";
    public const string DailyPeakNote = "Günlük pik saat, en çok girişin kaydedildiği saattir.";
    public IReadOnlyList<ReportMetric> Methods { get; } = revenue.ByMethod.Select(method => new ReportMetric(
        method.Method == PaymentMethod.Cash ? "Nakit" : "Kart", Money(method.Amount),
        revenue.Total > 0 ? (double)(method.Amount / revenue.Total * 100) : 0)).ToArray();
    public ReportPlot HourlyPlot { get; } = new("Saatlik ortalama doluluk", "%", 100, false,
        occupancy.Hourly.OrderBy(item => item.Hour).Select(item => new ReportPoint($"{item.Hour:00}:00", item.AverageOccupancyRate * 100)).ToArray());
    public ReportPlot DailyPlot { get; } = new("Günlere göre girişlerin pik saati", "saat", 24, false,
        occupancy.Daily.Select(item => new ReportPoint(ShortDate(item.Date), item.PeakHour)).ToArray());
    public ReportPlot RevenuePlot { get; } = new("Günlük ciro", "TL", null, true,
        revenue.Series.Select(item => new ReportPoint(ShortDate(item.Period), (double)item.Amount)).ToArray());

    public byte[] CreateCsv()
    {
        var csv = new StringBuilder();
        AddRow("Bölüm", "Dönem / gösterge", "Değer", "Birim");
        AddRow("Rapor", "Tarih aralığı", PeriodLabel, "");
        AddRow("Rapor", "Veri kaynağı", SourceLabel, "");
        AddRow("Doluluk", "Toplam giriş", Occupancy.TotalEntries.ToString(Turkish), "adet");
        AddRow("Doluluk", "Ortalama kalış", Number(Occupancy.AverageDurationMinutes), "dk");
        foreach (var item in Occupancy.Hourly)
        {
            AddRow("Saatlik doluluk", $"{item.Hour:00}:00", Number(item.AverageOccupancyRate * 100), "%");
            AddRow("Saatlik giriş", $"{item.Hour:00}:00", item.Entries.ToString(Turkish), "adet");
        }
        foreach (var item in Occupancy.Daily)
        {
            AddRow("Günlük pik saat", item.Date, item.PeakHour is { } hour ? $"{hour:00}:00" : "", "");
            AddRow("Günlük giriş", item.Date, item.Entries.ToString(Turkish), "adet");
        }
        AddRow("Gelir", "Toplam tahsilat", Revenue.Total.ToString("0.00", Turkish), "TL");
        AddRow("Gelir", "Ödeme sayısı", Revenue.Count.ToString(Turkish), "adet");
        foreach (var item in Revenue.Series)
            AddRow("Günlük ciro", item.Period, item.Amount.ToString("0.00", Turkish), "TL");
        foreach (var item in Revenue.ByMethod)
            AddRow("Ödeme dağılımı", item.Method == PaymentMethod.Cash ? "Nakit" : "Kart",
                item.Amount.ToString("0.00", Turkish), "TL");
        return Encoding.UTF8.GetPreamble().Concat(Encoding.UTF8.GetBytes(csv.ToString())).ToArray();

        void AddRow(string section, string label, string value, string unit) =>
            csv.AppendJoin(';', Escape(section), Escape(label), Escape(value), Escape(unit)).Append("\r\n");
    }

    private static string Number(double value) => value.ToString("0.##", Turkish);
    private static string Money(decimal value) => $"{value.ToString("N2", Turkish)} TL";
    private static string ShortDate(string value) => DateOnly.TryParseExact(value, "yyyy-MM-dd", CultureInfo.InvariantCulture,
        DateTimeStyles.None, out var date) ? date.ToString("dd.MM", Turkish) : value;

    private static string Escape(string value)
    {
        var leading = value.TrimStart();
        if (leading.Length > 0 && "=+@-".Contains(leading[0])
            && !decimal.TryParse(value, NumberStyles.Number, Turkish, out _))
            value = "'" + value;
        return $"\"{value.Replace("\"", "\"\"")}\"";
    }
}

public sealed record ReportMetric(string Label, string Amount, double Percent);
public sealed record ReportPlot(string Title, string Unit, double? MaxValue, bool IsColumn, IReadOnlyList<ReportPoint> Points);
public sealed record ReportPoint(string Label, double? Value);

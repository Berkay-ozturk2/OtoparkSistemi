using System.Globalization;
using System.Security;
using System.Text;
using OtoparkSistemi.Desktop.Core.Api;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace OtoparkSistemi.Desktop.Services;

internal static class ReportPdf
{
    private static readonly CultureInfo Turkish = CultureInfo.GetCultureInfo("tr-TR");

    public static byte[] Create(AggregateReport report)
    {
        QuestPDF.Settings.License = LicenseType.Community;
        return Document.Create(document =>
        {
            document.Page(page =>
            {
                Configure(page, report, "Doluluk raporu");
                page.Content().Column(column =>
                {
                    column.Spacing(13);
                    column.Item().Text($"Toplam giriş {report.Occupancy.TotalEntries}   ·   Ortalama kalış {report.StayLabel}").SemiBold();
                    AddPlot(column, report.HourlyPlot);
                    AddPlot(column, report.DailyPlot);
                    column.Item().Text(AggregateReport.DailyPeakNote).FontColor("#475569");
                });
            });
            document.Page(page =>
            {
                Configure(page, report, "Gelir raporu");
                page.Content().Column(column =>
                {
                    column.Spacing(13);
                    column.Item().Text($"Toplam tahsilat {report.RevenueLabel}   ·   {report.Revenue.Count} başarılı ödeme").SemiBold();
                    AddPlot(column, report.RevenuePlot);
                    column.Item().Text("Ödeme yöntemine göre dağılım").FontSize(14).SemiBold();
                    foreach (var method in report.Methods)
                        column.Item().BorderBottom(1).BorderColor("#CBD5E1").PaddingBottom(6).Row(row =>
                        {
                            row.RelativeItem().Text(method.Label);
                            row.RelativeItem().AlignRight().Text($"{method.Amount}   ·   %{method.Percent.ToString("0.#", Turkish)}");
                        });
                });
            });
        }).GeneratePdf();
    }

    private static void Configure(PageDescriptor page, AggregateReport report, string title)
    {
        page.Size(PageSizes.A4);
        page.Margin(38);
        page.DefaultTextStyle(style => style.FontFamily("Lato").FontSize(11).FontColor("#15253A"));
        page.Header().PaddingBottom(20).Column(column =>
        {
            column.Spacing(5);
            column.Item().Text("Otopark Sistemi").FontSize(12).SemiBold().FontColor("#206384");
            column.Item().Text(title).FontSize(24).Bold();
            column.Item().Text($"{report.PeriodLabel} · {report.SourceLabel}").FontColor("#475569");
            column.Item().PaddingTop(6).LineHorizontal(1).LineColor("#CBD5E1");
        });
        page.Footer().LineHorizontal(1).LineColor("#CBD5E1");
    }

    private static void AddPlot(ColumnDescriptor column, ReportPlot plot)
    {
        var title = plot.Unit == "saat" ? plot.Title : $"{plot.Title} ({plot.Unit})";
        column.Item().Text(title).FontSize(13).SemiBold();
        column.Item().Height(158).Svg(CreateSvg(plot));
    }

    private static string CreateSvg(ReportPlot plot)
    {
        const double left = 54, right = 502, top = 10, bottom = 135;
        var ceiling = plot.Points.Select(point => point.Value ?? 0).DefaultIfEmpty().Max();
        var maximum = plot.MaxValue ?? Math.Max(1, ceiling);
        var count = plot.Points.Count;
        var svg = new StringBuilder("<svg xmlns='http://www.w3.org/2000/svg' width='520' height='165' viewBox='0 0 520 165'>");
        double X(int index) => plot.IsColumn ? left + (index + 0.5) * (right - left) / Math.Max(1, count)
            : count < 2 ? (left + right) / 2 : left + index * (right - left) / (count - 1);
        double Y(double value) => bottom - Math.Clamp(value, 0, maximum) / maximum * (bottom - top);
        string L(double value) => value.ToString("0.##", CultureInfo.InvariantCulture);
        void Append(FormattableString value) => svg.Append(value.ToString(CultureInfo.InvariantCulture));

        for (var index = 0; index <= 4; index++)
        {
            var value = maximum * index / 4;
            var y = Y(value);
            var label = plot.Unit == "saat" ? $"{value:00}:00" : value.ToString(plot.Unit == "TL" ? "0.#" : "0", Turkish);
            Append($"<path d='M{L(left)} {L(y)} H{L(right)}' stroke='#DDE5ED'/>");
            Append($"<text x='49' y='{L(y + 3)}' text-anchor='end' font-family='Lato' font-size='9' fill='#475569'>{label}</text>");
        }
        var tickStep = Math.Max(1, (int)Math.Ceiling(count / 7d));
        for (var index = 0; index < count; index++)
        {
            var point = plot.Points[index];
            var x = X(index);
            if (index % tickStep == 0)
                Append($"<text x='{L(x)}' y='152' text-anchor='middle' font-family='Lato' font-size='9' fill='#475569'>{SecurityElement.Escape(point.Label)}</text>");
            if (point.Value is not double value) continue;
            var y = Y(value);
            if (plot.IsColumn)
            {
                var width = Math.Min(28, (right - left) / Math.Max(1, count) * 0.68);
                Append($"<rect x='{L(x - width / 2)}' y='{L(y)}' width='{L(width)}' height='{L(bottom - y)}' fill='#206384'/>");
            }
            else
            {
                if (index > 0 && plot.Points[index - 1].Value is double previous)
                    Append($"<path d='M{L(X(index - 1))} {L(Y(previous))} L{L(x)} {L(y)}' stroke='#206384' stroke-width='1.7' fill='none'/>");
                if (count <= 62)
                    Append($"<circle cx='{L(x)}' cy='{L(y)}' r='2' fill='#206384'/>");
            }
        }
        return svg.Append("</svg>").ToString();
    }
}

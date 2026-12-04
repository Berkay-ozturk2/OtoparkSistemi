using System.Globalization;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using LiveChartsCore.Defaults;
using LiveChartsCore.SkiaSharpView;
using LiveChartsCore.SkiaSharpView.Painting;
using OtoparkSistemi.Desktop.Core.Api;
using SkiaSharp;

namespace OtoparkSistemi.Desktop.Controls;

public partial class ReportPlotControl : UserControl
{
    public ReportPlotControl() => InitializeComponent();

    private void Refresh(object sender, RoutedEventArgs e) => Apply();
    private void Refresh(object sender, DependencyPropertyChangedEventArgs e) => Apply();

    private void Apply()
    {
        if (Chart is null || DataContext is not ReportPlot plot || !IsLoaded) return;
        var accent = GetColor("DesktopAccentBrush");
        var muted = GetColor("DesktopMutedTextBrush");
        var step = Math.Max(1, (int)Math.Ceiling(plot.Points.Count / 8d));
        Chart.AnimationsSpeed = TimeSpan.Zero;
        Chart.XAxes = [new Axis
        {
            LabelsPaint = new SolidColorPaint(muted),
            MinStep = step, ForceStepToMin = true,
            Labeler = value =>
            {
                var index = (int)Math.Round(value);
                return index >= 0 && index < plot.Points.Count && index % step == 0 ? plot.Points[index].Label : "";
            }
        }];
        Chart.YAxes = [new Axis
        {
            MinLimit = 0, MaxLimit = plot.MaxValue, LabelsPaint = new SolidColorPaint(muted),
            SeparatorsPaint = new SolidColorPaint(GetColor("DesktopBorderBrush")),
            Labeler = value => FormatAxis(value, plot.Unit)
        }];
        var points = plot.Points.Select((point, index) => new ObservablePoint(index, point.Value)).ToArray();
        if (plot.IsColumn)
            Chart.Series = [new ColumnSeries<ObservablePoint> { Name = plot.Title, Values = points, Fill = new SolidColorPaint(accent) }];
        else
            Chart.Series = [new LineSeries<ObservablePoint>
            {
                Name = plot.Title, Values = points, GeometrySize = plot.Points.Count > 62 ? 0 : 5,
                Stroke = new SolidColorPaint(accent) { StrokeThickness = 2 },
                GeometryFill = new SolidColorPaint(accent), GeometryStroke = null,
                Fill = null, LineSmoothness = 0
            }];
    }

    private static string FormatAxis(double value, string unit) => unit switch
    {
        "%" => $"%{value:0}",
        "saat" => $"{value:00}:00",
        "araç" => value.ToString("N0", CultureInfo.GetCultureInfo("tr-TR")),
        _ => $"{value.ToString("N0", CultureInfo.GetCultureInfo("tr-TR"))} TL"
    };

    private SKColor GetColor(string key)
    {
        var color = ((SolidColorBrush)FindResource(key)).Color;
        return new SKColor(color.R, color.G, color.B, color.A);
    }
}

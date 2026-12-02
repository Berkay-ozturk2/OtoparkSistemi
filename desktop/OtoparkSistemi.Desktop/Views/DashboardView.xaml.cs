using System.ComponentModel;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using LiveChartsCore.Defaults;
using LiveChartsCore.SkiaSharpView;
using LiveChartsCore.SkiaSharpView.Painting;
using OtoparkSistemi.Desktop.Core.ViewModels;
using SkiaSharp;

namespace OtoparkSistemi.Desktop.Views;

public partial class DashboardView : UserControl
{
    private DashboardViewModel? _dashboard;
    private LineSeries<ObservablePoint>? _line;

    public DashboardView() => InitializeComponent();

    private void Connect(object sender, RoutedEventArgs e)
    {
        if (_dashboard is not null || DataContext is not DashboardViewModel dashboard) return;
        _dashboard = dashboard;
        var accent = GetColor("DesktopAccentBrush");
        _line = new LineSeries<ObservablePoint>
        {
            Name = "Doluluk (%)",
            Stroke = new SolidColorPaint(accent) { StrokeThickness = 2.5f },
            Fill = new SolidColorPaint(accent.WithAlpha(27)),
            GeometrySize = 5,
            GeometryFill = new SolidColorPaint(accent),
            GeometryStroke = null,
            LineSmoothness = 0
        };
        OccupancyChart.XAxes = [new Axis
        {
            MinLimit = 0, MaxLimit = 23, MinStep = 3, ForceStepToMin = true,
            Labeler = value => $"{value:00}:00",
            LabelsPaint = new SolidColorPaint(GetColor("DesktopMutedTextBrush"))
        }];
        OccupancyChart.YAxes = [new Axis
        {
            MinLimit = 0, MaxLimit = 100, MinStep = 25, ForceStepToMin = true,
            Labeler = value => $"%{value:0}",
            LabelsPaint = new SolidColorPaint(GetColor("DesktopMutedTextBrush")),
            SeparatorsPaint = new SolidColorPaint(GetColor("DesktopBorderBrush")) { StrokeThickness = 1 }
        }];
        OccupancyChart.Series = [_line];
        OccupancyChart.AnimationsSpeed = TimeSpan.Zero;
        dashboard.PropertyChanged += UpdateSeries;
        ApplyHours();
    }

    private void Disconnect(object sender, RoutedEventArgs e)
    {
        if (_dashboard is null) return;
        _dashboard.PropertyChanged -= UpdateSeries;
        _dashboard = null;
    }

    private void UpdateSeries(object? sender, PropertyChangedEventArgs e)
    {
        if (e.PropertyName == nameof(DashboardViewModel.Hours)) ApplyHours();
    }

    private void ApplyHours()
    {
        if (_line is not null && _dashboard is not null)
            _line.Values = _dashboard.Hours.Select(hour => new ObservablePoint(hour.Hour, hour.Percent)).ToArray();
    }

    private SKColor GetColor(string key)
    {
        var color = ((SolidColorBrush)FindResource(key)).Color;
        return new SKColor(color.R, color.G, color.B, color.A);
    }
}

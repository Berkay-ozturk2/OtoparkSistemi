namespace OtoparkSistemi.Desktop.Core.Api;

public enum ReportPeriod { Day, Week, Month }

public sealed record HourlyOccupancy(int Hour, int Entries, double AverageOccupancyRate);
public sealed record DailyOccupancy(string Date, int Entries, double AverageDurationMinutes, int? PeakHour);
public sealed record OccupancyReport(
    DateTimeOffset From, DateTimeOffset To, int TotalEntries, double AverageDurationMinutes,
    IReadOnlyList<HourlyOccupancy> Hourly, IReadOnlyList<DailyOccupancy> Daily);
public sealed record RevenueSeries(string Period, decimal Amount, int Count);
public sealed record RevenueByMethod(PaymentMethod Method, decimal Amount);
public sealed record RevenueReport(
    DateTimeOffset From, DateTimeOffset To, decimal Total, int Count, decimal AveragePerSession,
    IReadOnlyList<RevenueSeries> Series, IReadOnlyList<RevenueByMethod> ByMethod);

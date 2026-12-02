using System.Net;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed record TariffConfiguration(
    IReadOnlyList<Tariff> Slices, decimal DailyMaxFee, int FreeMinutes, DateOnly? EffectiveFrom);
public sealed record TariffHistoryEntry(
    DateTimeOffset At, DateOnly? EffectiveFrom, string Action, string? Actor, string Details);

public static class TariffPricing
{
    public const int MinutesPerDay = 1440;

    public static void Validate(TariffConfiguration configuration)
    {
        if (configuration.DailyMaxFee < 0)
            throw Invalid("Günlük tavan negatif olamaz.");
        if (configuration.Slices.Select(slice => slice.Id).Distinct().Count() != configuration.Slices.Count)
            throw Invalid("Aynı tarife dilimi birden fazla satırda bulunuyor.");
        if (configuration.Slices.Any(slice => string.IsNullOrWhiteSpace(slice.Name)
                || slice.MinMinutes < 0 || slice.MaxMinutes > MinutesPerDay
                || slice.MinMinutes >= slice.MaxMinutes || slice.Price < 0))
            throw Invalid("Her dilim için ad, 0–1440 dakika arasında geçerli bir aralık ve negatif olmayan ücret girin.");

        var boundary = 0;
        foreach (var slice in configuration.Slices.Where(slice => slice.IsActive).OrderBy(slice => slice.MinMinutes))
        {
            if (slice.MinMinutes < boundary)
                throw Invalid($"Etkin dilimler {slice.MinMinutes}. dakikada çakışıyor.");
            if (slice.MinMinutes > boundary)
                throw Invalid($"Etkin dilimlerde {boundary}–{slice.MinMinutes} dakika arası boş kaldı.");
            boundary = slice.MaxMinutes;
        }
        if (boundary != MinutesPerDay)
            throw Invalid($"Etkin dilimler 1440. dakikaya kadar kesintisiz olmalı. Son sınır {boundary} dakika.");
    }

    public static decimal Calculate(TimeSpan duration, IEnumerable<Tariff> tariffs, int freeMinutes, decimal dailyMaxFee)
    {
        if (duration <= TimeSpan.Zero) return 0;
        var minutes = (long)Math.Ceiling(duration.TotalMinutes);
        if (minutes <= Math.Max(0, freeMinutes)) return 0;
        var active = tariffs.Where(slice => slice.IsActive).OrderBy(slice => slice.MinMinutes).ToArray();
        if (active.Length == 0) return 0;

        var day = dailyMaxFee > 0 ? dailyMaxFee : SliceFee(MinutesPerDay);
        var remainder = (int)(minutes % MinutesPerDay);
        var remainderFee = remainder == 0 ? 0 : SliceFee(remainder);
        if (dailyMaxFee > 0)
            remainderFee = Math.Min(remainderFee, dailyMaxFee);
        return Math.Round((minutes / MinutesPerDay) * day + remainderFee, 2, MidpointRounding.AwayFromZero);

        decimal SliceFee(int value) =>
            (active.FirstOrDefault(slice => value > slice.MinMinutes && value <= slice.MaxMinutes)
                ?? active.Where(slice => slice.MaxMinutes >= value).MinBy(slice => slice.MaxMinutes)
                ?? active.MaxBy(slice => slice.MaxMinutes))!.Price;
    }

    internal static ApiException Invalid(string message) => new(HttpStatusCode.BadRequest, message);
}

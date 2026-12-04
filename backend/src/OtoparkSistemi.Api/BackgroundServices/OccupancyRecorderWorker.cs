using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.BackgroundServices;

/// <summary>
/// Konu 1: her otoparkın doluluğunu 15 dakikada bir kaydeder (çeyrek saat başlarına hizalı) ve eski gözlemleri siler.
/// Bu kayıtlar doluluk tahmin modelinin geçmiş verisidir.
/// </summary>
public class OccupancyRecorderWorker(
    IServiceScopeFactory scopeFactory,
    IOptions<MobilityOptions> options,
    TimeProvider clock,
    ILogger<OccupancyRecorderWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        var interval = TimeSpan.FromMinutes(Math.Clamp(options.Value.ObservationIntervalMinutes, 1, 60));
        try
        {
            await Task.Delay(TimeSpan.FromSeconds(20), stoppingToken);
            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    using var scope = scopeFactory.CreateScope();
                    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                    var parking = scope.ServiceProvider.GetRequiredService<ParkingService>();
                    var now = clock.GetUtcNow().UtcDateTime;
                    await OccupancyRecorder.RecordAsync(db, parking, now, stoppingToken);
                    await OccupancyRecorder.PruneAsync(db, now, options.Value.ObservationRetentionDays, stoppingToken);
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    logger.LogError(ex, "Doluluk gözlemi kaydedilemedi.");
                }

                // Bir sonraki çeyrek saat başına kadar bekle
                var current = clock.GetUtcNow().UtcDateTime;
                var next = new DateTime(current.Ticks - current.Ticks % interval.Ticks, DateTimeKind.Utc) + interval;
                await Task.Delay(next - current + TimeSpan.FromSeconds(1), stoppingToken);
            }
        }
        catch (OperationCanceledException)
        {
            // Uygulama kapanıyor
        }
    }
}

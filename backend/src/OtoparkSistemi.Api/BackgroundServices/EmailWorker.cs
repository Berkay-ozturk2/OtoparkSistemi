using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.BackgroundServices;

/// <summary>Kuyruktaki e-postaları sırayla gönderir.</summary>
public class EmailWorker(EmailQueue queue, BrevoEmailSender sender, ILogger<EmailWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        if (!queue.Enabled)
        {
            logger.LogInformation("E-posta bildirimi kapalı (Email:ApiKey veya Email:FromAddress tanımlı değil).");
            return;
        }
        try
        {
            await foreach (var message in queue.Reader.ReadAllAsync(stoppingToken))
                await sender.SendAsync(message, stoppingToken);
        }
        catch (OperationCanceledException)
        {
            // Uygulama kapanıyor
        }
    }
}

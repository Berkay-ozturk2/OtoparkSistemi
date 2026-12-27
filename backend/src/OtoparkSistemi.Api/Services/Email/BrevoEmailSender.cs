using System.Net;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Brevo HTTP API ile gönderim. SMTP kullanılmaz: Render'ın ücretsiz planı SMTP portlarını engeller.
/// Günlüğe alıcı adresi yazılmaz.
/// </summary>
public sealed class BrevoEmailSender(IHttpClientFactory httpFactory, EmailOptions options, ILogger<BrevoEmailSender> logger)
{
    public const string HttpClientName = "Brevo";
    public const string Endpoint = "https://api.brevo.com/v3/smtp/email";
    public const int MaxAttempts = 3;

    /// <summary>Denemeler arası bekleme (deneme sayısıyla çarpılır).</summary>
    public TimeSpan RetryDelay { get; init; } = TimeSpan.FromSeconds(5);

    /// <summary>Hata fırlatmaz; gönderilemezse günlüğe yazıp false döner.</summary>
    public async Task<bool> SendAsync(EmailMessage message, CancellationToken ct = default)
    {
        for (var attempt = 1; ; attempt++)
        {
            string error;
            bool retry;
            try
            {
                using var request = new HttpRequestMessage(HttpMethod.Post, Endpoint);
                request.Headers.Add("api-key", options.ApiKey);
                request.Content = JsonContent.Create(new
                {
                    sender = new { name = options.FromName, email = options.FromAddress },
                    to = new[] { new { email = message.ToAddress, name = message.ToName } },
                    subject = message.Subject,
                    htmlContent = message.Html
                });
                using var response = await httpFactory.CreateClient(HttpClientName).SendAsync(request, ct);
                if (response.IsSuccessStatusCode) return true;
                error = $"HTTP {(int)response.StatusCode}";
                retry = response.StatusCode == HttpStatusCode.TooManyRequests || (int)response.StatusCode >= 500;
            }
            catch (HttpRequestException ex)
            {
                error = ex.Message;
                retry = true;
            }
            catch (Exception ex) when (!ct.IsCancellationRequested)
            {
                // Zaman aşımında e-posta kabul edilmiş olabilir: iki kez gitmesin diye yeniden denenmez.
                error = ex.Message;
                retry = false;
            }

            if (!retry || attempt >= MaxAttempts)
            {
                logger.LogError("E-posta gönderilemedi (\"{Subject}\", {Attempt}. deneme): {Error}", message.Subject, attempt, error);
                return false;
            }
            await Task.Delay(RetryDelay * attempt, ct);
        }
    }
}

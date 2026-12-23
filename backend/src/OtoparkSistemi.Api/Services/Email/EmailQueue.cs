using System.Threading.Channels;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// E-posta ayarları (appsettings: "Email"). ApiKey depoda tutulmaz: ortam değişkeni Email__ApiKey veya
/// dotnet user-secrets. ApiKey ya da FromAddress boşsa e-posta kapalıdır; uygulama e-postasız çalışır.
/// </summary>
public sealed class EmailOptions
{
    public const string SectionName = "Email";

    public string ApiKey { get; set; } = string.Empty;

    /// <summary>Brevo hesabında doğrulanmış gönderen adresi.</summary>
    public string FromAddress { get; set; } = string.Empty;

    public string FromName { get; set; } = "Otopark Sistemi";

    public bool Enabled => !string.IsNullOrWhiteSpace(ApiKey) && !string.IsNullOrWhiteSpace(FromAddress);
}

public sealed record EmailMessage(string ToAddress, string ToName, string Subject, string Html);

public interface IEmailQueue
{
    bool Enabled { get; }

    void Enqueue(EmailMessage message);
}

/// <summary>
/// Bellek içi gönderim kuyruğu: istek, e-posta servisini beklemez. Gönderimi EmailWorker yapar.
/// Uygulama yeniden başlarsa kuyrukta bekleyen e-postalar kaybolur.
/// </summary>
public sealed class EmailQueue(EmailOptions options, ILogger<EmailQueue> logger) : IEmailQueue
{
    public const int Capacity = 500;

    private readonly Channel<EmailMessage> _channel = Channel.CreateBounded<EmailMessage>(Capacity);

    public bool Enabled => options.Enabled;

    public ChannelReader<EmailMessage> Reader => _channel.Reader;

    public void Enqueue(EmailMessage message)
    {
        if (!Enabled) return;
        if (!_channel.Writer.TryWrite(message))
            logger.LogWarning("E-posta kuyruğu dolu; \"{Subject}\" gönderilmedi.", message.Subject);
    }
}

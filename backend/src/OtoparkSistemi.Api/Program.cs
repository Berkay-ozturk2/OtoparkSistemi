using System.Text;
using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using OtoparkSistemi.Api.BackgroundServices;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Dtos;
using OtoparkSistemi.Api.Hubs;
using OtoparkSistemi.Api.Middleware;
using OtoparkSistemi.Api.Services;

var builder = WebApplication.CreateBuilder(args);
var config = builder.Configuration;

// ---------------- Veritabanı (Sqlite varsayılan, PostgreSQL isteğe bağlı) ----------------
var dbProvider = config["Database:Provider"] ?? "Sqlite";
var usePostgres = dbProvider.Equals("PostgreSQL", StringComparison.OrdinalIgnoreCase)
                  || dbProvider.Equals("Postgres", StringComparison.OrdinalIgnoreCase);
var sharedTest = SharedTestSettings.Read(config, usePostgres);

string connectionString;
if (usePostgres)
{
    connectionString = config.GetConnectionString("PostgreSQL")
                       ?? throw new InvalidOperationException("ConnectionStrings:PostgreSQL tanımlı değil.");
}
else
{
    // Göreli SQLite yolunu proje (içerik kök) klasörüne sabitle
    var sqliteBuilder = new SqliteConnectionStringBuilder(config.GetConnectionString("Sqlite") ?? "Data Source=otopark.db");
    if (!string.IsNullOrEmpty(sqliteBuilder.DataSource)
        && sqliteBuilder.DataSource != ":memory:"
        && !Path.IsPathRooted(sqliteBuilder.DataSource))
    {
        sqliteBuilder.DataSource = Path.Combine(builder.Environment.ContentRootPath, sqliteBuilder.DataSource);
    }
    connectionString = sqliteBuilder.ToString();
}

builder.Services.AddDbContext<AppDbContext>(options =>
{
    if (usePostgres) options.UseNpgsql(connectionString);
    else options.UseSqlite(connectionString);
});

// ---------------- MVC + JSON ----------------
builder.Services
    .AddControllers(options =>
    {
        // Zorunlu alan doğrulamasını servislerde Türkçe mesajlarla yapıyoruz
        options.SuppressImplicitRequiredAttributeForNonNullableReferenceTypes = true;
    })
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

builder.Services.Configure<ApiBehaviorOptions>(options =>
{
    // Model doğrulama hatalarını da { message } biçiminde döndür
    options.InvalidModelStateResponseFactory = context =>
    {
        var detail = context.ModelState.Values
            .SelectMany(v => v.Errors)
            .Select(e => string.IsNullOrWhiteSpace(e.ErrorMessage) ? e.Exception?.Message : e.ErrorMessage)
            .FirstOrDefault(m => !string.IsNullOrWhiteSpace(m));
        return new BadRequestObjectResult(new ErrorResponse("Geçersiz istek: " + (detail ?? "alanları kontrol edin.")));
    };
});

builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

// ---------------- SignalR ----------------
builder.Services.AddSingleton<HubConnectionRegistry>();
builder.Services.AddSignalR().AddJsonProtocol(options =>
{
    options.PayloadSerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

// ---------------- JWT ----------------
// Anahtar depoda tutulmaz: Jwt__Key ortam değişkeni; yoksa bu kuruluma özel anahtar üretilir (JwtKeyProvider)
var jwt = config.GetSection("Jwt").Get<JwtOptions>() ?? new JwtOptions();
(jwt.Key, var jwtKeyWarning) = JwtKeyProvider.Resolve(jwt.Key, builder.Environment.ContentRootPath);
builder.Services.AddSingleton(Options.Create(jwt));

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.MapInboundClaims = false; // "role", "sub", "email" claim adları olduğu gibi kalsın
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = jwt.Issuer,
            ValidateAudience = true,
            ValidAudience = jwt.Audience,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt.Key)),
            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromMinutes(1),
            NameClaimType = TokenService.NameClaim,
            RoleClaimType = TokenService.RoleClaim
        };
        options.Events = new JwtBearerEvents
        {
            // SignalR: tarayıcı WebSocket'te başlık gönderemediği için token query string'den alınır
            OnMessageReceived = context =>
            {
                var accessToken = context.Request.Query["access_token"].ToString();
                if (!string.IsNullOrEmpty(accessToken) && context.HttpContext.Request.Path.StartsWithSegments("/hubs"))
                    context.Token = accessToken;
                return Task.CompletedTask;
            },
            OnTokenValidated = async context =>
            {
                var db = context.HttpContext.RequestServices.GetRequiredService<AppDbContext>();
                if (!await TokenService.IsAccountCurrentAsync(db, context.Principal, context.HttpContext.RequestAborted))
                    context.Fail("Hesap pasif, silinmiş veya rolü değişmiş.");
            },
            OnChallenge = async context =>
            {
                context.HandleResponse();
                context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                await context.Response.WriteAsJsonAsync(new ErrorResponse("Bu işlem için giriş yapmalısınız (oturum geçersiz veya süresi dolmuş)."));
            },
            OnForbidden = async context =>
            {
                context.Response.StatusCode = StatusCodes.Status403Forbidden;
                await context.Response.WriteAsJsonAsync(new ErrorResponse("Bu işlem için yetkiniz yok."));
            }
        };
    });
builder.Services.AddAuthorization();

// ---------------- CORS ----------------
string[] tauriOrigins = ["tauri://localhost", "http://tauri.localhost", "https://tauri.localhost"];
var corsOrigins = (config.GetSection("Cors:Origins").Get<string[]>() ?? ["http://localhost:5173"])
    .Concat(tauriOrigins)
    .Distinct(StringComparer.OrdinalIgnoreCase)
    .ToArray();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy => policy
        .WithOrigins(corsOrigins)
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials());
});

// ---------------- İstek sınırı ----------------
var plateLookupLimit = config.GetSection("RateLimiting:PlateLookup").Get<FixedWindowLimitOptions>() ?? new FixedWindowLimitOptions();
var guidanceLimit = config.GetSection("RateLimiting:Guidance").Get<FixedWindowLimitOptions>()
                    ?? new FixedWindowLimitOptions { PermitLimit = 30, WindowSeconds = 60 };
var loginLimit = config.GetSection("RateLimiting:Login").Get<FixedWindowLimitOptions>()
                 ?? new FixedWindowLimitOptions { PermitLimit = 10, WindowSeconds = 60 };
builder.Services.AddSingleton(config.GetSection("RateLimiting:LoginAccount").Get<LoginThrottleOptions>() ?? new LoginThrottleOptions());
builder.Services.AddSingleton<LoginThrottle>();
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.OnRejected = async (context, ct) =>
    {
        if (context.Lease.TryGetMetadata(MetadataName.RetryAfter, out var retryAfter))
            context.HttpContext.Response.Headers.RetryAfter = ((int)Math.Ceiling(retryAfter.TotalSeconds)).ToString();
        await context.HttpContext.Response.WriteAsJsonAsync(
            new ErrorResponse("Çok fazla sorgu yaptınız. Lütfen biraz bekleyip tekrar deneyin."), ct);
    };
    // İstemci IP'si başına sabit pencere (kuyruk yok: sınır aşılınca hemen 429)
    options.AddPolicy(RateLimitPolicies.PlateLookup, httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = Math.Max(1, plateLookupLimit.PermitLimit),
                Window = TimeSpan.FromSeconds(Math.Max(1, plateLookupLimit.WindowSeconds)),
                QueueLimit = 0
            }));
    options.AddPolicy(RateLimitPolicies.Login, httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = Math.Max(1, loginLimit.PermitLimit),
                Window = TimeSpan.FromSeconds(Math.Max(1, loginLimit.WindowSeconds)),
                QueueLimit = 0
            }));
    options.AddPolicy(RateLimitPolicies.Guidance, httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = Math.Max(1, guidanceLimit.PermitLimit),
                Window = TimeSpan.FromSeconds(Math.Max(1, guidanceLimit.WindowSeconds)),
                QueueLimit = 0
            }));
});

// ---------------- Swagger ----------------
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Görüntü İşleme Destekli Akıllı Otopark Sistemi API",
        Version = "v1",
        Description = "BMT-315 dönem projesi ana backend. Sözleşme: docs/API_SOZLESMESI.md"
    });
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "/api/auth/login yanıtındaki token değerini girin."
    });
    c.AddSecurityDefinition("ApiKey", new OpenApiSecurityScheme
    {
        Name = VisionApiKeyFilter.HeaderName,
        Type = SecuritySchemeType.ApiKey,
        In = ParameterLocation.Header,
        Description = "Görüntü servisi uç noktaları (/api/vision/*) için X-Api-Key (varsayılan: dev-vision-key)."
    });
    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
            },
            Array.Empty<string>()
        }
    });
    // Ayrı gereksinim nesneleri = "Bearer VEYA ApiKey"
    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "ApiKey" }
            },
            Array.Empty<string>()
        }
    });
});

// ---------------- Mahremiyet (KVKK anonimleştirme + diferansiyel mahremiyet) ----------------
// HMAC anahtarı depoda/veritabanında tutulmaz: ortam değişkeni Privacy__PlateHmacKey veya dotnet user-secrets.
builder.Services.Configure<PrivacyOptions>(config.GetSection(PrivacyOptions.SectionName));
builder.Services.Configure<DifferentialPrivacyOptions>(config.GetSection(DifferentialPrivacyOptions.SectionName));
(config.GetSection(DifferentialPrivacyOptions.SectionName).Get<DifferentialPrivacyOptions>() ?? new DifferentialPrivacyOptions()).Validate();
builder.Services.AddSingleton(sp => PlateAnonymizer.FromOptions(
    sp.GetRequiredService<IOptions<PrivacyOptions>>().Value,
    sp.GetRequiredService<ILogger<PlateAnonymizer>>()));
builder.Services.AddSingleton<IDiscreteNoise>(_ => new DiscreteLaplaceSampler());
builder.Services.AddScoped<DpReleaseService>();

// ---------------- Akıllı ulaşım (Konu 1: doluluk tahmini, yönlendirme, tahmini etki) ----------------
// Tahmin servisi (forecast-service, FastAPI :8100) ayrı çalışır; kapalıysa anlık boş sayısı döner.
builder.Services.Configure<ForecastOptions>(config.GetSection(ForecastOptions.SectionName));
builder.Services.Configure<MobilityOptions>(config.GetSection(MobilityOptions.SectionName));
builder.Services.AddSingleton<ForecastCircuit>();
builder.Services.AddHttpClient<ForecastService>((sp, client) =>
{
    var o = sp.GetRequiredService<IOptions<ForecastOptions>>().Value;
    client.BaseAddress = new Uri(o.BaseUrl.TrimEnd('/') + "/");
    // İstek bazlı zaman aşımı ForecastService içinde (TimeoutSeconds); bu üst sınırdır
    client.Timeout = TimeSpan.FromSeconds(Math.Clamp(o.TimeoutSeconds + 5, 2, 60));
});
builder.Services.AddScoped<MobilityImpactService>();
builder.Services.AddHostedService<OccupancyRecorderWorker>();

// ---------------- E-posta bildirimi (Brevo HTTP API) ----------------
// Anahtar depoda tutulmaz: ortam değişkeni Email__ApiKey veya dotnet user-secrets. Boşsa e-posta kapalıdır.
builder.Services.AddSingleton(config.GetSection(EmailOptions.SectionName).Get<EmailOptions>() ?? new EmailOptions());
builder.Services.AddHttpClient(BrevoEmailSender.HttpClientName, client => client.Timeout = TimeSpan.FromSeconds(15));
builder.Services.AddSingleton<BrevoEmailSender>();
builder.Services.AddSingleton<EmailQueue>();
builder.Services.AddSingleton<IEmailQueue>(sp => sp.GetRequiredService<EmailQueue>());
builder.Services.AddScoped<EmailNotifier>();
builder.Services.AddHostedService<EmailWorker>();

// ---------------- Uygulama servisleri ----------------
builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddHttpContextAccessor();
builder.Services.AddSingleton<AgentStatusStore>();
builder.Services.AddSingleton<IRealtimeNotifier, RealtimeNotifier>();
builder.Services.AddSingleton<IPaymentProvider, MockPaymentProvider>();
builder.Services.AddScoped<ParkingService>();
builder.Services.AddScoped<SlotAssignmentService>();
builder.Services.AddScoped<GateService>();
builder.Services.AddScoped<ReservationService>();
builder.Services.AddScoped<PermitService>();
builder.Services.AddScoped<VehicleOwnership>();
builder.Services.AddSingleton(builder.Configuration.GetSection("Subscriptions").Get<SubscriptionPricing>() ?? new SubscriptionPricing());
builder.Services.AddScoped<SubscriptionService>();
builder.Services.AddScoped<PaymentService>();
builder.Services.AddScoped<ReportService>();
builder.Services.AddScoped<AuditService>();
builder.Services.AddScoped<TokenService>();
builder.Services.AddScoped<DemoDataService>();
builder.Services.AddHostedService<DataRetentionWorker>();
builder.Services.AddHostedService<ReservationExpiryWorker>();

var app = builder.Build();
if (jwtKeyWarning != null) app.Logger.LogWarning("{Message}", jwtKeyWarning);

// ---------------- Veritabanı oluşturma + seed ----------------
// Not: Migration yerine EnsureCreated kullanılır (README'de migration'a geçiş anlatılmıştır).
// Eski şemalı veritabanı (ör. tek otoparklı sürümden kalan otopark.db) tespit edilirse uyarı loglanır,
// veritabanı silinip yeniden oluşturulur ve seed edilir. Şema güncelse veri korunur.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await SchemaGuard.EnsureDatabaseAsync(db, app.Logger, sharedTest: sharedTest);

    // KVKK: eski anahtarsız SHA-256 özetlerini ("HASH:") rastgele belirteçle değiştir, denetim kayıtlarındaki plakaları maskele
    var legacy = await PrivacyMaintenance.MigrateLegacyAsync(db);
    if (legacy.Total > 0)
        app.Logger.LogWarning("KVKK geçişi: {Tokenized} eski plaka özeti rastgele belirteçle değiştirildi, {Masked} denetim kaydı maskelendi.",
            legacy.TokenizedPlates, legacy.MaskedAuditLogs);
    var anonymizer = scope.ServiceProvider.GetRequiredService<PlateAnonymizer>();
    app.Logger.LogInformation("Plaka anonimleştirme kipi: {Mode} ({KeyState} anahtar)", anonymizer.Mode,
        anonymizer.KeyIsEphemeral ? "geçici" : "yapılandırılmış");
}

var paymentProvider = config["Payment:Provider"] ?? "Mock";
if (!paymentProvider.Equals("Mock", StringComparison.OrdinalIgnoreCase))
{
    app.Logger.LogWarning("Payment:Provider = {Provider} henüz uygulanmadı; Mock sağlayıcı kullanılıyor.", paymentProvider);
}
app.Logger.LogInformation("Veritabanı sağlayıcısı: {Provider}", usePostgres ? "PostgreSQL" : "Sqlite");

// ---------------- HTTP hattı ----------------
// Render Free web servisleri özel ağdan istek almaz. Bu açık tercih yalnızca
// Cloudflare üzerinden gelen genel isteklerin kabul edildiği kurulumlar içindir.
var renderFreeIngress = config.GetValue<bool>("ForwardedHeaders:RenderFreePublicIngress");
if (renderFreeIngress || config.GetValue<bool>("ForwardedHeaders:Enabled"))
{
    var forwarded = new ForwardedHeadersOptions
    {
        ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto,
        ForwardLimit = 1
    };
    if (renderFreeIngress)
    {
        if (!config.GetValue<bool>("RENDER") ||
            !string.Equals(config["RENDER_SERVICE_TYPE"], "web", StringComparison.OrdinalIgnoreCase))
            throw new InvalidOperationException("RenderFreePublicIngress yalnızca Render web servisinde kullanılabilir.");

        forwarded.ForwardedForHeaderName = "CF-Connecting-IP";
        forwarded.KnownIPNetworks.Clear();
        forwarded.KnownProxies.Clear();
    }
    else
    {
        foreach (var proxy in config.GetSection("ForwardedHeaders:KnownProxies").Get<string[]>() ?? [])
        {
            if (!System.Net.IPAddress.TryParse(proxy, out var address))
                throw new InvalidOperationException("ForwardedHeaders:KnownProxies geçerli IP adresleri içermelidir.");
            forwarded.KnownProxies.Add(address);
        }
    }
    app.UseForwardedHeaders(forwarded);
}
app.UseMiddleware<ErrorHandlingMiddleware>();

app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Akıllı Otopark API v1");
    c.DocumentTitle = "Akıllı Otopark API";
});

app.UseCors();
// CORS, WebSocket yükseltmesine uygulanmaz. SignalR aynı origin listesini kullanır.
var webSocketOptions = new WebSocketOptions();
foreach (var origin in corsOrigins)
    webSocketOptions.AllowedOrigins.Add(origin);
app.UseWebSockets(webSocketOptions);

app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapHub<ParkingHub>("/hubs/parking");
app.MapGet("/", () => Results.Redirect("/swagger")).ExcludeFromDescription();

app.Run();

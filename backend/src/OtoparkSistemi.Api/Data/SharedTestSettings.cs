namespace OtoparkSistemi.Api.Data;

public sealed record SharedTestSettings(string AdminPassword, string OperatorPassword, string DriverPassword)
{
    public static SharedTestSettings? Read(IConfiguration config, bool usePostgres)
    {
        if (!config.GetValue<bool>("SharedTest:Enabled"))
            return null;

        if (!usePostgres)
            throw new InvalidOperationException("Ortak test ortamı PostgreSQL gerektirir.");

        RequireSecret(config, "Jwt:Key", 64);
        RequireSecret(config, "Vision:ApiKey", 32);
        var admin = RequireSecret(config, "SharedTest:AdminPassword", 16);
        var op = RequireSecret(config, "SharedTest:OperatorPassword", 16);
        var driver = RequireSecret(config, "SharedTest:DriverPassword", 16);
        if (admin == op || admin == driver || op == driver)
            throw new InvalidOperationException("Ortak test hesaplarının parolaları farklı olmalıdır.");

        return new SharedTestSettings(admin, op, driver);
    }

    private static string RequireSecret(IConfiguration config, string name, int minimumLength)
    {
        var value = config[name];
        if (string.IsNullOrWhiteSpace(value) || value.Length < minimumLength)
            throw new InvalidOperationException($"Ortak test ortamı için {name} en az {minimumLength} karakter olmalıdır.");
        return value;
    }
}

using System.IO;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Configuration;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Services;

internal sealed class DpapiQuickLoginStore(string settingsFolder)
{
    private static readonly (string Label, string Email, string Key)[] TestAccounts =
    [
        ("Görevli", MockApiClient.OperatorEmail, "OperatorPassword"),
        ("Yönetici", MockApiClient.AdminEmail, "AdminPassword")
    ];

    internal IReadOnlyList<QuickLoginAccount> LoadAccounts()
    {
        var legacy = ReadLegacySettings();
        return TestAccounts.Select(account => new QuickLoginAccount(account.Label, account.Email,
            ReadPassword(account.Key) ?? legacy?[account.Key])).ToArray();
    }

    internal bool TrySavePassword(string email, string password)
    {
        var account = TestAccounts.FirstOrDefault(account => string.Equals(account.Email, email, StringComparison.OrdinalIgnoreCase));
        if (account.Key is not { } key) return false;

        var path = GetPath(key);
        var temporaryPath = $"{path}.{Guid.NewGuid():N}.tmp";
        var plain = Encoding.UTF8.GetBytes(password);
        try
        {
            var encrypted = ProtectedData.Protect(plain, GetEntropy(key), DataProtectionScope.CurrentUser);
            Directory.CreateDirectory(Path.GetDirectoryName(path)!);
            try
            {
                File.WriteAllBytes(temporaryPath, encrypted);
                File.Move(temporaryPath, path, overwrite: true);
            }
            finally
            {
                File.Delete(temporaryPath);
            }
            return true;
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or CryptographicException)
        {
            return false;
        }
        finally
        {
            CryptographicOperations.ZeroMemory(plain);
        }
    }

    private string? ReadPassword(string key)
    {
        try
        {
            var encrypted = File.ReadAllBytes(GetPath(key));
            var plain = ProtectedData.Unprotect(encrypted, GetEntropy(key), DataProtectionScope.CurrentUser);
            try
            {
                return Encoding.UTF8.GetString(plain);
            }
            finally
            {
                CryptographicOperations.ZeroMemory(plain);
            }
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or CryptographicException)
        {
            return null;
        }
    }

    private IConfiguration? ReadLegacySettings()
    {
        try
        {
            return new ConfigurationBuilder().AddJsonFile(Path.Combine(settingsFolder, "quick-login.json"), optional: true).Build();
        }
        catch (Exception exception) when (exception is IOException or InvalidDataException or UnauthorizedAccessException)
        {
            return null;
        }
    }

    private string GetPath(string key) => Path.Combine(settingsFolder, "HizliGiris", $"{key}.bin");

    private static byte[] GetEntropy(string key) => Encoding.UTF8.GetBytes($"OtoparkSistemi/QuickLogin/v1/{key}");
}

using System.IO;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Services;

internal sealed class DpapiTokenStore : IAccessTokenStore
{
    private readonly object _sync = new();
    private readonly string _path;
    private readonly byte[] _entropy;
    private string? _token;
    private bool _loaded;

    public DpapiTokenStore(Uri apiAddress)
    {
        _entropy = SHA256.HashData(Encoding.UTF8.GetBytes(apiAddress.AbsoluteUri));
        var folder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "OtoparkSistemi", "Oturumlar");
        _path = Path.Combine(folder, $"{Convert.ToHexString(_entropy)}.bin");
    }

    public string? Read()
    {
        lock (_sync)
        {
            if (!_loaded)
            {
                _token = ReadProtectedToken();
                _loaded = true;
            }
            return _token;
        }
    }

    public void Save(string token, bool rememberMe)
    {
        lock (_sync)
        {
            try
            {
                if (rememberMe)
                    WriteProtectedToken(token);
                else
                    DeleteProtectedToken();
            }
            catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or CryptographicException)
            {
                throw new ApiException(HttpStatusCode.InternalServerError, "Oturum bilgisi Windows'ta kaydedilemedi.", exception);
            }
            _token = token;
            _loaded = true;
        }
    }

    public void Clear(string? expectedToken = null)
    {
        lock (_sync)
        {
            if (expectedToken is not null && Read() != expectedToken)
                return;
            _token = null;
            _loaded = true;
            try
            {
                DeleteProtectedToken();
            }
            catch (Exception exception) when (exception is IOException or UnauthorizedAccessException)
            {
                throw new ApiException(HttpStatusCode.InternalServerError, "Windows'ta kayıtlı oturum bilgisi silinemedi.", exception);
            }
        }
    }

    private void DeleteProtectedToken()
    {
        try
        {
            File.Delete(_path);
        }
        catch (DirectoryNotFoundException)
        {
            // İlk çalıştırmada oturum dizini henüz oluşturulmamış olabilir.
        }
    }

    private string? ReadProtectedToken()
    {
        try
        {
            var encrypted = File.ReadAllBytes(_path);
            var plain = ProtectedData.Unprotect(encrypted, _entropy, DataProtectionScope.CurrentUser);
            try
            {
                return Encoding.UTF8.GetString(plain);
            }
            finally
            {
                CryptographicOperations.ZeroMemory(plain);
            }
        }
        catch (Exception exception) when (exception is FileNotFoundException or DirectoryNotFoundException or CryptographicException)
        {
            return null;
        }
        catch (Exception exception) when (exception is IOException or UnauthorizedAccessException)
        {
            throw new ApiException(HttpStatusCode.InternalServerError, "Windows'ta kayıtlı oturum bilgisi okunamadı.", exception);
        }
    }

    private void WriteProtectedToken(string token)
    {
        var plain = Encoding.UTF8.GetBytes(token);
        byte[] encrypted;
        try
        {
            encrypted = ProtectedData.Protect(plain, _entropy, DataProtectionScope.CurrentUser);
        }
        finally
        {
            CryptographicOperations.ZeroMemory(plain);
        }

        Directory.CreateDirectory(Path.GetDirectoryName(_path)!);
        var temporaryPath = $"{_path}.{Guid.NewGuid():N}.tmp";
        try
        {
            File.WriteAllBytes(temporaryPath, encrypted);
            File.Move(temporaryPath, _path, overwrite: true);
        }
        finally
        {
            File.Delete(temporaryPath);
        }
    }
}

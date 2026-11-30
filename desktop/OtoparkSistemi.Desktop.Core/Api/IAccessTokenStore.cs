namespace OtoparkSistemi.Desktop.Core.Api;

public interface IAccessTokenStore
{
    string? Read();
    void Save(string token, bool rememberMe);
    void Clear(string? expectedToken = null);
}

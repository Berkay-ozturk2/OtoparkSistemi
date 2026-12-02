using System.Net;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed class ApiException(HttpStatusCode statusCode, string message, Exception? innerException = null)
    : Exception(message, innerException)
{
    public HttpStatusCode StatusCode { get; } = statusCode;
}

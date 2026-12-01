using System.IO;

namespace OtoparkSistemi.Desktop.Services;

internal static class ExportFile
{
    public static async Task WriteAsync(string path, byte[] bytes)
    {
        var temporary = path + "." + Guid.NewGuid().ToString("N") + ".tmp";
        try
        {
            await File.WriteAllBytesAsync(temporary, bytes).ConfigureAwait(false);
            File.Move(temporary, path, overwrite: true);
        }
        finally
        {
            try { File.Delete(temporary); }
            catch (Exception exception) when (exception is UnauthorizedAccessException or IOException) { }
        }
    }
}

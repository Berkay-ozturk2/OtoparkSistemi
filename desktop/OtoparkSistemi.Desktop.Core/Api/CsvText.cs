using System.Globalization;
using System.Text;

namespace OtoparkSistemi.Desktop.Core.Api;

internal static class CsvText
{
    private static readonly CultureInfo Turkish = CultureInfo.GetCultureInfo("tr-TR");

    public static void AddRow(StringBuilder output, params string[] cells) =>
        output.AppendJoin(';', cells.Select(Escape)).Append("\r\n");

    public static byte[] Encode(StringBuilder output) =>
        Encoding.UTF8.GetPreamble().Concat(Encoding.UTF8.GetBytes(output.ToString())).ToArray();

    private static string Escape(string value)
    {
        var leading = value.TrimStart();
        if ((value.Length > 0 && value[0] is '\t' or '\r' or '\n')
            || (leading.Length > 0 && "=+@-".Contains(leading[0])
                && !decimal.TryParse(value, NumberStyles.Number, Turkish, out _)))
            value = "'" + value;
        return $"\"{value.Replace("\"", "\"\"")}\"";
    }
}

using System.Reflection;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc.Routing;
using Microsoft.AspNetCore.RateLimiting;
using OtoparkSistemi.Api.Controllers;
using OtoparkSistemi.Api.Middleware;

namespace OtoparkSistemi.Tests;

public class PlateLookupLimitTests
{
    /// <summary>Girişsiz erişilen ve yolunda plaka olan her uç, plaka taramasına karşı aynı istek sınırını kullanır.</summary>
    [Fact]
    public void Girissiz_plaka_sorgularinin_hepsinde_istek_siniri_var()
    {
        var anonymous = typeof(PaymentsController).Assembly.GetTypes()
            .Where(t => t.Name.EndsWith("Controller", StringComparison.Ordinal))
            .SelectMany(t => t.GetMethods(BindingFlags.Public | BindingFlags.Instance | BindingFlags.DeclaredOnly))
            .Where(m => m.GetCustomAttributes<HttpMethodAttribute>().Any(h => h.Template?.Contains("{plate}") == true))
            .Where(m => m.GetCustomAttribute<AuthorizeAttribute>() == null && m.DeclaringType!.GetCustomAttribute<AuthorizeAttribute>() == null)
            .ToList();

        Assert.Contains(anonymous, m => m.Name == nameof(PaymentsController.Quote));
        Assert.Contains(anonymous, m => m.Name == nameof(ParkingController.Locate));
        Assert.All(anonymous, m => Assert.Equal(RateLimitPolicies.PlateLookup, m.GetCustomAttribute<EnableRateLimitingAttribute>()?.PolicyName));
    }
}

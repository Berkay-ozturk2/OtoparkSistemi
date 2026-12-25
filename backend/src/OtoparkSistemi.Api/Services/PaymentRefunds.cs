using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Services;

/// <summary>Rezervasyon ve abonelik iptalinin ortak iadesi.</summary>
public static class PaymentRefunds
{
    /// <summary>
    /// Başarılı ödemelerin tamamını iade eder ve <see cref="PaymentStatus.Refunded"/> yapar (gelir raporundan çıkar).
    /// İade reddedilirse 400 fırlatır; çağıran işlemi kaydetmez. İade edilen ödeme sayısını döner.
    /// </summary>
    public static async Task<int> RefundAllAsync(this IPaymentProvider provider, IQueryable<Payment> payments, string failure, CancellationToken ct = default)
    {
        var paid = await payments.Where(p => p.Status == PaymentStatus.Success).ToListAsync(ct);
        foreach (var payment in paid)
        {
            var refund = await provider.RefundAsync(payment.TransactionId, payment.Amount, ct);
            if (!refund.Success)
                throw AppException.BadRequest($"{failure}: {refund.Message}");
            payment.Status = PaymentStatus.Refunded;
            payment.Message = refund.Message;
        }
        return paid.Count;
    }
}

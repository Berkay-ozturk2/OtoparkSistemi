const sumBy = (list, pick) => (list || []).reduce((sum, x) => sum + (Number(pick(x)) || 0), 0);

/**
 * Sürücünün toplam ödemesi: park ücretleri + iade edilmemiş rezervasyon ön ödemeleri ve abonelikler.
 * Rezervasyon ön ödemesi oturumun `paidAmount` alanına girmez, bu yüzden ayrıca eklenir.
 */
export function totalPaid({ sessions, reservations, subscriptions }) {
  return (
    sumBy(sessions, (s) => s.paidAmount) +
    sumBy(reservations, (r) => (r.paidAt && !r.refundedAt ? r.amount : 0)) +
    sumBy(subscriptions, (s) => (s.paidAt && !s.refundedAt ? s.price : 0))
  );
}

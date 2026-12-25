/** Ön ödemesi hâlâ yapılabilir mi? (süresi dolan rezervasyonun yeri serbest kalır) */
export function isAwaitingPayment(reservation, now = Date.now()) {
  if (reservation?.status !== 'PendingPayment') return false;
  return !reservation.paymentDueAt || new Date(reservation.paymentDueAt).getTime() > now;
}

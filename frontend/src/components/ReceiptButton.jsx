import { useState } from 'react';
import { canPrintReceipt, printReceipt } from '../platform/bridge';
import { useToast } from './Toast';

/**
 * "Fiş Yazdır" düğmesi. Yalnızca masaüstü uygulamasında (fiş yazıcı köprüsü varken) görünür;
 * web'de hiçbir şey çizmez.
 *  receipt : { title, lines } — utils/receipt.js ile üretilir
 */
export default function ReceiptButton({ receipt, className = 'btn btn-sm btn-outline-secondary', label = 'Fiş Yazdır' }) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  if (!canPrintReceipt() || !receipt) return null;

  const print = async () => {
    setBusy(true);
    try {
      const result = await printReceipt(receipt);
      toast.success(result?.status === 'mock' ? 'Fiş yazdırıldı (yazıcı benzetimi).' : 'Fiş yazıcıya hazırlandı.');
    } catch (err) {
      toast.error(err?.message || 'Fiş yazdırılamadı.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <button type="button" className={className} onClick={print} disabled={busy} aria-busy={busy}>
      {busy ? (
        <span className="spinner-border spinner-border-sm me-1" aria-hidden="true" />
      ) : (
        <i aria-hidden="true" className="bi bi-printer me-1" />
      )}
      {label}
    </button>
  );
}

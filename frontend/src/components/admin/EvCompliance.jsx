import { EvChip } from '../map/evSlot';

/**
 * Otoparkın şarj yeri sayısının yönetmelikle karşılaştırması (yönetici krokisi).
 * Otopark Yönetmeliği md. 5(1)(j) ve 6(5): park yeri sayısının en az %10'u (yukarı yuvarlanır, en az 1).
 * Veri prop olarak gelir; tamamlama isteğini sayfa yapar.
 * @param {{ total?: number, required?: number, busy?: boolean, onComplete?: () => void }} props
 */
export default function EvCompliance({ total = 0, required = 0, busy = false, onComplete }) {
  if (!required) return null;
  const missing = Math.max(0, required - total);

  if (missing === 0) {
    return (
      <div className="small text-secondary mb-2 d-flex flex-wrap align-items-center gap-2">
        <EvChip>
          {total} / en az {required}
        </EvChip>
        <span>
          <i aria-hidden="true" className="bi bi-check-circle text-success me-1" />
          Şarj yeri sayısı Otopark Yönetmeliği'ne uygun (park yerlerinin en az %10'u).
        </span>
      </div>
    );
  }

  return (
    <div className="alert alert-warning d-flex flex-wrap align-items-center gap-2 py-2 mb-3" role="status">
      <EvChip>
        {total} / en az {required}
      </EvChip>
      <span className="flex-grow-1 small">
        Yönetmeliğe göre {missing} şarj yeri eksik (park yerlerinin en az %10'u). Kapalı otoparkta kat sınırı
        (dışarıya açılan kat %20, diğer katlar %10) gözetilerek tamamlanır.
      </span>
      {onComplete && (
        <button type="button" className="btn btn-sm btn-warning" onClick={onComplete} disabled={busy}>
          <i aria-hidden="true" className="bi bi-lightning-charge me-1" />
          {busy ? 'Tamamlanıyor…' : 'Yönetmeliğe göre tamamla'}
        </button>
      )}
    </div>
  );
}

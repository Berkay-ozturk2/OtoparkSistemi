import Loading from '../../../components/Loading';

/**
 * "Kendim seçeyim" modunda seçilebilir cepler.
 * @param blockedReason  doluysa cepler gösterilmez (bölge/zaman eksik)
 */
export default function SlotGrid({ options, loading, error, slotCode, slotType, blockedReason, onSelect }) {
  if (blockedReason) {
    return <div className="small text-secondary">Yerleri görmek için bölge ve zaman aralığını tamamlayın.</div>;
  }
  if (loading && options.length === 0) return <Loading inline text="Yerler yükleniyor…" />;
  if (error) return <div className="text-danger small">{error.message}</div>;
  if (options.length === 0) {
    return (
      <div className="small text-secondary">
        Bu bölgede seçilebilecek {slotType === 'Disabled' ? 'engelli park yeri' : 'yer'} yok.
      </div>
    );
  }
  return (
    <>
      <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Park yeri seçin">
        {options.map((o) => {
          const selected = slotCode === o.code;
          return (
            <button
              key={o.code}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`btn btn-sm font-monospace ${selected ? 'btn-primary' : o.available ? 'btn-outline-primary' : 'btn-outline-secondary'}`}
              style={{ minWidth: '3.75rem' }}
              disabled={!o.available}
              title={`${o.available ? `${o.code} cebini seç` : `${o.code}: ${o.reason}`}${o.hasCharger ? ' · elektrikli araç şarj yeri' : ''}`}
              onClick={() => onSelect(o.code)}
            >
              {o.type === 'Disabled' && <span aria-hidden="true">♿ </span>}
              {o.hasCharger && <span aria-hidden="true">⚡ </span>}
              {o.code}
              {o.hasCharger && <span className="visually-hidden"> (şarj yeri)</span>}
            </button>
          );
        })}
      </div>
      <div className="small text-secondary mt-2">
        {slotCode ? (
          <>
            Seçilen yer: <strong>{slotCode}</strong>
          </>
        ) : (
          <>
            Bir yer seçin. Soluk yerler bu aralıkta ayrılmış ya da şu an dolu.
            {options.some((o) => o.hasCharger) && ' ⚡ işaretli yerlerde elektrikli araç şarj ünitesi var.'}
          </>
        )}
      </div>
    </>
  );
}

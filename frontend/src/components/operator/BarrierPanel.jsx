import { useCallback, useEffect, useRef, useState } from 'react';
import BarrierIndicator from '../BarrierIndicator';
import { useToast } from '../Toast';
import { canControlGate, gateId, getGateStatus, openGate } from '../../platform/bridge';
import desktopStyles from '../desktop/StaffWorkspace.module.css';
import { gateLabel } from '../../utils/format';

const OPEN_MS = 5000; // bariyerin açık kalacağı süre (Rust sınırı 1–10000 ms)
const EVENT_OPEN_MS = 8000; // web'de: onaylı geçişten sonra bariyeri açık göster

const isOpenStatus = (s) => s === 'mockOpen';

/**
 * Giriş ve çıkış bariyeri paneli.
 * Masaüstü: yerel bariyer köprüsüyle (Rust open_gate / get_gate_status) durum okunur ve el ile açılabilir.
 * Web: salt okunur; bariyer, son onaylı geçişe göre kısa süre açık gösterilir.
 *  lotCode : otopark kodu (bariyer kimliği bundan üretilir)
 *  events  : { Entry?: GateEvent, Exit?: GateEvent } — kameranın son okumaları
 */
export default function BarrierPanel({ lotCode, events = {}, classic = false }) {
  const toast = useToast();
  const desktop = canControlGate();
  const [status, setStatus] = useState({ Entry: null, Exit: null });
  const [busy, setBusy] = useState(null);
  const timers = useRef([]);

  const refresh = useCallback(
    async (gate) => {
      if (!desktop) return;
      try {
        const s = await getGateStatus(gateId(lotCode, gate));
        setStatus((cur) => ({ ...cur, [gate]: s }));
      } catch {
        setStatus((cur) => ({ ...cur, [gate]: 'unknown' }));
      }
    },
    [desktop, lotCode],
  );

  useEffect(() => {
    refresh('Entry');
    refresh('Exit');
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.length = 0;
    };
  }, [refresh]);

  const open = async (gate) => {
    setBusy(gate);
    try {
      const s = await openGate(gateId(lotCode, gate), OPEN_MS);
      setStatus((cur) => ({ ...cur, [gate]: s }));
      // Süre dolunca kapanmış durumu oku
      timers.current.push(setTimeout(() => refresh(gate), OPEN_MS + 300));
    } catch (err) {
      toast.error(err?.message || 'Bariyer açılamadı.');
    } finally {
      setBusy(null);
    }
  };

  const recentlyAllowed = (ev) =>
    !!ev && ev.decision === 'Allowed' && Date.now() - new Date(ev.createdAt).getTime() < EVENT_OPEN_MS;

  return (
    <div className={classic ? desktopStyles.panel : 'card h-100'}>
      <div className={classic ? desktopStyles.panelHeader : 'card-header d-flex align-items-center gap-2'}>
        <i aria-hidden="true" className="bi bi-sign-stop text-accent" />
        Bariyerler
        <span className="ms-auto small text-secondary fw-normal">{lotCode || '—'}</span>
      </div>
      <div className={classic ? desktopStyles.panelBody : 'card-body'}>
        <div className="row g-3">
          {['Entry', 'Exit'].map((gate) => {
            const isOpen = desktop ? isOpenStatus(status[gate]) : recentlyAllowed(events[gate]);
            return (
              <div className="col-md-6" key={gate}>
                {classic ? (
                  <div className={desktopStyles.resultLine}>
                    <strong>{gateLabel(gate)}</strong>
                    <span className="ms-2">
                      {status[gate] === 'mockOpen' ? 'Simülasyon · Açık' : status[gate] === 'mockClosed' ? 'Simülasyon · Kapalı' : 'Durum bilgisi yok'}
                    </span>
                  </div>
                ) : <BarrierIndicator gate={gate} open={isOpen} event={events[gate] || null} size="sm" />}
                {desktop && (
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-sm btn-outline-primary'} onClick={() => open(gate)} disabled={!!busy || !lotCode}>
                      {busy === gate ? <span className="spinner-border spinner-border-sm me-1" /> : <i aria-hidden="true" className="bi bi-door-open me-1" />}
                      {classic ? 'Simülasyonda aç' : 'Bariyeri aç'}
                    </button>
                    {status[gate] === 'unknown' && <span className="small text-warning">Durum okunamadı</span>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {!classic && <div className="small text-secondary mt-3">
          <i aria-hidden="true" className="bi bi-info-circle me-1" />
          {desktop
            ? 'El ile açma yalnızca yerel bariyeri açar, geçiş kaydı oluşturmaz. Araç kaydı için Manuel Geçiş ekranını kullanın.'
            : 'Bariyer kontrolü masaüstü uygulamasındadır; burada son onaylı geçişe göre durum gösterilir.'}
        </div>}
      </div>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getGateEvents } from '../../api/operator';
import PageHeader from '../../components/PageHeader';
import StaffToolbar from '../../components/desktop/StaffToolbar';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import PlateBadge from '../../components/PlateBadge';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import PermitCheckBox from '../../components/PermitCheckBox';
import VehicleVerifyBox from '../../components/operator/VehicleVerifyBox';
import GateForm from '../../components/operator/ManualGateForm';
import { useLot } from '../../lot/LotContext';
import { parseManualPrefill } from '../../utils/manualPrefill';
import { decisionInfo, formatDateTime, gateLabel } from '../../utils/format';

/** Manuel giriş / çıkış (UC-01, UC-02 alternatif akış) */
export default function ManuelGecis({ classic = false }) {
  // Otopark üst bardaki seçicidendir
  const { lotCode, setLotCode, lotName } = useLot();
  // ?lot=…&plate=…&gate=Entry|Exit (Canlı Operasyon / Onay Kuyruğu'ndan) — yalnızca doldurur
  const [params] = useSearchParams();
  const prefill = useMemo(() => parseManualPrefill(params), [params]);
  // Aktarılan otopark üst bardaki seçimi bir kez değiştirir
  useEffect(() => {
    if (prefill.lot) setLotCode(prefill.lot);
  }, [prefill.lot, setLotCode]);
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);
  // Masaüstünde tek form gösterilir: giriş ya da çıkış (aktarılan yön önceden seçili)
  const [gateSelection, setGateSelection] = useState(null);
  const gate = gateSelection?.prefill === prefill ? gateSelection.gate : prefill.gate || 'Entry';

  const loadEvents = useCallback(async () => {
    try {
      const list = await getGateEvents(100, lotCode);
      setEvents((Array.isArray(list) ? list : []).filter((e) => e.isManual).slice(0, 15));
      setError(null);
    } catch (err) {
      setError(err);
    }
  }, [lotCode]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  return (
    <div className={classic ? desktopStyles.workspace : undefined}>
      {classic ? (
        <StaffToolbar title="Manuel Geçiş">
          {/* Webde otopark üst bardan seçilir; masaüstünde üst bar olmadığından burada */}
          <StaffLotPicker value={lotCode} onChange={setLotCode} />
          <div role="group" aria-label="Geçiş yönü" className="d-flex gap-1">
            {['Entry', 'Exit'].map((direction) => (
              <button key={direction} type="button" className={desktopStyles.toolButton} aria-pressed={gate === direction}
                onClick={() => setGateSelection({ prefill, gate: direction })}>
                {gateLabel(direction)}
              </button>
            ))}
          </div>
        </StaffToolbar>
      ) : <PageHeader
        icon="bi-sign-turn-right"
        title="Manuel Geçiş"
        subtitle="Plaka okunamadığında veya kamera devre dışıyken giriş-çıkışı el ile yapın."
      />}

      <div className={classic ? desktopStyles.columns : 'row g-4 mb-4'}>
        {['Entry', 'Exit'].map((direction) => (
          <div key={direction} className={classic ? undefined : 'col-lg-6 col-xxl-4'} hidden={classic && gate !== direction}>
            <GateForm
              key={`${direction}-${prefill.gate === direction ? prefill.plate : ''}`}
              gate={direction}
              lotCode={lotCode}
              lotName={lotName(lotCode)}
              onDone={loadEvents}
              initialPlate={prefill.gate === direction ? prefill.plate : ''}
              classic={classic}
            />
          </div>
        ))}
        <div className={classic ? undefined : 'col-lg-6 col-xxl-4'}>
          <PermitCheckBox compact={classic} classic={classic} />
          {!classic && <div className="small text-secondary mt-2 px-1">
            <i aria-hidden="true" className="bi bi-info-circle me-1" />
            İzinsiz araçlar, otoparkta yalnızca engelli cepleri boşsa giriş alamaz. İzinli araçlara engelli cebi önerilir.
            Belge gişede görüldüyse yönetici &quot;Engelli İzinleri&quot; ekranından doğrudan onaylı izin ekleyebilir.
          </div>}
        </div>
        <div className="col-lg-6 col-xxl-4">
          <VehicleVerifyBox />
        </div>
      </div>

      <div className={classic ? desktopStyles.panel : 'card'}>
        <div className={classic ? `${desktopStyles.panelHeader} justify-content-between` : 'card-header d-flex justify-content-between align-items-center'}>
          <span>
            <i aria-hidden="true" className="bi bi-clock-history me-2 text-accent" />
            Son manuel geçişler
          </span>
          <button type="button" className="btn btn-sm btn-light" onClick={loadEvents} aria-label="Listeyi yenile" title="Listeyi yenile">
            <i aria-hidden="true" className="bi bi-arrow-clockwise" />
          </button>
        </div>
        <div className="card-body p-0">
          <ErrorAlert error={error} onRetry={loadEvents} className="m-3" />
          {events.length === 0 && !error ? (
            classic ? <p className={desktopStyles.status} role="status">Henüz manuel geçiş yok.</p>
              : <EmptyState icon="bi-sign-turn-right" title="Henüz manuel geçiş yok">Yukarıdaki formla yaptığınız girişler ve çıkışlar burada listelenir.</EmptyState>
          ) : (
            <div className={classic ? desktopStyles.tableArea : 'table-responsive'}>
              <table className={classic ? desktopStyles.table : 'table table-hover'} aria-label={classic ? 'Son manuel geçişler' : undefined}>
                <thead>
                  <tr>
                    <th>Zaman</th>
                    <th>Kapı</th>
                    <th>Plaka</th>
                    <th>Karar</th>
                    <th>Mesaj</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((ev) => {
                    const info = decisionInfo(ev.decision);
                    return (
                      <tr key={ev.id}>
                        <td className="small text-nowrap">{formatDateTime(ev.createdAt)}</td>
                        <td>{gateLabel(ev.gate)}</td>
                        <td className="text-nowrap">
                          <PlateBadge plate={ev.plate} size="sm" />
                          {ev.isDisabledPermit && (
                            <span className="badge badge-disabled ms-1" title="Engelli izinli">
                              <span aria-hidden="true">♿</span>
                            </span>
                          )}
                        </td>
                        <td>
                          <span className={`badge text-bg-${info.variant}`}>{info.label}</span>
                        </td>
                        <td className="small">{ev.message}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

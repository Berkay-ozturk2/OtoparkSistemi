import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getViolations } from '../../api/operator';
import useParkingHub from '../../realtime/useParkingHub';
import PageHeader from '../../components/PageHeader';
import StaffToolbar from '../../components/desktop/StaffToolbar';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import AllLotsSwitch from '../../components/operator/AllLotsSwitch';
import LiveBadge from '../../components/LiveBadge';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import StatCard from '../../components/StatCard';
import ViolationResolveModal from '../../components/ViolationResolveModal';
import { useToast } from '../../components/Toast';
import { useLot } from '../../lot/LotContext';
import { playAlertSound as playAlert } from '../../platform/bridge';
import { downloadCsv } from '../../utils/csv';
import { VIOLATION_STATUS, floorLabel, formatDateTime, timeAgo, violationStatus } from '../../utils/format';

const STATUS_OPTIONS = [
  { value: 'Open', label: 'Açık' },
  { value: 'Resolved', label: 'Çözüldü' },
  { value: 'FalseAlarm', label: 'Yanlış alarm' },
  { value: '', label: 'Tümü' },
];

/** Engelli park yeri ihlalleri (sözleşme 11.2 madde 5) — operatör/yönetici */
export default function Ihlaller({ classic = false }) {
  const toast = useToast();
  const navigate = useNavigate();
  // Otopark üst bardan seçilir; "Tüm otoparklar" anahtarı hepsini listeler
  const { lotCode: ctxLot, setLotCode, lotName } = useLot();
  const [allLots, setAllLots] = useState(false);
  const lot = allLots ? '' : ctxLot; // '' = tüm otoparklar
  // Masaüstünde üst bar yok: otopark bu sayfadaki seçiciden değişir ('' = tüm otoparklar)
  const pickLot = (code) => {
    setAllLots(!code);
    if (code) setLotCode(code);
  };
  const [status, setStatus] = useState('Open');
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toResolve, setToResolve] = useState(null);
  const [resolveAs, setResolveAs] = useState('Resolved');
  const filterRef = useRef({ lot, status });
  filterRef.current = { lot, status };

  const load = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await getViolations({ lot: lot || undefined, status: status || undefined });
      setList(Array.isArray(res) ? res : []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [lot, status]);

  useEffect(() => {
    load();
  }, [load]);

  const matches = (v) => {
    const f = filterRef.current;
    return (!f.lot || (v.lotCode || 'GAZI') === f.lot) && (!f.status || v.status === f.status);
  };

  const { status: hubStatus } = useParkingHub(
    {
      onViolationDetected: (v) => {
        if (!v) return;
        playAlert('Violation');
        toast.show(`♿ Yeni ihlal: ${v.lotName || v.lotCode || ''} · ${v.slotCode}`, 'danger', 9000);
        const item = { status: 'Open', ...v, _new: true };
        if (matches(item)) setList((cur) => [item, ...cur.filter((x) => x.id !== v.id)]);
      },
      onViolationResolved: (v) => {
        if (!v) return;
        setList((cur) =>
          cur
            .map((x) => (x.id === v.id ? { ...x, status: v.status || 'Resolved', resolvedAt: x.resolvedAt || new Date().toISOString() } : x))
            .filter((x) => x.id !== v.id || matches(x)),
        );
      },
      onReconnected: load,
    },
    { withAuth: true },
  );

  const openCount = list.filter((v) => v.status === 'Open').length;

  const exportCsv = () => {
    downloadCsv(
      `ihlaller-${lot || 'tum'}-${new Date().toISOString().slice(0, 10)}.csv`,
      ['No', 'Otopark', 'Cep', 'Bölge', 'Kat', 'Tespit', 'Kapanış', 'Durum', 'Not', 'Kapatan'],
      list.map((v) => [
        v.id,
        v.lotName || v.lotCode,
        v.slotCode,
        v.zoneCode,
        v.floor,
        formatDateTime(v.detectedAt),
        v.resolvedAt ? formatDateTime(v.resolvedAt) : '',
        violationStatus(v.status).label,
        v.note || '',
        v.resolvedBy || '',
      ]),
    );
  };

  const actions = (
    <>
      <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-primary'} onClick={exportCsv} disabled={list.length === 0}>
        <i aria-hidden="true" className="bi bi-download me-1" />
        CSV
      </button>
      <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-primary'} onClick={load} title="Yenile" aria-label="Yenile">
        <i aria-hidden="true" className="bi bi-arrow-clockwise" />
      </button>
    </>
  );

  return (
    <div className={classic ? desktopStyles.workspace : undefined}>
      {classic ? (
        <StaffToolbar title="Engelli Yeri İhlalleri">
          <LiveBadge status={hubStatus} />
          {actions}
        </StaffToolbar>
      ) : <PageHeader
        icon="bi-exclamation-diamond"
        title="Engelli Yeri İhlalleri"
        subtitle="Kamera, izinsiz bir aracın engelli cebine park ettiğini tespit ettiğinde ihlal açılır. Araç ayrılınca otomatik kapanır."
        badge={<LiveBadge status={hubStatus} />}
        actions={actions}
      />}

      <div className={classic ? desktopStyles.panel : 'card mb-3'}>
        <div className={classic ? desktopStyles.filters : 'card-body d-flex flex-wrap align-items-end gap-3'}>
          {classic ? <StaffLotPicker value={lot} onChange={pickLot} allowAll /> : <div>
            <div className="form-label small fw-semibold mb-1">Otopark</div>
            <AllLotsSwitch id="ih-all-lots" checked={allLots} onChange={setAllLots} className="py-1" />
          </div>}
          <div>
            {!classic && <div className="form-label small fw-semibold mb-1">Durum</div>}
            <div className={classic ? 'd-flex gap-1' : 'btn-group btn-group-sm'} role="group" aria-label="Durum filtresi">
              {STATUS_OPTIONS.map((o) => (
                <button
                  key={o.value || 'all'}
                  type="button"
                  className={classic ? desktopStyles.toolButton : `btn ${status === o.value ? 'btn-primary' : 'btn-outline-primary'}`}
                  aria-pressed={classic ? status === o.value : undefined}
                  onClick={() => setStatus(o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          {classic ? <span className="ms-auto small">Açık ihlal: <strong>{openCount}</strong></span> : <div className="ms-auto" style={{ minWidth: 220 }}>
            <StatCard
              icon="bi-exclamation-triangle"
              label="Listede açık ihlal"
              value={openCount}
              variant={openCount ? 'danger' : 'success'}
              size="sm"
            />
          </div>}
        </div>
      </div>

      <ErrorAlert error={error} onRetry={load} className="mb-3" />

      <div className={classic ? desktopStyles.panel : 'card'}>
        <div className="card-body p-0">
          {loading && list.length === 0 ? (
            <Loading text="İhlaller yükleniyor…" />
          ) : list.length === 0 ? classic ? (
            <p className={desktopStyles.status} role="status">{status === 'Open' ? 'Açık ihlal yok.' : 'Bu filtrede ihlal yok.'}</p>
          ) : (
            <EmptyState icon="bi-shield-check" title={status === 'Open' ? 'Açık ihlal yok' : 'Bu filtrede ihlal yok'}>
              {status === 'Open' ? 'Engelli park yerleri kurala uygun kullanılıyor.' : 'Başka bir durum seçin.'}
            </EmptyState>
          ) : (
            <div className={classic ? desktopStyles.tableArea : 'table-responsive'}>
              <table className={classic ? desktopStyles.table : 'table table-hover align-middle mb-0'} aria-label={classic ? 'Engelli yeri ihlalleri' : undefined}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Otopark</th>
                    <th>Cep</th>
                    <th>Tespit</th>
                    <th>Durum</th>
                    <th>Not / Kapatan</th>
                    <th className="text-end">İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((v) => {
                    const st = violationStatus(v.status);
                    return (
                      <tr key={v.id} className={v._new ? 'table-danger' : ''}>
                        <td className="text-secondary">{v.id}</td>
                        <td className="small">{v.lotName || lotName(v.lotCode)}</td>
                        <td>
                          <span className="badge badge-disabled">
                            <span aria-hidden="true">♿</span> {v.slotCode}
                          </span>
                          <div className="small text-secondary">
                            {v.zoneCode && <>{v.zoneCode} bölgesi</>}
                            {v.floor != null && <> · {floorLabel(v.floor)}</>}
                          </div>
                        </td>
                        <td className="small text-nowrap">
                          {formatDateTime(v.detectedAt)}
                          <div className="text-secondary">{timeAgo(v.detectedAt)}</div>
                        </td>
                        <td>
                          <span className={`badge text-bg-${st.variant}`}>
                            <i aria-hidden="true" className={`bi ${st.icon} me-1`} />
                            {st.label}
                          </span>
                          {v.resolvedAt && <div className="small text-secondary">{formatDateTime(v.resolvedAt)}</div>}
                        </td>
                        <td className="small">
                          {v.note || <span className="text-secondary">—</span>}
                          {v.resolvedBy && <div className="text-secondary">{v.resolvedBy}</div>}
                        </td>
                        <td className="text-end text-nowrap">
                          <button
                            type="button"
                            className="btn btn-sm btn-light me-1"
                            title="Canlı izlemede krokide göster" aria-label="Canlı izlemede krokide göster"
                            onClick={() => {
                              setLotCode(v.lotCode || 'GAZI');
                              navigate('/operator');
                            }}
                          >
                            <i aria-hidden="true" className="bi bi-map" />
                          </button>
                          {v.status === 'Open' && (
                            <>
                              <button
                                type="button"
                                className="btn btn-sm btn-success me-1"
                                onClick={() => {
                                  setResolveAs('Resolved');
                                  setToResolve(v);
                                }}
                              >
                                Çözüldü
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => {
                                  setResolveAs('FalseAlarm');
                                  setToResolve(v);
                                }}
                              >
                                Yanlış alarm
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="card-footer small text-secondary">
          <i aria-hidden="true" className="bi bi-info-circle me-1" />
          Durumlar: {Object.values(VIOLATION_STATUS).map((x) => x.label).join(' · ')}. Yanlış alarm: araç izinli olduğu hâlde oturumla
          eşleşmediyse (ör. plaka okunamadı).
        </div>
      </div>

      <ViolationResolveModal
        violation={toResolve}
        initialStatus={resolveAs}
        onClose={() => setToResolve(null)}
        onResolved={(v, newStatus) => {
          setList((cur) =>
            cur
              .map((x) => (x.id === v.id ? { ...x, status: newStatus, resolvedAt: new Date().toISOString() } : x))
              .filter((x) => x.id !== v.id || !status || x.status === status),
          );
        }}
      />
    </div>
  );
}

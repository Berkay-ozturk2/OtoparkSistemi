import PlateBadge from '../../../../components/PlateBadge';
import EmptyState from '../../../../components/EmptyState';
import { gateLabel } from '../../../../utils/format';
import { agentStatusInfo } from '../../../../utils/agentStatus';
import { isRunning, statusVariant } from '../utils';
import AgentTarget from './AgentTarget';

function ToggleButton({ agent, busy, onToggle }) {
  const running = isRunning(agent);
  return (
    <button
      type="button"
      className={`btn btn-sm ${running ? 'btn-outline-danger' : 'btn-success'}`}
      disabled={busy}
      onClick={(e) => {
        e.stopPropagation();
        onToggle(agent);
      }}
    >
      {busy ? (
        <span className="spinner-border spinner-border-sm" />
      ) : running ? (
        <>
          <i aria-hidden="true" className="bi bi-stop-fill me-1" />
          Durdur
        </>
      ) : (
        <>
          <i aria-hidden="true" className="bi bi-play-fill me-1" />
          Başlat
        </>
      )}
    </button>
  );
}

/** Kamera ajanları tablosu: satıra tıklayınca önizleme o kameraya geçer */
export default function AgentTable({
  agents,
  loading,
  selected,
  onSelect,
  layouts,
  lots,
  lotName,
  busyId,
  onAssign,
  onToggle,
}) {
  return (
    <div className="card h-100">
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-cpu me-2 text-accent" />
        Kamera Ajanları
      </div>
      <div className="card-body p-0">
        {agents.length === 0 ? (
          <EmptyState icon="bi-camera-video-off" title={loading ? 'Yükleniyor…' : 'Tanımlı ajan yok'}>
            {!loading &&
              'Kamera ajanları görüntü servisinin cameras.yaml dosyasında tanımlanır. Servisin çalıştığından emin olun.'}
          </EmptyState>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Ajan</th>
                  <th>Tür</th>
                  <th>Kaynak</th>
                  <th title="Giriş/çıkış: plaka olaylarının gideceği otopark · Doluluk: izlenen kroki/kat">
                    Otopark / Kroki
                  </th>
                  <th>Durum</th>
                  <th title="Kamera okuma / plaka tespit">FPS (kamera / tespit)</th>
                  <th>Son plaka</th>
                  <th className="text-end">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {agents.map((a) => (
                  <tr
                    key={a.id}
                    className={selected === a.id ? 'table-active' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={() => onSelect(a.id)}
                  >
                    <td className="fw-semibold">
                      <i
                        aria-hidden="true"
                        className={`bi ${a.type === 'Occupancy' ? 'bi-grid-3x3-gap' : 'bi-upc-scan'} me-1 text-accent`}
                      />
                      {a.id}
                    </td>
                    <td className="small">{a.type === 'Occupancy' ? 'Doluluk' : `Bariyer (${gateLabel(a.gate)})`}</td>
                    <td className="small text-truncate" style={{ maxWidth: 160 }} title={a.source}>
                      {a.source}
                    </td>
                    <td>
                      <AgentTarget
                        agent={a}
                        layouts={layouts}
                        lots={lots}
                        lotName={lotName}
                        busy={busyId === a.id}
                        onAssign={onAssign}
                      />
                    </td>
                    <td>
                      <span className={`badge text-bg-${statusVariant(a.status)}`} title={a.lastError || ''}>
                        {a.status ? agentStatusInfo(a.status).label : '—'}
                      </span>
                      {a.lastError && (
                        <i aria-hidden="true" className="bi bi-exclamation-triangle text-danger ms-1" title={a.lastError} />
                      )}
                    </td>
                    <td title="Kamera okuma hızı / plaka tespit hızı">
                      {a.cameraFps != null ? Number(a.cameraFps).toFixed(0) : '—'}
                      {' / '}
                      {a.fps != null ? Number(a.fps).toFixed(1) : '—'}
                    </td>
                    <td>{a.lastPlate ? <PlateBadge plate={a.lastPlate} size="sm" /> : '—'}</td>
                    <td className="text-end">
                      <ToggleButton agent={a} busy={busyId === a.id} onToggle={onToggle} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

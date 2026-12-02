import { DEFAULT_AGENT_LOT } from '../constants';
import LayoutOptions from './LayoutOptions';

/** Kameranın bağlı olduğu otopark (giriş/çıkış) ya da kroki (doluluk) seçimi */
export default function AgentTarget({ agent, layouts, lots, lotName, busy, onAssign }) {
  if (agent.type === 'Occupancy') {
    const known = layouts.some((l) => l.id === agent.layout);
    return (
      <select
        aria-label={`${agent.id} kamerasının izleyeceği kroki`}
        className="form-select form-select-sm"
        style={{ minWidth: 170 }}
        value={agent.layout || ''}
        disabled={busy || !layouts.length}
        title="Doluluk kamerasının izlediği kroki/kat"
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => onAssign(agent, { layout: e.target.value })}
      >
        {!known && <option value={agent.layout || ''}>{agent.layout || '—'}</option>}
        <LayoutOptions layouts={layouts} lotName={lotName} />
      </select>
    );
  }
  const code = agent.lotCode || DEFAULT_AGENT_LOT;
  return (
    <select
      aria-label={`${agent.id} kamerasının otoparkı`}
      className="form-select form-select-sm"
      style={{ minWidth: 150 }}
      value={code}
      disabled={busy || !lots.length}
      title="Plaka olaylarının gönderileceği otopark"
      onClick={(e) => e.stopPropagation()}
      onChange={(e) => onAssign(agent, { lot: e.target.value })}
    >
      {!lots.some((l) => l.code === code) && <option value={code}>{code}</option>}
      {lots.map((l) => (
        <option key={l.code} value={l.code}>
          {l.name}
        </option>
      ))}
    </select>
  );
}

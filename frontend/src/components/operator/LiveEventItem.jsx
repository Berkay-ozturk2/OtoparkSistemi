import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import PlateBadge from '../PlateBadge';
import LiveFlash, { liveFlashHost } from '../LiveFlash';
import { listItemLayout } from '../../utils/motion';
import { decisionInfo, formatPercent, formatTime, gateLabel, timeAgo } from '../../utils/format';

const FLASH_TONE = { Allowed: 'success', Denied: 'danger', PendingReview: 'warning' };

/**
 * Canlı geçiş olayı satırı. AnimatePresence içinde kullanılır: yeni olay yukarıdan
 * kayarak girer (layout), diğerleri yer açar; isNew ise kısa süre karara göre vurgulanır.
 */
export default function LiveEventItem({ ev, isNew = false }) {
  const [flash] = useState(isNew); // ilk mount'taki değer; yeniden çizimde vurgu kesilmez
  const info = decisionInfo(ev.decision);
  return (
    <motion.div className={`event-item ev-${ev.decision} ${liveFlashHost}`} {...listItemLayout}>
      {flash && <LiveFlash tone={FLASH_TONE[ev.decision] ?? 'info'} />}
      <div className="d-flex align-items-center gap-2 flex-wrap">
        <span className={`badge text-bg-${ev.gate === 'Exit' ? 'dark' : 'primary'}`}>
          <i aria-hidden="true" className={`bi ${ev.gate === 'Exit' ? 'bi-box-arrow-right' : 'bi-box-arrow-in-right'} me-1`} />
          {gateLabel(ev.gate)}
        </span>
        <PlateBadge plate={ev.plate} size="sm" />
        <span className={`badge text-bg-${info.variant}`}>
          <i aria-hidden="true" className={`bi ${info.icon} me-1`} />
          {info.label}
        </span>
        {ev.isManual && <span className="badge text-bg-light border">Manuel</span>}
        {ev.isDisabledPermit && (
          <span className="badge badge-disabled" title="Engelli izinli araç">
            <span aria-hidden="true">♿</span> İzinli
          </span>
        )}
        <span className="ms-auto small text-secondary text-nowrap" title={formatTime(ev.createdAt, true)}>
          {timeAgo(ev.createdAt)}
        </span>
      </div>
      <div className="small mt-1 d-flex flex-wrap gap-2 text-secondary">
        {ev.message && <span className="text-body">{ev.message}</span>}
        {ev.suggestedZone && (
          <span>
            · Önerilen bölge: <strong className="text-accent">{ev.suggestedZone}</strong>
          </span>
        )}
        {ev.suggestedSlot && (
          <span>
            · Cep: <strong>{ev.suggestedSlot}</strong>
          </span>
        )}
        {ev.confidence != null && <span>· Güven: {formatPercent(ev.confidence)}</span>}
        {ev.cameraId && <span>· {ev.cameraId}</span>}
      </div>
      {ev.decision === 'PendingReview' && (
        <Link to="/operator/onay-kuyrugu" className="small">
          Onay kuyruğuna git →
        </Link>
      )}
    </motion.div>
  );
}

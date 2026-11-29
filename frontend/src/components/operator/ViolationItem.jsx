import { useState } from 'react';
import { motion } from 'motion/react';
import LiveFlash, { liveFlashHost } from '../LiveFlash';
import { listItemLayout } from '../../utils/motion';
import { formatDateTime, timeAgo } from '../../utils/format';

/**
 * Açık engelli yeri ihlali satırı. Yeni ihlal (isNew) kırmızı tonla kısa süre vurgulanır;
 * çözülünce satır küçülerek çıkar, kalanlar layout ile kayar.
 */
export default function ViolationItem({ violation: v, isNew = false, onResolve, onFalseAlarm }) {
  const [flash] = useState(isNew);
  return (
    <motion.div className={`event-item violation-item ${liveFlashHost}`} {...listItemLayout}>
      {flash && <LiveFlash tone="danger" />}
      <div className="d-flex align-items-center gap-2 flex-wrap">
        <span className="badge badge-disabled">
          <span aria-hidden="true">♿</span> {v.slotCode}
        </span>
        {v.zoneCode && <span className="small text-secondary">{v.zoneCode} bölgesi</span>}
        <span className="ms-auto small text-secondary" title={formatDateTime(v.detectedAt)}>
          {timeAgo(v.detectedAt)}
        </span>
      </div>
      <div className="d-flex gap-2 mt-2">
        <button type="button" className="btn btn-sm btn-success" onClick={() => onResolve(v)}>
          <i aria-hidden="true" className="bi bi-check2 me-1" />
          Çözüldü
        </button>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => onFalseAlarm(v)}>
          <i aria-hidden="true" className="bi bi-bell-slash me-1" />
          Yanlış alarm
        </button>
      </div>
    </motion.div>
  );
}

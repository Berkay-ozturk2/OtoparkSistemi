import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PlateBadge from '../PlateBadge';
import LiveFlash, { liveFlashHost } from '../LiveFlash';
import useNewKeys from '../../utils/useNewKeys';
import { listItemLayout } from '../../utils/motion';
import { formatTime, formatDate } from '../../utils/format';
import styles from './RecentGateEvents.module.css';

const isToday = (v) => new Date(v).toDateString() === new Date().toDateString();
const evKey = (ev) => ev.id;

function GateRow({ ev, showLot, fresh }) {
  // Vurgu ilk mount'ta dondurulur; sonraki yenilemeler yarıda kesmez
  const [flash] = useState(fresh);
  const exit = ev.gate === 'Exit';
  const flagged = ev.decision === 'Denied' || ev.decision === 'PendingReview';
  return (
    <motion.tr className={`${flagged ? 'gate-flagged' : ''} ${liveFlashHost}`} {...listItemLayout}>
      <td className="gate-time">
        {flash && <LiveFlash tone={flagged ? 'danger' : exit ? 'info' : 'success'} />}
        {formatTime(ev.createdAt)}
        {!isToday(ev.createdAt) && <span className="gate-day">{formatDate(ev.createdAt)}</span>}
      </td>
      <td>
        <span className={`gate-dir ${exit ? 'gate-exit' : 'gate-entry'}`}>
          <i className={`bi ${exit ? 'bi-box-arrow-right' : 'bi-box-arrow-in-right'}`} aria-hidden="true" />
          <span className="gate-dir-text">{exit ? 'Çıkış' : 'Giriş'}</span>
        </span>
        {ev.decision === 'Denied' && <span className="gate-note">reddedildi</span>}
        {ev.decision === 'PendingReview' && <span className="gate-note">onay bekliyor</span>}
        {flash && <span className="visually-hidden"> (yeni)</span>}
      </td>
      <td>
        <PlateBadge plate={ev.plate} size="sm" />
        {showLot && ev.lotCode && <span className="gate-lot">{ev.lotCode}</span>}
      </td>
      <td className="text-end">
        {ev.zoneCode ? <span className="gate-block">{ev.zoneCode}</span> : <span className="text-secondary">—</span>}
      </td>
    </motion.tr>
  );
}

/**
 * Son giriş-çıkış kayıtları: saat, yön, plaka, blok.
 * Yön hem okla hem metinle gösterilir; reddedilen / onay bekleyen geçişler ayrıca işaretlenir.
 * Canlı yenilemede yeni satırlar yukarıdan kayarak girer ve kısa süre vurgulanır;
 * resetKey (ör. seçili otopark) değişince mevcut satırlar yeni sayılmaz.
 */
export default function RecentGateEvents({ events, showLot = false, resetKey }) {
  const fresh = useNewKeys(events, evKey, resetKey);

  if (!events || events.length === 0) {
    return (
      <div className="pending-empty">
        <i className="bi bi-sign-turn-right" aria-hidden="true" />
        <span>Henüz giriş-çıkış kaydı yok.</span>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className={`table table-sm gate-log mb-0 ${styles.table}`}>
        <thead>
          <tr>
            <th scope="col">Saat</th>
            <th scope="col">Yön</th>
            <th scope="col">Plaka</th>
            <th scope="col" className="text-end">
              Blok
            </th>
          </tr>
        </thead>
        <tbody>
          <AnimatePresence initial={false}>
            {events.map((ev) => (
              <GateRow key={ev.id} ev={ev} showLot={showLot} fresh={fresh.has(ev.id)} />
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}

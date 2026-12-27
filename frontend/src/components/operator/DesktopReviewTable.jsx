import { useState } from 'react';
import Modal from '../Modal';
import ReviewCard from './ReviewCard';
import { formatDateTime, formatPercent, gateLabel } from '../../utils/format';
import styles from './DesktopReviewTable.module.css';

export default function DesktopReviewTable({ queue, pending, error, onResolved, onManual }) {
  const [selectedId, setSelectedId] = useState(null);
  const selected = queue.find((item) => item.id === selectedId);
  const close = () => setSelectedId(null);

  return (
    <>
      <table className={styles.table}>
        <caption className="visually-hidden">Onay bekleyen plaka okumaları</caption>
        <thead>
          <tr>
            <th scope="col">Plaka</th>
            <th scope="col">Yön</th>
            <th scope="col">Kamera</th>
            <th scope="col">Okuma zamanı</th>
            <th scope="col">Güven</th>
          </tr>
        </thead>
        <tbody>
          {queue.map((item) => (
            <tr key={item.id}>
              <th scope="row">
                <button type="button" className={styles.plate} onClick={() => setSelectedId(item.id)} aria-haspopup="dialog">
                  {item.plateRead || 'Okunamadı'}
                </button>
              </th>
              <td>{gateLabel(item.gate)}</td>
              <td>{item.cameraId || '—'}</td>
              <td>{formatDateTime(item.createdAt)}</td>
              <td>{item.confidence == null ? '—' : formatPercent(item.confidence)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!queue.length && !error && (
        <p className={styles.status} role="status">{pending ? 'Kuyruk yükleniyor…' : 'Bekleyen okuma yok.'}</p>
      )}
      <Modal show={Boolean(selected)} title="Plaka İnceleme" size="lg" onClose={close}>
        {selected && (
          <ReviewCard
            key={selected.id}
            item={selected}
            expanded
            onResolved={(id) => { close(); onResolved(id); }}
            onManual={(plate, item) => { close(); onManual(plate, item); }}
          />
        )}
      </Modal>
    </>
  );
}

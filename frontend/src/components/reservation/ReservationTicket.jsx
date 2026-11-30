/*
  From Uiverse.io by zeeshan_2112 - https://uiverse.io/zeeshan_2112/shy-rattlesnake-3
  MIT License, Copyright (c) zeeshan_2112 (zeeshan khan)
*/
import { formatCurrency, formatDate, formatTime } from '../../utils/format';
import styles from './ReservationTicket.module.css';

/** Durum → etiket tonu: ödeme bekliyor amber, onaylı/içeride Powder Blue, kapanmış soluk */
function toneOf(status) {
  if (status === 'PendingPayment') return 'pending';
  if (status === 'Confirmed' || status === 'CheckedIn') return 'active';
  return 'done';
}

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

/**
 * Rezervasyon bileti (Rezervasyonlarım).
 *  reservation : ReservationDto (slotCode, slotChosen, slotSelectionFee dâhil)
 *  lotLabel    : otopark adı
 *  statusLabel : durum metni (ör. "Onaylandı")
 *  children    : biletin altındaki aksiyonlar (Öde, Yol tarifi, İptal)
 */
export default function ReservationTicket({ reservation: r, lotLabel, statusLabel, children }) {
  const disabled = r.slotType === 'Disabled';
  const timeText = sameDay(r.startTime, r.endTime)
    ? `${formatTime(r.startTime)} – ${formatTime(r.endTime)}`
    : `${formatTime(r.startTime)} – ${formatTime(r.endTime)} (+1)`;
  const slotNote = r.slotCode ? (r.slotChosen ? 'Sizin seçiminiz' : 'Otomatik atandı') : 'Girişte atanır';

  return (
    <article className="d-flex flex-column align-items-center gap-2" aria-label={`Rezervasyon #${r.id}`}>
      <div className={styles.wrapper} data-tone={toneOf(r.status)}>
        <div className={styles.ticket}>
          <span className={styles.hoverShadow} aria-hidden="true" />
          <span className={styles.shine} aria-hidden="true" />
          <div className={styles.main}>
            <div className={styles.content}>
              <div className={styles.header}>
                <div className={styles.logo}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <path d="M9.5 17V7h3.2a3.2 3.2 0 0 1 0 6.4H9.5" fill="none" stroke="#080402" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  SharkPark
                </div>
                <div className={styles.type}>{statusLabel}</div>
              </div>

              <h3 className={styles.title}>
                Bölge {r.zoneCode}
                <br />
                {formatDate(r.startTime)}
              </h3>
              <div className={styles.subtitle}>{lotLabel || r.zoneName}</div>

              <dl className={styles.details}>
                <div className={styles.item}>
                  <dt className={styles.label}>Plaka</dt>
                  <dd className={styles.value}>{r.plate}</dd>
                </div>
                <div className={styles.item}>
                  <dt className={styles.label}>Saat</dt>
                  <dd className={styles.value}>{timeText}</dd>
                </div>
                <div className={styles.item}>
                  <dt className={styles.label}>Bölge</dt>
                  <dd className={styles.value}>{r.zoneName || r.zoneCode}</dd>
                </div>
                <div className={styles.item}>
                  <dt className={styles.label}>Tutar</dt>
                  <dd className={styles.value}>
                    {formatCurrency(r.amount)}
                    {r.slotChosen && r.slotSelectionFee > 0 && (
                      <span className={styles.valueNote}>yer seçimi {formatCurrency(r.slotSelectionFee)} dâhil</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
            <div className={styles.perforation} aria-hidden="true">
              <div className={styles.perfLine} />
            </div>
          </div>

          <div className={styles.stub}>
            <div className={styles.barcodeContainer} aria-hidden="true">
              <div className={styles.barcode} />
              <div className={styles.barcodeId}>
                SP-{String(r.id).padStart(5, '0')}-{r.zoneCode}
              </div>
            </div>
            <div className={styles.admit}>
              <div className={styles.admitText}>
                {disabled && <span aria-hidden="true">♿ </span>}Park yeri
              </div>
              <div className={styles.admitNum}>{r.slotCode || '—'}</div>
              <div className={styles.admitNote}>{slotNote}</div>
            </div>
          </div>
        </div>
      </div>
      {children && <div className="d-flex flex-wrap justify-content-center gap-1">{children}</div>}
    </article>
  );
}

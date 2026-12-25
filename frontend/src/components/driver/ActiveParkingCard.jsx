import { Link } from 'react-router-dom';
import EmptyState from '../EmptyState';
import PlateBadge from '../PlateBadge';
import { formatCurrency, formatDateTime, formatDuration, minutesSince, reservationStatus } from '../../utils/format';
import { normalizePlate } from '../../utils/plate';

/**
 * Sürücü paneli · Şu an otoparkta: içerideki araçlar (süre, güncel ücret, Öde) ve yaklaşan rezervasyonlar.
 */
export default function ActiveParkingCard({ active, upcoming }) {
  return (
    <div className="card h-100" id="aktif-park">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span>
          <i aria-hidden="true" className="bi bi-p-circle me-2 text-accent" />
          Şu An Otoparkta
        </span>
        <span className="badge text-bg-primary rounded-pill">{active.length}</span>
      </div>
      <div className="card-body">
        {active.length === 0 ? (
          <EmptyState icon="bi-p-circle" title="Şu anda otoparkta aracınız yok">
            Aracınız giriş yaptığında burada süre ve güncel ücret görünecek.
          </EmptyState>
        ) : (
          <div className="d-flex flex-column gap-3">
            {active.map((s) => {
              const mins = s.durationMinutes ?? minutesSince(s.entryTime);
              return (
                <div key={s.id} className="border rounded-3 p-3 d-flex flex-wrap align-items-center gap-3">
                  <PlateBadge plate={s.plate} size="lg" />
                  <div className="flex-grow-1">
                    {s.lotName && <div className="small text-secondary fw-semibold">{s.lotName}</div>}
                    <div className="fw-semibold">
                      <i aria-hidden="true" className="bi bi-geo-alt-fill text-accent me-1" />
                      {s.zoneCode ? `${s.zoneCode} Bölgesi` : 'Bölge belirtilmemiş'}
                      {s.slotCode && ` · ${s.slotCode}`}
                      {s.isDisabledPermit && (
                        <span className="badge badge-disabled ms-2" title="Engelli izinli giriş">
                          <span aria-hidden="true">♿</span>
                        </span>
                      )}
                    </div>
                    <div className="small text-secondary">
                      Giriş: {formatDateTime(s.entryTime)} · {formatDuration(Math.max(mins, minutesSince(s.entryTime)))}
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="small text-secondary">Güncel ücret</div>
                    <div className="fs-5 fw-bold">{formatCurrency(s.fee)}</div>
                    {s.isPaid ? (
                      <span className="badge text-bg-success">Ödendi</span>
                    ) : s.isSubscriber ? (
                      <span className="badge text-bg-success">Abone</span>
                    ) : !(Number(s.fee) > 0) ? (
                      <span className="badge text-bg-info">Ödeme gerekmiyor</span>
                    ) : (
                      <Link to={`/ucret-ode?plaka=${normalizePlate(s.plate)}`} className="btn btn-sm btn-accent mt-1">
                        Öde
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {upcoming.length > 0 && (
          <div className="mt-4">
            <div className="fw-semibold mb-2">
              <i aria-hidden="true" className="bi bi-calendar-check me-2 text-accent" />
              Yaklaşan rezervasyonlar
            </div>
            <ul className="list-group">
              {upcoming.map((r) => {
                const st = reservationStatus(r.status);
                return (
                  <li key={r.id} className="list-group-item d-flex flex-wrap align-items-center gap-2">
                    <PlateBadge plate={r.plate} size="sm" />
                    <span className="small">
                      {r.lotName ? `${r.lotName} · ` : ''}
                      {r.zoneName || r.zoneCode} · {formatDateTime(r.startTime)} – {formatDateTime(r.endTime)}
                    </span>
                    {r.slotType === 'Disabled' && (
                      <span className="badge badge-disabled" title="Engelli park yeri">
                        <span aria-hidden="true">♿</span>
                      </span>
                    )}
                    <span className={`badge text-bg-${st.variant} ms-auto`}>{st.label}</span>
                  </li>
                );
              })}
            </ul>
            <Link to="/surucu/rezervasyon" className="small d-inline-block mt-2">
              Tüm rezervasyonlarım →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

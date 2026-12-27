import { Link } from 'react-router-dom';
import EmptyState from '../EmptyState';
import PlateBadge from '../PlateBadge';
import { permitStatus } from '../../utils/format';
import { normalizePlate } from '../../utils/plate';

/**
 * Sürücü paneli · Araçlarım: plaka ekleme formu ve araç listesi (içeride mi, engelli izni durumu).
 * Form durumu ve kaydetme sayfadadır; bu bileşen yalnızca gösterir.
 */
export default function VehiclesCard({
  vehicles,
  active,
  permitStatusOf,
  plate,
  onPlateChange,
  nickname,
  onNicknameChange,
  plateErr,
  adding,
  onSubmit,
  onDelete,
}) {
  return (
    <div className="card h-100" id="araclarim">
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-car-front me-2 text-accent" />
        Araçlarım
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit} className="row g-2 mb-3" noValidate>
          <div className="col-sm-5">
            <input
              className={`form-control text-uppercase ${plateErr ? 'is-invalid' : ''}`}
              placeholder="Plaka (34 ABC 123)"
              value={plate}
              maxLength={12}
              onChange={(e) => onPlateChange(e.target.value)}
              aria-label="Plaka"
            />
            <div className="invalid-feedback">{plateErr}</div>
          </div>
          <div className="col-sm-4">
            <input
              className="form-control"
              placeholder="Takma ad (ör. Ailem)"
              value={nickname}
              maxLength={40}
              onChange={(e) => onNicknameChange(e.target.value)}
              aria-label="Takma ad"
            />
          </div>
          <div className="col-sm-3 d-grid">
            <button type="submit" className="btn btn-primary" disabled={adding}>
              {adding ? <span className="spinner-border spinner-border-sm" /> : <i aria-hidden="true" className="bi bi-plus-lg me-1" />}
              Ekle
            </button>
          </div>
        </form>

        {vehicles.length === 0 ? (
          <EmptyState icon="bi-car-front" title="Henüz araç eklemediniz">
            Rezervasyon yapabilmek ve aracınızı takip etmek için plakanızı ekleyin.
          </EmptyState>
        ) : (
          <ul className="list-group list-group-flush">
            {vehicles.map((v) => {
              const inside = active.find((s) => normalizePlate(s.plate) === normalizePlate(v.plate));
              const ps = permitStatusOf(v);
              const info = ps ? permitStatus(ps) : null;
              return (
                <li key={v.id} className="list-group-item px-0 d-flex align-items-center gap-3">
                  <PlateBadge plate={v.plate} className="flex-shrink-0" />
                  <div className="flex-grow-1 min-w-0">
                    <div className="fw-semibold text-truncate">{v.nickname || 'Araç'}</div>
                    {inside ? (
                      <span className="badge text-bg-primary text-wrap text-start lh-sm">
                        <i aria-hidden="true" className="bi bi-p-circle me-1" />
                        İçeride · {inside.lotName ? `${inside.lotName} · ` : ''}
                        {inside.zoneCode} bölgesi
                      </span>
                    ) : (
                      <span className="small text-secondary">Otopark dışında</span>
                    )}
                    {!v.isVerified && (
                      <span className="badge ms-1 text-bg-warning">
                        <i aria-hidden="true" className="bi bi-shield-exclamation me-1" />
                        Doğrulanmadı
                      </span>
                    )}
                    {info && (
                      <span
                        className={`badge ms-1 ${ps === 'Approved' ? 'badge-disabled' : `text-bg-${info.variant}`}`}
                        title="Engelli park izni durumu"
                      >
                        <span aria-hidden="true">♿</span> {info.label}
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/aracim-nerede?plaka=${normalizePlate(v.plate)}`}
                    className="btn btn-sm btn-light"
                    title="Aracım nerede?"
                    aria-label="Aracım nerede?"
                  >
                    <i aria-hidden="true" className="bi bi-geo-alt" />
                  </Link>
                  <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onDelete(v)} title="Sil" aria-label="Sil">
                    <i aria-hidden="true" className="bi bi-trash" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {vehicles.some((v) => !v.isVerified) && (
          <p className="small text-secondary mt-2 mb-0">
            <i aria-hidden="true" className="bi bi-info-circle me-1" />
            Doğrulanmamış aracın park geçmişi gizlidir. Doğrulatmak için ruhsatınızı otopark görevlisine gösterin.
          </p>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import EmptyState from '../EmptyState';
import PlateBadge from '../PlateBadge';
import { formatDate, isPermitValid, permitStatus } from '../../utils/format';
import { normalizePlate } from '../../utils/plate';

/**
 * Sürücü paneli · Engelli park izni. Başvuru formu yalnızca "Başvuru yap" ile açılır (çoğu sürücü
 * kullanmaz); önceki başvurular varsa durumlarıyla listelenir.
 * onSubmit(e) başarılı olursa true döndürür; form kapanır.
 */
export default function PermitCard({ vehicles, permits, permitStatusOf, form, onFormChange, error, applying, onSubmit, holderPlaceholder }) {
  const [open, setOpen] = useState(false);
  const sorted = [...permits].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const set = (key) => (e) => onFormChange((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    const ok = await onSubmit(e);
    if (ok) setOpen(false);
  };

  return (
    <div className="card" id="engelli-izni">
      <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
        <span>
          <i aria-hidden="true" className="bi bi-person-wheelchair me-2 text-accent" />
          Engelli Park İzni
        </span>
        {!open && vehicles.length > 0 && (
          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setOpen(true)}>
            <i aria-hidden="true" className="bi bi-plus-lg me-1" />
            Başvuru yap
          </button>
        )}
      </div>
      <div className="card-body">
        <p className="small text-secondary mb-3">
          Onaylı izinli araçlar <span aria-hidden="true">♿</span> engelli park yerlerini kullanabilir ve rezerve edebilir.
          {vehicles.length === 0 && ' Başvuru yapabilmek için önce aracınızı ekleyin.'}
        </p>

        {open && (
          <form onSubmit={submit} noValidate className="border rounded-3 p-3 mb-3">
            <div className="row g-2">
              <div className="col-md-4">
                <label htmlFor="pm-plate" className="form-label small fw-semibold">
                  Araç
                </label>
                <select id="pm-plate" className="form-select" value={form.plate} onChange={set('plate')}>
                  <option value="">Araç seçin…</option>
                  {vehicles.map((v) => {
                    const ps = permitStatusOf(v);
                    return (
                      <option key={v.id} value={normalizePlate(v.plate)}>
                        {v.plate}
                        {v.nickname ? ` — ${v.nickname}` : ''}
                        {ps ? ` (${permitStatus(ps).label})` : ''}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="col-md-4">
                <label htmlFor="pm-holder" className="form-label small fw-semibold">
                  İzin sahibinin adı soyadı
                </label>
                <input
                  id="pm-holder"
                  className="form-control"
                  value={form.holderName}
                  placeholder={holderPlaceholder || 'Ad Soyad'}
                  maxLength={100}
                  onChange={set('holderName')}
                />
              </div>
              <div className="col-md-4">
                <label htmlFor="pm-doc" className="form-label small fw-semibold">
                  Belge no
                </label>
                <input
                  id="pm-doc"
                  className="form-control"
                  value={form.documentNo}
                  maxLength={50}
                  placeholder="Engelli kartı / rapor no"
                  onChange={set('documentNo')}
                />
              </div>
            </div>
            {error && <div className="alert alert-danger py-2 small mt-3 mb-0">{error}</div>}
            <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
              <button type="submit" className="btn btn-primary" disabled={applying}>
                {applying ? <span className="spinner-border spinner-border-sm me-2" /> : <i aria-hidden="true" className="bi bi-send me-2" />}
                Başvur
              </button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => setOpen(false)} disabled={applying}>
                Vazgeç
              </button>
            </div>
            <div className="form-text mt-2">
              <i aria-hidden="true" className="bi bi-shield-lock me-1" />
              Belge bilgisi yalnızca izin doğrulaması için kullanılır (KVKK). Başvuru yönetici onayına düşer.
            </div>
          </form>
        )}

        {sorted.length === 0 ? (
          !open && (
            <EmptyState icon="bi-person-wheelchair" title="Henüz başvurunuz yok" className="py-2">
              İhtiyacınız varsa “Başvuru yap” ile izin isteyebilirsiniz.
            </EmptyState>
          )
        ) : (
          <div className="table-responsive">
            <table className="table table-sm align-middle mb-0">
              <thead>
                <tr>
                  <th>Plaka</th>
                  <th>İzin sahibi</th>
                  <th>Durum</th>
                  <th>Geçerlilik</th>
                  <th>Başvuru</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p) => {
                  const st = permitStatus(p.status);
                  const expired = p.status === 'Approved' && !isPermitValid(p);
                  return (
                    <tr key={p.id}>
                      <td>
                        <PlateBadge plate={p.plate} size="sm" />
                      </td>
                      <td className="small">{p.holderName}</td>
                      <td>
                        <span className={`badge text-bg-${expired ? 'secondary' : st.variant}`}>
                          <i aria-hidden="true" className={`bi ${st.icon} me-1`} />
                          {expired ? 'Süresi doldu' : st.label}
                        </span>
                        {p.note && (
                          <div className="small text-secondary mt-1" title="Yönetici notu">
                            <i aria-hidden="true" className="bi bi-chat-left-text me-1" />
                            {p.note}
                          </div>
                        )}
                      </td>
                      <td className="small text-nowrap">{p.status === 'Approved' ? (p.validUntil ? formatDate(p.validUntil) : 'Süresiz') : '—'}</td>
                      <td className="small text-nowrap">{formatDate(p.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

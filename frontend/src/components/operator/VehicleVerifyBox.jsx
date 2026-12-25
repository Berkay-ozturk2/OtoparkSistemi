import { useState } from 'react';
import { getVehicleOwners, setVehicleVerified } from '../../api/operator';
import { normalizePlate, plateError } from '../../utils/plate';
import { formatDate } from '../../utils/format';

/**
 * Gişede araç sahipliği doğrulaması: plakayı hesabına ekleyen kullanıcılar listelenir; görevli ruhsatı görüp doğrular.
 * Doğrulanmamış araçta sürücü park geçmişini ve engelli izni bilgisini göremez.
 */
export default function VehicleVerifyBox({ className = '' }) {
  const [plate, setPlate] = useState('');
  const [busy, setBusy] = useState(false);
  const [owners, setOwners] = useState(null);
  const [err, setErr] = useState(null);

  const run = async (action) => {
    setBusy(true);
    setErr(null);
    try {
      await action();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const n = normalizePlate(plate);
    const v = plateError(n);
    setErr(v);
    setOwners(null);
    if (!v) run(async () => setOwners((await getVehicleOwners(n)) || []));
  };

  const onToggle = (owner) =>
    run(async () => {
      const updated = await setVehicleVerified(owner.id, !owner.verifiedAt);
      setOwners((list) => list.map((o) => (o.id === updated.id ? updated : o)));
    });

  return (
    <div className={`card ${className}`}>
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-person-vcard me-2 text-accent" />
        Araç sahipliği doğrulama
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit} className="d-flex gap-2" noValidate>
          <input
            className={`form-control text-uppercase ${err ? 'is-invalid' : ''}`}
            placeholder="Plaka (06 ABC 123)"
            value={plate}
            maxLength={12}
            onChange={(e) => {
              setPlate(e.target.value.toUpperCase());
              setOwners(null);
            }}
            aria-label="Sahiplik doğrulaması için plaka"
          />
          <button type="submit" className="btn btn-primary text-nowrap" disabled={busy}>
            <i aria-hidden="true" className="bi bi-search me-1" />
            Bul
          </button>
        </form>
        {err && (
          <div role="alert" className="text-danger small mt-2">
            {err}
          </div>
        )}
        {owners?.length === 0 && <div className="small text-secondary mt-3">Bu plakayı hesabına ekleyen kullanıcı yok.</div>}
        {owners?.length > 0 && (
          <ul className="list-group list-group-flush mt-2">
            {owners.map((o) => (
              <li key={o.id} className="list-group-item px-0 d-flex align-items-center gap-2">
                <div className="flex-grow-1 min-w-0">
                  <div className="fw-semibold text-truncate">{o.ownerName}</div>
                  <div className="small text-secondary text-truncate">{o.ownerEmail}</div>
                  {o.verifiedAt && (
                    <div className="small text-success">
                      <i aria-hidden="true" className="bi bi-patch-check-fill me-1" />
                      Doğrulandı · {formatDate(o.verifiedAt)}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className={`btn btn-sm text-nowrap ${o.verifiedAt ? 'btn-outline-danger' : 'btn-success'}`}
                  disabled={busy}
                  onClick={() => onToggle(o)}
                >
                  {o.verifiedAt ? 'Doğrulamayı kaldır' : 'Ruhsatı gördüm, doğrula'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

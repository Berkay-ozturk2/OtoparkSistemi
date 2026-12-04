import { formatDateTime } from '../../../utils/format';
import { modelRows } from '../utils';
import styles from './Mobility.module.css';

const STATE_TEXT = {
  egitiliyor: 'Model ilk açılışta eğitiliyor (birkaç saniye sürer).',
  hata: 'Model eğitilemedi; temel yöntem (geçen hafta / son değer) kullanılıyor.',
  yok: 'Model dosyası yok; temel yöntem kullanılıyor.',
  'servis-kapali': 'Tahmin servisi kapalı; yol tarifi anlık boş yer sayısıyla çalışır.',
};

const fmt = (v) => (v === null || v === undefined ? '—' : `${v.toLocaleString('tr-TR', { maximumFractionDigits: 1 })}`);

/**
 * Tahmin modelinin şeffaflık kartı: veri kaynağı, zaman bölmesi ve 15/30/60 dk için test hataları (MAE) temel yöntemlerle.
 * info: GET /api/mobility/model yanıtı
 */
export default function ModelCard({ info, loading }) {
  const rows = modelRows(info?.metrics);
  const row30 = rows.find((r) => r.horizon === 30);
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header d-flex align-items-center gap-2 flex-wrap">
        <span className="fw-semibold">
          <i aria-hidden="true" className="bi bi-cpu me-2 text-accent" />
          Tahmin modeli
        </span>
        {info?.available && info.version && <span className="badge bg-body-tertiary text-body border">{info.version}</span>}
        {info?.isSynthetic && <span className="badge text-bg-warning">sentetik / örnek veri</span>}
      </div>
      <div className="card-body">
        {loading && (
          <div className="placeholder-glow">
            <span className="placeholder col-12" />
          </div>
        )}
        {!loading && !info?.available && (
          <div className="alert alert-light border small py-2 mb-0">
            <i aria-hidden="true" className="bi bi-plug me-1" />
            {STATE_TEXT[info?.state] || info?.message || STATE_TEXT['servis-kapali']}
          </div>
        )}
        {info?.available && (
          <>
            <dl className="row small mb-2">
              <dt className="col-5 text-secondary fw-normal">Veri kaynağı</dt>
              <dd className="col-7 mb-1">{info.dataSource}</dd>
              <dt className="col-5 text-secondary fw-normal">Eğitim</dt>
              <dd className="col-7 mb-1">{info.trainUntil ? `${formatDateTime(info.trainUntil)} öncesi` : '—'}</dd>
              <dt className="col-5 text-secondary fw-normal">Test</dt>
              <dd className="col-7 mb-1">
                {info.testFrom ? formatDateTime(info.testFrom) : '—'} – {info.testTo ? formatDateTime(info.testTo) : '—'}
              </dd>
              <dt className="col-5 text-secondary fw-normal">Yöntem</dt>
              <dd className="col-7 mb-0">Gradient boosting, ufuk başına bir model</dd>
            </dl>
            <div className="table-responsive">
              <table className="table table-sm align-middle mb-2">
                <caption className="small">
                  Ortalama mutlak hata (MAE), doluluk yüzde puanı — küçük daha iyi. Test verisi her zaman eğitimden sonradır.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Ufuk</th>
                    <th scope="col" className="text-end">Model</th>
                    <th scope="col" className="text-end">Son değer</th>
                    <th scope="col" className="text-end">Geçen hafta</th>
                    <th scope="col" className="text-end">Kazanç</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.horizon}>
                      <th scope="row">{r.horizon} dk</th>
                      <td className={`text-end fw-bold ${styles.num}`}>{fmt(r.model)}</td>
                      <td className={`text-end ${styles.num}`}>{fmt(r.lastValue)}</td>
                      <td className={`text-end ${styles.num}`}>{fmt(r.lastWeek)}</td>
                      <td className={`text-end ${styles.num}`}>
                        {r.beats ? (
                          <span className="text-success">
                            <i aria-hidden="true" className="bi bi-check-circle me-1" />%{fmt(r.improvement)}
                          </span>
                        ) : (
                          <span className="text-danger">
                            <i aria-hidden="true" className="bi bi-x-circle me-1" />
                            geçemedi
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {row30 && (
              <div className={`alert ${row30.beats ? 'alert-success' : 'alert-warning'} small py-2 mb-0`}>
                <strong>Başarı ölçütü (30 dk):</strong> model hatası iki temel yöntemden de düşük olmalı —{' '}
                {row30.beats ? 'sağlanıyor.' : 'sağlanmıyor; daha fazla gerçek gözlem gerekiyor.'}
                {info.isSynthetic && ' Bu sonuç sentetik veriyle ölçülmüştür; gerçek otopark başarısını göstermez.'}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

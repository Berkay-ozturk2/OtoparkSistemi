import styles from './Mobility.module.css';

const ENDPOINTS = [
  { path: '/api/open/occupancy', text: 'Anlık toplu doluluk (kapasite, dolu, boş, konum)' },
  { path: '/api/parking/forecast?minutes=30', text: 'Tüm otoparklar için 30 dk sonrası tahmini' },
  { path: '/api/open/entries/hourly', text: 'Saatlik giriş sayıları (diferansiyel mahremiyetle gürültülü)' },
];

/** Açık veri uç noktaları. apiUrl: API kökü (boşsa aynı sunucu) */
export default function OpenDataCard({ apiUrl }) {
  const base = (apiUrl || '').replace(/\/$/, '');
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header fw-semibold">
        <i aria-hidden="true" className="bi bi-share me-2 text-accent" />
        Açık veri
      </div>
      <div className="list-group list-group-flush">
        {ENDPOINTS.map((e) => (
          <a
            key={e.path}
            className="list-group-item list-group-item-action"
            href={`${base}${e.path}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className={styles.code}>GET {e.path}</div>
            <div className="small text-secondary">{e.text}</div>
          </a>
        ))}
      </div>
      <div className="card-body small text-secondary">
        <i aria-hidden="true" className="bi bi-shield-check me-1" />
        Yalnızca toplu sayılar yayımlanır: plaka, oturum, kullanıcı ya da konum geçmişi yoktur. Yönlendirme kayıtları da
        anonimdir (15 dakikaya yuvarlanmış zaman, otopark kodları, 100 m&apos;ye yuvarlanmış ek yol).
      </div>
    </div>
  );
}

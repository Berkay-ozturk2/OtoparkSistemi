// YALNIZCA GELİŞTİRME: hızlı test girişi kartları.
//
// Bu modül giriş ekranından `import.meta.env.DEV ? lazy(() => import(...)) : null` ile yüklenir; üretim
// derlemesinde (web `npm run build`, masaüstü `build:desktop` ve paketlenmiş sürüm) koşul derleme anında
// false olur ve modül pakete hiç girmez. `npm run check:dist-secrets` bunu derleme çıktısında doğrular.
//
// Parolalar koda yazılmaz: frontend/.env.development.local dosyasından (git'e girmez) okunur.
// Şablon: frontend/dev-quick-login.example (".env.development.local" adıyla kopyalayın). Parola tanımlı değilse kart yalnızca e-postayı doldurur.

const ACCOUNTS = [
  {
    role: 'Yönetici',
    icon: 'bi-person-gear',
    email: import.meta.env.VITE_DEV_QUICK_LOGIN_ADMIN_EMAIL || 'admin@otopark.local',
    password: import.meta.env.VITE_DEV_QUICK_LOGIN_ADMIN_PASSWORD || '',
  },
  {
    role: 'Görevli',
    icon: 'bi-person-badge',
    email: import.meta.env.VITE_DEV_QUICK_LOGIN_OPERATOR_EMAIL || 'operator@otopark.local',
    password: import.meta.env.VITE_DEV_QUICK_LOGIN_OPERATOR_PASSWORD || '',
  },
  {
    role: 'Sürücü',
    icon: 'bi-person',
    email: import.meta.env.VITE_DEV_QUICK_LOGIN_DRIVER_EMAIL || 'surucu@otopark.local',
    password: import.meta.env.VITE_DEV_QUICK_LOGIN_DRIVER_PASSWORD || '',
  },
];

/** onPick(email, password) — formu doldurur, göndermez */
export default function DevQuickLogin({ onPick, staffOnly = false }) {
  const accounts = staffOnly ? ACCOUNTS.filter(({ role }) => role !== 'Sürücü') : ACCOUNTS;
  return (
    <div>
      <hr className="my-4" />
      <div className="small text-secondary mb-2">
        <i aria-hidden="true" className="bi bi-tools me-1" />
        Hızlı test girişi <span className="badge text-bg-warning ms-1">yalnızca geliştirme</span>
      </div>
      <div className="d-flex flex-column gap-1">
        {accounts.map((a) => (
          <button
            type="button"
            key={a.email}
            className="demo-account btn btn-light text-start d-flex align-items-center gap-3 border-0"
            onClick={() => onPick(a.email, a.password)}
          >
            <i aria-hidden="true" className={`bi ${a.icon} fs-4 text-primary`} />
            <span className="flex-grow-1">
              <span className="d-block fw-semibold small">{a.role}</span>
              <span className="d-block small text-secondary">
                {a.email} · {a.password ? 'parola .env.development.local dosyasından' : 'parolayı elle girin'}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

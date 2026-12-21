// YALNIZCA GELİŞTİRME: hızlı test girişi kartları.
//
// Bu modül giriş ekranından `import.meta.env.DEV ? lazy(() => import(...)) : null` ile yüklenir; üretim
// derlemesinde (web `npm run build`, masaüstü `build:desktop` ve paketlenmiş sürüm) koşul derleme anında
// false olur ve modül pakete hiç girmez. `npm run check:dist-secrets` bunu derleme çıktısında doğrular.
//
// Parola: frontend/.env.development.local dosyasında (git'e girmez) VITE_DEV_QUICK_LOGIN_* tanımlıysa o kullanılır
// (ör. ortak bulut testinin parolaları; şablon: frontend/dev-quick-login.example). Tanımlı değilse yerel
// veritabanının tohum parolaları kullanılır (backend/.../Data/DbSeeder.cs ve README'deki varsayılanlar).
// Bu değerler yalnızca bu geliştirme modülündedir; Giris.jsx'e yazılmaz, üretim paketine girmez.

// Yerel SQLite / PostgreSQL tohum hesaplarının varsayılan parolaları (DbSeeder.cs ile aynı)
const LOCAL_SEED_PASSWORDS = {
  admin: 'Admin123!',
  operator: 'Operator123!',
  driver: 'Surucu123!',
};

const ACCOUNTS = [
  {
    role: 'Yönetici',
    icon: 'bi-person-gear',
    email: import.meta.env.VITE_DEV_QUICK_LOGIN_ADMIN_EMAIL || 'admin@otopark.local',
    envPassword: import.meta.env.VITE_DEV_QUICK_LOGIN_ADMIN_PASSWORD,
    seedPassword: LOCAL_SEED_PASSWORDS.admin,
  },
  {
    role: 'Görevli',
    icon: 'bi-person-badge',
    email: import.meta.env.VITE_DEV_QUICK_LOGIN_OPERATOR_EMAIL || 'operator@otopark.local',
    envPassword: import.meta.env.VITE_DEV_QUICK_LOGIN_OPERATOR_PASSWORD,
    seedPassword: LOCAL_SEED_PASSWORDS.operator,
  },
  {
    role: 'Sürücü',
    icon: 'bi-person',
    email: import.meta.env.VITE_DEV_QUICK_LOGIN_DRIVER_EMAIL || 'surucu@otopark.local',
    envPassword: import.meta.env.VITE_DEV_QUICK_LOGIN_DRIVER_PASSWORD,
    seedPassword: LOCAL_SEED_PASSWORDS.driver,
  },
].map(({ envPassword, seedPassword, ...a }) => ({
  ...a,
  password: envPassword || seedPassword,
  passwordSource: envPassword ? '.env.development.local' : 'yerel test parolası',
}));

/** onPick(email, password) — formu doldurur, göndermez */
export default function DevQuickLogin({ onPick }) {
  return (
    <div>
      <hr className="my-4" />
      <div className="small text-secondary mb-2">
        <i aria-hidden="true" className="bi bi-tools me-1" />
        Hızlı test girişi <span className="badge text-bg-warning ms-1">yalnızca geliştirme</span>
      </div>
      <div className="d-flex flex-column gap-1">
        {ACCOUNTS.map((a) => (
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
                {a.email} · {a.passwordSource}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

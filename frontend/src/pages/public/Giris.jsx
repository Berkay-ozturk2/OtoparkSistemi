import { Suspense, lazy, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { canAccessPath, homePathForRole } from '../../auth/roles';
import ErrorAlert from '../../components/ErrorAlert';
import BrandLogo from '../../components/BrandLogo';
import SavedQuickLogin from '../../components/auth/SavedQuickLogin';
import { canQuickLogin, isDesktop, notify, quickLoginRemember } from '../../platform/bridge';

// Hızlı test girişi YALNIZCA geliştirme sunucusunda (npm run dev / tauri dev) yüklenir. Üretim derlemesinde
// koşul false olur ve modül (test e-postaları dâhil) pakete girmez; bkz. scripts/check-dist-secrets.mjs
const DevQuickLogin = import.meta.env.DEV ? lazy(() => import('../../dev/DevQuickLogin')) : null;

const STAFF_ROLES = ['Admin', 'Operator'];

export default function Giris() {
  const { login, adoptSession, isAuthenticated, user, clearSessionExpired } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const desktop = isDesktop();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  // Masaüstü: başarılı personel girişinde parolayı işletim sisteminin güvenli deposuna kaydet (opt-in)
  const quickLoginAvailable = canQuickLogin();
  const [rememberQuick, setRememberQuick] = useState(false);

  if (isAuthenticated && !busy) {
    return <Navigate to={homePathForRole(user?.role, desktop)} replace />;
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('E-posta ve parola zorunludur.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      let u;
      if (quickLoginAvailable && rememberQuick) {
        // Giriş isteğini masaüstü kabuğu atar; parola yalnızca başarılı personel girişinde kaydedilir
        const outcome = await quickLoginRemember(email, password);
        if (outcome?.status !== 'signedIn') throw new Error('E-posta veya parola hatalı.');
        u = adoptSession(outcome.session);
        if (!outcome.saved) {
          notify({
            title: 'Hızlı giriş kaydedilmedi',
            body: STAFF_ROLES.includes(u.role)
              ? 'Parola bu bilgisayara kaydedilemedi (sunucu başına en çok 10 kayıt).'
              : 'Hızlı giriş yalnızca görevli ve yönetici hesapları içindir.',
            level: 'warning',
          });
        }
      } else {
        u = await login(email, password);
      }
      finish(u);
    } catch (err) {
      setError(err);
      setBusy(false);
    }
  };

  function finish(u) {
    clearSessionExpired();
    const target = from && from !== '/giris' && canAccessPath(u.role, from) ? from : homePathForRole(u.role, desktop);
    navigate(target, { replace: true });
  }

  /** Kayıtlı hızlı giriş: masaüstü kabuğunun döndürdüğü oturumu açar */
  const onQuickSession = (session) => {
    setBusy(true);
    try {
      finish(adoptSession(session));
    } catch (err) {
      setError(err);
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrapper py-lg-4">
      <div className="card overflow-hidden">
        <div className="row g-0">
          <div className="col-md-5 auth-side p-4 p-lg-5 d-flex flex-column justify-content-between">
            <div>
              <div className="mb-4">
                {desktop ? <div className="h4">Otopark Sistemi</div> : <BrandLogo size="lg" />}
              </div>
              <h1 className="h3 fw-bold">Hoş geldiniz</h1>
              {desktop ? <p className="text-white-50">Görevli veya yönetici hesabınızla giriş yapın.</p> : <p className="text-white-50">
                Sürücü panelinden araçlarınızı ve rezervasyonlarınızı yönetin; görevliler canlı izleme ekranına,
                yöneticiler raporlara buradan ulaşır.
              </p>}
            </div>
            <ul className="list-unstyled small text-white-50 mb-0 mt-4">
              <li className="mb-2">
                <i aria-hidden="true" className="bi bi-camera-video me-2 text-accent" />
                Plaka tanıma ile temassız giriş-çıkış
              </li>
              <li className="mb-2">
                <i aria-hidden="true" className="bi bi-broadcast me-2 text-accent" />
                Anlık doluluk ve kroki
              </li>
              <li>
                <i aria-hidden="true" className="bi bi-shield-lock me-2 text-accent" />
                KVKK uyumlu veri işleme
              </li>
            </ul>
          </div>
          <div className="col-md-7 p-4 p-lg-5 bg-white">
            <h2 className="h4 mb-4">Giriş Yap</h2>
            <ErrorAlert error={error} className="mb-3" />
            <SavedQuickLogin onSession={onQuickSession} disabled={busy} />
            <form onSubmit={submit} noValidate>
              <div className="mb-3">
                <label className="form-label" htmlFor="login-email">
                  E-posta
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i aria-hidden="true" className="bi bi-envelope" />
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    className="form-control"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label" htmlFor="login-pw">
                  Parola
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i aria-hidden="true" className="bi bi-key" />
                  </span>
                  <input
                    id="login-pw"
                    type={showPw ? 'text' : 'password'}
                    className="form-control"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? 'Parolayı gizle' : 'Parolayı göster'}
                  >
                    <i aria-hidden="true" className={`bi ${showPw ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                </div>
              </div>
              {quickLoginAvailable && (
                <div className="form-check mb-3">
                  <input
                    id="login-remember-quick"
                    type="checkbox"
                    className="form-check-input"
                    checked={rememberQuick}
                    onChange={(e) => setRememberQuick(e.target.checked)}
                  />
                  <label className="form-check-label small" htmlFor="login-remember-quick">
                    Bu bilgisayarda hızlı giriş için kaydet
                    <span className="d-block text-secondary">
                      Yalnızca görevli ve yönetici hesapları; parola işletim sisteminin güvenli deposunda saklanır.
                    </span>
                  </label>
                </div>
              )}
              <button type="submit" className="btn btn-primary btn-lg w-100" disabled={busy}>
                {busy ? <span className="spinner-border spinner-border-sm me-2" /> : <i aria-hidden="true" className="bi bi-box-arrow-in-right me-2" />}
                Giriş Yap
              </button>
            </form>
            {!desktop && <p className="text-center mt-3 mb-0">
              Hesabınız yok mu? <Link to="/kayit">Sürücü olarak kayıt olun</Link>
            </p>}
            {isDesktop() && (
              <p className="text-center small mt-2 mb-0">
                <Link to="/sunucu-ayarlari">
                  <i aria-hidden="true" className="bi bi-hdd-network me-1" />
                  Sunucu ayarları
                </Link>
              </p>
            )}

            {DevQuickLogin && (
              <Suspense fallback={null}>
                <DevQuickLogin
                  staffOnly={desktop}
                  onPick={(pickedEmail, pickedPassword) => {
                    setEmail(pickedEmail);
                    setPassword(pickedPassword);
                    setError(null);
                  }}
                />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

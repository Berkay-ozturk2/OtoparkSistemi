import { useCallback, useEffect, useState } from 'react';
import ErrorAlert from '../ErrorAlert';
import ConfirmModal from '../ConfirmModal';
import { canQuickLogin, quickLoginForget, quickLoginList, quickLoginSignIn } from '../../platform/bridge';

/**
 * Masaüstü: bu bilgisayarda kayıtlı hızlı giriş hesapları (etkin sunucu için).
 * Parola işletim sistemi deposundadır; giriş isteğini masaüstü kabuğu atar ve buraya yalnızca
 * sunucunun giriş yanıtı döner. Web'de hiçbir şey çizmez.
 *
 *  onSession(session) : { token, user } — oturumu açar (AuthContext.adoptSession), kullanıcıyı döndürür
 *  disabled           : form meşgulken true
 */
export default function SavedQuickLogin({ onSession, disabled = false, refreshKey = 0 }) {
  const enabled = canQuickLogin();
  const [emails, setEmails] = useState([]);
  const [busy, setBusy] = useState(null); // e-posta
  const [error, setError] = useState(null);
  const [stale, setStale] = useState(null); // 401 dönen kayıt: silinsin mi?

  const load = useCallback(async () => {
    if (!enabled) return;
    try {
      setEmails(await quickLoginList());
    } catch (err) {
      setError(err);
    }
  }, [enabled]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  if (!enabled || emails.length === 0) return null;

  const signIn = async (email) => {
    setBusy(email);
    setError(null);
    try {
      const outcome = await quickLoginSignIn(email);
      if (outcome?.status === 'signedIn') {
        await onSession(outcome.session);
        return;
      }
      setStale(email);
    } catch (err) {
      setError(err);
      load(); // sunucu kaydı sildiyse liste güncellensin
    } finally {
      setBusy(null);
    }
  };

  const forget = async (email) => {
    setError(null);
    try {
      await quickLoginForget(email);
    } catch (err) {
      setError(err);
    }
    setStale(null);
    load();
  };

  return (
    <div className="mb-4">
      <div className="small fw-semibold mb-2">
        <i aria-hidden="true" className="bi bi-lightning-charge me-1 text-accent" />
        Bu bilgisayarda kayıtlı hızlı giriş
      </div>
      <ErrorAlert error={error} className="mb-2" />
      <div className="d-flex flex-column gap-2">
        {emails.map((email) => (
          <div key={email} className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-light text-start flex-grow-1 d-flex align-items-center gap-2"
              onClick={() => signIn(email)}
              disabled={disabled || !!busy}
            >
              {busy === email ? (
                <span className="spinner-border spinner-border-sm" aria-hidden="true" />
              ) : (
                <i aria-hidden="true" className="bi bi-person-badge text-primary" />
              )}
              <span className="text-truncate">{email}</span>
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => forget(email)}
              disabled={!!busy}
              aria-label={`${email} hızlı giriş kaydını sil`}
              title="Kaydı sil"
            >
              <i aria-hidden="true" className="bi bi-trash" />
            </button>
          </div>
        ))}
      </div>

      <ConfirmModal
        show={!!stale}
        title="Kayıtlı parola geçersiz"
        icon="bi-key"
        variant="warning"
        confirmText="Kaydı sil"
        cancelText="Kaydı tut"
        onConfirm={() => forget(stale)}
        onCancel={() => setStale(null)}
        message={
          stale
            ? `${stale} için kayıtlı parola sunucu tarafından kabul edilmedi (parola değişmiş olabilir). Bu bilgisayardaki kaydı silmek ister misiniz? Ardından yeni parolanızla giriş yapıp yeniden kaydedebilirsiniz.`
            : ''
        }
      />
    </div>
  );
}

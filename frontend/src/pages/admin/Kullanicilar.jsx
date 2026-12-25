import { useCallback, useEffect, useMemo, useState } from 'react';
import { createUser, deleteUser, getUsers, updateUser } from '../../api/admin';
import { useAuth } from '../../auth/AuthContext';
import PageHeader from '../../components/PageHeader';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import ConfirmModal from '../../components/ConfirmModal';
import { useToast } from '../../components/Toast';
import { ROLE_LABELS, formatDate, roleLabel } from '../../utils/format';
import { generatePassword, passwordError } from '../../utils/password';

const ROLE_VARIANT = { Admin: 'danger', Operator: 'info', Driver: 'secondary' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function UserForm({ value, onChange, isNew }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  return (
    <div className="row g-3">
      <div className="col-12">
        <label className="form-label" htmlFor="uf-name">
          Ad Soyad
        </label>
        <input id="uf-name" className="form-control" value={value.fullName} onChange={set('fullName')} />
      </div>
      <div className="col-md-6">
        <label className="form-label" htmlFor="uf-email">
          E-posta
        </label>
        <input id="uf-email" type="email" className="form-control" value={value.email} onChange={set('email')} disabled={!isNew} />
        {!isNew && <div className="form-text">E-posta değiştirilemez.</div>}
      </div>
      <div className="col-md-6">
        <label className="form-label" htmlFor="uf-phone">
          Telefon
        </label>
        <input id="uf-phone" type="tel" className="form-control" value={value.phone || ''} onChange={set('phone')} />
      </div>
      {isNew && (
        <div className="col-md-6">
          <label className="form-label" htmlFor="uf-pw">
            Geçici parola
          </label>
          <div className="input-group">
            <input id="uf-pw" type="text" className="form-control font-monospace" value={value.password} onChange={set('password')} autoComplete="new-password" />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => onChange({ ...value, password: generatePassword() })}
              title="Güçlü rastgele parola üret"
            >
              <i aria-hidden="true" className="bi bi-shuffle me-1" />
              Üret
            </button>
          </div>
          <div className="form-text">En az 8 karakter, bir büyük harf ve bir rakam. Kaydedince parola bir kez gösterilir; kullanıcıya güvenli kanaldan iletin.</div>
        </div>
      )}
      <div className="col-md-6">
        <label className="form-label" htmlFor="uf-role">
          Rol
        </label>
        <select id="uf-role" className="form-select" value={value.role} onChange={set('role')}>
          {Object.entries(ROLE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>
      {!isNew && (
        <div className="col-12">
          <div className="form-check form-switch">
            <input id="uf-active" type="checkbox" className="form-check-input" checked={!!value.isActive} onChange={set('isActive')} />
            <label className="form-check-label" htmlFor="uf-active">
              Hesap aktif
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

/** UC-13: Kullanıcı yetkilerini yönet */
export default function Kullanicilar() {
  const toast = useToast();
  const { user: me } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [editing, setEditing] = useState(null);
  const [formError, setFormError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  // Yeni hesabın ilk giriş parolası: yalnızca oluşturma sonrası bir kez gösterilir
  const [credential, setCredential] = useState(null);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    try {
      const u = await getUsers();
      setUsers(Array.isArray(u) ? u : []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const rows = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return users
      .filter((u) => !roleFilter || u.role === roleFilter)
      .filter(
        (u) =>
          !q ||
          (u.fullName || '').toLocaleLowerCase('tr-TR').includes(q) ||
          (u.email || '').toLocaleLowerCase('tr-TR').includes(q) ||
          (u.phone || '').includes(q),
      );
  }, [users, query, roleFilter]);

  const counts = users.reduce((acc, u) => ({ ...acc, [u.role]: (acc[u.role] || 0) + 1 }), {});
  const isMe = (u) => me && (u.id === me.id || u.email === me.email);

  const save = async () => {
    const isNew = !editing.id;
    if (String(editing.fullName).trim().length < 3) return setFormError('Ad soyad girin.');
    if (isNew && !EMAIL_RE.test(String(editing.email).trim())) return setFormError('Geçerli bir e-posta girin.');
    const pwError = isNew ? passwordError(editing.password) : null;
    if (pwError) return setFormError(pwError);
    if (!isNew && isMe(editing) && (editing.role !== 'Admin' || !editing.isActive))
      return setFormError('Kendi yönetici yetkinizi kaldıramaz veya hesabınızı pasif yapamazsınız.');
    setFormError(null);
    setSaving(true);
    try {
      if (isNew) {
        await createUser({
          fullName: editing.fullName.trim(),
          email: editing.email.trim(),
          phone: (editing.phone || '').trim(),
          password: editing.password,
          role: editing.role,
        });
        setCopied(false);
        setCredential({ email: editing.email.trim(), password: editing.password });
        toast.success('Kullanıcı oluşturuldu.');
      } else {
        await updateUser(editing.id, {
          fullName: editing.fullName.trim(),
          phone: (editing.phone || '').trim(),
          role: editing.role,
          isActive: !!editing.isActive,
        });
        toast.success('Kullanıcı güncellendi.');
      }
      setEditing(null);
      load();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
    return undefined;
  };

  const toggleActive = async (u) => {
    if (isMe(u)) {
      toast.warning('Kendi hesabınızı pasif yapamazsınız.');
      return;
    }
    try {
      await updateUser(u.id, { fullName: u.fullName, phone: u.phone, role: u.role, isActive: !u.isActive });
      setUsers((list) => list.map((x) => (x.id === u.id ? { ...x, isActive: !u.isActive } : x)));
      toast.success(`${u.fullName} ${u.isActive ? 'pasif' : 'aktif'} yapıldı.`);
    } catch (err) {
      toast.error(err);
    }
  };

  const doDelete = async () => {
    setDeleting(true);
    try {
      await deleteUser(toDelete.id);
      setUsers((list) => list.filter((x) => x.id !== toDelete.id));
      toast.success('Kullanıcı silindi.');
      setToDelete(null);
    } catch (err) {
      toast.error(err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        icon="bi-people"
        title="Kullanıcılar"
        subtitle="Kullanıcı hesaplarını, rollerini ve erişim durumlarını yönetin."
        actions={
          <button
            type="button"
            className="btn btn-accent"
            onClick={() => {
              setFormError(null);
              setEditing({ fullName: '', email: '', phone: '', password: generatePassword(), role: 'Operator', isActive: true });
            }}
          >
            <i aria-hidden="true" className="bi bi-person-plus me-1" />
            Yeni Kullanıcı
          </button>
        }
      />

      <div className="card mb-3">
        <div className="card-body">
          <div className="row g-2 align-items-center">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <i aria-hidden="true" className="bi bi-search" />
                </span>
                <input className="form-control" type="search" aria-label="Kullanıcılarda ara" placeholder="Ad, e-posta veya telefon ara…" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
            </div>
            <div className="col-md-6">
              <div className="btn-group flex-wrap" role="group" aria-label="Rol filtresi">
                <button type="button" className={`btn btn-sm ${roleFilter === '' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setRoleFilter('')}>
                  Tümü ({users.length})
                </button>
                {Object.entries(ROLE_LABELS).map(([k, v]) => (
                  <button key={k} type="button" className={`btn btn-sm ${roleFilter === k ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setRoleFilter(k)}>
                    {v} ({counts[k] || 0})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ErrorAlert error={error} onRetry={load} className="mb-3" />

      <div className="card">
        <div className="card-body p-0">
          {loading ? (
            <Loading />
          ) : rows.length === 0 ? (
            <EmptyState icon="bi-people" title="Aramaya uyan kullanıcı yok">Farklı bir ad, e-posta ya da rol deneyin.</EmptyState>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Ad Soyad</th>
                    <th>E-posta</th>
                    <th>Telefon</th>
                    <th>Rol</th>
                    <th>Durum</th>
                    <th>Kayıt</th>
                    <th className="text-end">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((u) => (
                    <tr key={u.id} className={u.isActive ? '' : 'text-secondary'}>
                      <td className="fw-semibold">
                        {u.fullName}
                        {isMe(u) && <span className="badge text-bg-light border ms-2">Siz</span>}
                      </td>
                      <td className="small">{u.email}</td>
                      <td className="small">{u.phone || '—'}</td>
                      <td>
                        <span className={`badge text-bg-${ROLE_VARIANT[u.role] || 'secondary'}`}>{roleLabel(u.role)}</span>
                      </td>
                      <td>
                        <div className="form-check form-switch mb-0">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={!!u.isActive}
                            onChange={() => toggleActive(u)}
                            disabled={isMe(u)}
                            aria-label="Aktif"
                          />
                          <span className="small">{u.isActive ? 'Aktif' : 'Pasif'}</span>
                        </div>
                      </td>
                      <td className="small text-nowrap">{formatDate(u.createdAt)}</td>
                      <td className="text-end text-nowrap">
                        <button
                          type="button"
                          className="btn btn-sm btn-light me-1"
                          title="Düzenle" aria-label="Düzenle"
                          onClick={() => {
                            setFormError(null);
                            setEditing({ ...u, phone: u.phone || '' });
                          }}
                        >
                          <i aria-hidden="true" className="bi bi-pencil" />
                        </button>
                        <button type="button" className="btn btn-sm btn-outline-danger" title="Sil" aria-label="Sil" disabled={isMe(u)} onClick={() => setToDelete(u)}>
                          <i aria-hidden="true" className="bi bi-trash" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Modal
        show={!!editing}
        title={editing?.id ? 'Kullanıcıyı düzenle' : 'Yeni kullanıcı'}
        icon="bi-person-gear"
        onClose={saving ? undefined : () => setEditing(null)}
        footer={
          <>
            <button type="button" className="btn btn-light" onClick={() => setEditing(null)} disabled={saving}>
              Vazgeç
            </button>
            <button type="button" className="btn btn-primary" onClick={save} disabled={saving}>
              {saving && <span className="spinner-border spinner-border-sm me-2" />}
              Kaydet
            </button>
          </>
        }
      >
        {editing && (
          <>
            {formError && <div className="alert alert-danger py-2">{formError}</div>}
            <UserForm value={editing} onChange={setEditing} isNew={!editing.id} />
          </>
        )}
      </Modal>

      <ConfirmModal
        show={!!toDelete}
        title="Kullanıcıyı sil"
        icon="bi-person-x"
        variant="danger"
        confirmText="Kullanıcıyı sil"
        cancelText="Kullanıcıyı tut"
        busy={deleting}
        onConfirm={doDelete}
        onCancel={() => setToDelete(null)}
        message={toDelete ? `${toDelete.fullName} (${toDelete.email}) kullanıcısı silinecek. Abonelik ve engelli izni kayıtlarındaki kişisel verileri de silinir, bekleyen başvuruları iptal edilir. Bu işlem geri alınamaz.` : ''}
      />

      <Modal
        show={!!credential}
        title="İlk giriş parolası"
        icon="bi-key"
        tone="warning"
        staticBackdrop
        onClose={() => setCredential(null)}
        footer={
          <button type="button" className="btn btn-primary" onClick={() => setCredential(null)}>
            Kaydettim, kapat
          </button>
        }
      >
        {credential && (
          <>
            <div className="fw-semibold mb-1">{credential.email}</div>
            <p className="small text-secondary mb-3">
              Parola yalnızca bu pencerede gösterilir ve tekrar görüntülenemez. Kullanıcıya güvenli bir kanaldan iletin.
            </p>
            <div className="input-group">
              <input
                type="text"
                readOnly
                className="form-control font-monospace"
                value={credential.password}
                aria-label="Üretilen ilk giriş parolası"
                onFocus={(e) => e.target.select()}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(credential.password);
                    setCopied(true);
                  } catch {
                    toast.warning('Pano kullanılamıyor; parolayı seçip kopyalayın.');
                  }
                }}
              >
                <i aria-hidden="true" className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`} />
                {copied ? 'Kopyalandı' : 'Kopyala'}
              </button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

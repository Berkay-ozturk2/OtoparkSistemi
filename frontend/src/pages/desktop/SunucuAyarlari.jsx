import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import { useToast } from '../../components/Toast';
import { canCheckServerHealth, checkServerHealth, getServerConfig, isDesktop, setServerConfig } from '../../platform/bridge';

// Hazır bağlantılar (scripts/2_baslat, 9_bulut_test_baslat ve 10_neon_baslat ile aynı adresler).
// Neon modunda yerel backend ortak Neon veritabanına bağlanır; uygulama yine localhost:5080'i kullanır.
const SERVER_PRESETS = [
  {
    id: 'local',
    label: 'Yerel (bu bilgisayar)',
    description: 'scripts\\2_baslat.bat ya da 10_neon_baslat.bat ile açılan backend ve görüntü servisi.',
    apiUrl: 'http://localhost:5080',
    visionUrl: 'http://localhost:8000',
  },
  {
    id: 'cloud',
    label: 'Bulut test API (Render + Neon)',
    description: 'Veriler ortak bulut API\'sinden gelir; görüntü servisi bu bilgisayarda çalışır (9_bulut_test_baslat.bat).',
    apiUrl: 'https://sharkpark-api-test.onrender.com',
    visionUrl: 'http://localhost:8000',
  },
];

function HealthBadge({ ok, label }) {
  if (ok === null || ok === undefined) return <span className="badge text-bg-light border">{label}: denenmedi</span>;
  return (
    <span className={`badge ${ok ? 'text-bg-success' : 'text-bg-danger'}`}>
      <i aria-hidden="true" className={`bi ${ok ? 'bi-check-circle' : 'bi-x-circle'} me-1`} />
      {label}: {ok ? 'ulaşılıyor' : 'ulaşılamıyor'}
    </span>
  );
}

/**
 * Masaüstü sunucu ayarları: API ve görüntü servisi adresleri, hazır bağlantılar ve bağlantı testi.
 * Yalnızca masaüstü uygulamasında açılır; web'de ana sayfaya yönlendirir. Ayarlar Rust tarafında
 * (uygulama ayar klasöründe server.json) saklanır; API adresi değişince uygulama yeniden yüklenir.
 */
export default function SunucuAyarlari() {
  const toast = useToast();
  const [form, setForm] = useState(() => {
    const cfg = getServerConfig();
    return { apiUrl: cfg.apiUrl || 'http://localhost:5080', visionUrl: cfg.visionUrl === '/vision' ? 'http://localhost:8000' : cfg.visionUrl };
  });
  const [health, setHealth] = useState({ apiOk: null, visionOk: null });
  const [testing, setTesting] = useState(false);

  if (!isDesktop()) return <Navigate to="/" replace />;

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setHealth({ apiOk: null, visionOk: null });
  };

  const test = async () => {
    if (!canCheckServerHealth()) return;
    setTesting(true);
    try {
      setHealth(await checkServerHealth({ apiUrl: form.apiUrl.trim(), visionUrl: form.visionUrl.trim() }));
    } catch (err) {
      toast.error(err?.message || 'Bağlantı denenemedi.');
    } finally {
      setTesting(false);
    }
  };

  const save = (e) => {
    e.preventDefault();
    if (!form.apiUrl.trim() || !form.visionUrl.trim()) {
      toast.warning('API ve görüntü servisi adreslerini girin.');
      return;
    }
    // API adresi değişirse masaüstü adaptörü oturumu kapatıp uygulamayı yeniden yükler
    setServerConfig({ apiUrl: form.apiUrl.trim(), visionUrl: form.visionUrl.trim() });
    toast.success('Sunucu ayarları kaydedildi.');
  };

  const activePreset = SERVER_PRESETS.find((p) => p.apiUrl === form.apiUrl.trim() && p.visionUrl === form.visionUrl.trim());

  return (
    <div className="mx-auto" style={{ maxWidth: 760 }}>
      <PageHeader icon="bi-hdd-network" title="Sunucu Ayarları" subtitle="Masaüstü uygulamasının bağlandığı API ve görüntü işleme servisi." />

      <div className="card mb-4">
        <div className="card-header">Hazır bağlantılar</div>
        <div className="list-group list-group-flush">
          {SERVER_PRESETS.map((p) => (
            <button
              type="button"
              key={p.id}
              className={`list-group-item list-group-item-action ${activePreset?.id === p.id ? 'active' : ''}`}
              aria-pressed={activePreset?.id === p.id}
              onClick={() => {
                setForm({ apiUrl: p.apiUrl, visionUrl: p.visionUrl });
                setHealth({ apiOk: null, visionOk: null });
              }}
            >
              <div className="fw-semibold">{p.label}</div>
              <div className="small opacity-75">{p.description}</div>
              <div className="small font-monospace opacity-75">{p.apiUrl}</div>
            </button>
          ))}
        </div>
      </div>

      <form className="card" onSubmit={save} noValidate>
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label fw-semibold" htmlFor="sa-api">
              API adresi
            </label>
            <input id="sa-api" className="form-control font-monospace" value={form.apiUrl} onChange={set('apiUrl')} placeholder="http://localhost:5080" />
            <div className="form-text">Yerel ağdaki bir sunucu için IP yazabilirsiniz (ör. 192.168.1.20 → port 5080 eklenir).</div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold" htmlFor="sa-vision">
              Görüntü işleme servisi
            </label>
            <input id="sa-vision" className="form-control font-monospace" value={form.visionUrl} onChange={set('visionUrl')} placeholder="http://localhost:8000" />
          </div>
          <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
            <HealthBadge ok={health.apiOk} label="API" />
            <HealthBadge ok={health.visionOk} label="Görüntü servisi" />
          </div>
          <div className="small text-secondary">
            <i aria-hidden="true" className="bi bi-info-circle me-1" />
            Bulut test API'si (Render ücretsiz plan) uykudaysa ilk denemede ulaşılamıyor görünebilir; birkaç saniye sonra yeniden deneyin.
          </div>
        </div>
        <div className="card-footer d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-outline-secondary" onClick={test} disabled={testing || !canCheckServerHealth()}>
            {testing ? <span className="spinner-border spinner-border-sm me-1" /> : <i aria-hidden="true" className="bi bi-activity me-1" />}
            Bağlantıyı test et
          </button>
          <button type="submit" className="btn btn-primary">
            <i aria-hidden="true" className="bi bi-save me-1" />
            Kaydet
          </button>
        </div>
      </form>
    </div>
  );
}

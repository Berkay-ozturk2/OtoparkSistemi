import { getServerConfig, SERVER_CONFIG_EVENT } from './bridge';

const defaults = {
  apiUrl: 'http://localhost:5080',
  visionUrl: 'http://localhost:8000',
  lotCode: 'GAZI',
};

function reportFailure(operation) {
  // Anahtar veya sunucu adresi günlük kayıtlarına düşmez.
  console.error(`[masaüstü] ${operation}.`);
}

// bridge.initPlatform bu fabrikayı bekler ve sonucu registerDesktopAdapter ile kaydeder.
export default async function createDesktopAdapter() {
  const runtime = window.__TAURI_INTERNALS__;
  if (typeof runtime?.invoke !== 'function') return null;

  // Argümanı olmayan komutlarda ikinci parametre hiç geçilmez (Tauri ile birebir aynı çağrı)
  const invoke = (command, args) => (args === undefined ? runtime.invoke(command) : runtime.invoke(command, args));
  let config = await invoke('get_server_config').catch(() => {
    reportFailure('Sunucu ayarları okunamadı');
    return { ...defaults };
  });
  let token = await invoke('secure_get_token', { apiUrl: config.apiUrl }).catch(() => {
    reportFailure('Oturum deposu okunamadı');
    return null;
  });
  let pending = Promise.resolve();

  function persist(operation, action) {
    pending = pending.then(action).catch(() => reportFailure(operation));
  }

  return {
    getServerConfig() {
      return { ...config };
    },
    setServerConfig(next) {
      persist('Sunucu ayarları kaydedilemedi', async () => {
        const updated = next && {
          ...config,
          ...next,
          apiUrl: next.apiUrl || defaults.apiUrl,
          visionUrl: next.visionUrl && next.visionUrl !== '/vision' ? next.visionUrl : defaults.visionUrl,
        };
        const previousApi = config.apiUrl;
        config = await invoke('set_server_config', { config: updated ?? null });
        if (config.apiUrl !== previousApi) {
          // Eski sunucunun bekleyen istekleri ve React oturumu yeni sunucuya taşınmasın.
          token = null;
          window.location.reload();
          return;
        }
        window.dispatchEvent(new CustomEvent(SERVER_CONFIG_EVENT, { detail: getServerConfig() }));
      });
    },
    checkServerHealth(candidate = config) {
      return invoke('check_server_health', { config: { ...config, ...candidate } });
    },
    notify({ title = '', body = '', level = 'info' } = {}) {
      void invoke('show_notification', { title, body, level })
        .catch(() => reportFailure('Yerel bildirim gösterilemedi'));
    },
    playAlertSound(type) {
      void invoke('play_alert_sound', { eventType: type })
        .catch(() => reportFailure('Yerel uyarı sesi çalınamadı'));
    },
    async saveFile({ fileName, kind, bytes }) {
      // Hedef yolu Rust tarafındaki kaydetme penceresinde kullanıcı seçer; arayüz yol göndermez.
      const result = await invoke('save_export_file', { fileName, kind, bytes: Array.from(bytes) }).catch((error) => {
        throw new Error(typeof error === 'string' ? error : 'Dosya kaydedilemedi.');
      });
      return { status: result?.status === 'saved' ? 'saved' : 'cancelled' };
    },
    printReceipt(receipt) {
      return invoke('print_receipt', { payload: { title: receipt.title, lines: receipt.lines } }).catch((error) => {
        throw new Error(typeof error === 'string' ? error : 'Fiş yazdırılamadı.');
      });
    },
    openGate(gateId, durationMs) {
      return invoke('open_gate', { gateId, durationMs }).catch((error) => {
        throw new Error(typeof error === 'string' ? error : 'Bariyer açılamadı.');
      });
    },
    getGateStatus(gateId) {
      return invoke('get_gate_status', { gateId }).catch((error) => {
        throw new Error(typeof error === 'string' ? error : 'Bariyer durumu okunamadı.');
      });
    },
    // Kayıtlı hızlı giriş: parola Rust tarafında keyring'de tutulur, giriş isteğini Rust atar.
    // Sunucu adresi arayüzden gönderilmez; Rust etkin (doğrulanmış) ayarı kullanır.
    quickLogin: {
      list() {
        return invoke('quick_login_list').catch((error) => {
          throw new Error(typeof error === 'string' ? error : 'Kayıtlı hesaplar okunamadı.');
        });
      },
      signIn(email) {
        return invoke('quick_login_sign_in', { email }).catch((error) => {
          throw new Error(typeof error === 'string' ? error : 'Hızlı giriş yapılamadı.');
        });
      },
      remember(email, password) {
        return invoke('quick_login_remember', { email, password }).catch((error) => {
          throw new Error(typeof error === 'string' ? error : 'Giriş yapılamadı.');
        });
      },
      forget(email) {
        return invoke('quick_login_forget', { email }).catch((error) => {
          throw new Error(typeof error === 'string' ? error : 'Kayıt silinemedi.');
        });
      },
    },
    secureStorage: {
      getToken() {
        return token;
      },
      setToken(value) {
        token = value;
        const apiUrl = config.apiUrl;
        persist('Oturum anahtarı kaydedilemedi', () => invoke('secure_set_token', { apiUrl, token: value }));
      },
      clearToken() {
        token = null;
        const apiUrl = config.apiUrl;
        persist('Oturum anahtarı silinemedi', () => invoke('secure_clear_token', { apiUrl }));
      },
    },
  };
}

# Tauri masaüstü kabuğu

Tauri v2, React uygulamasını (`frontend/`) masaüstü penceresinde açar; projedeki tek masaüstü uygulaması budur. Pencere giriş sayfasından başlar. Görevli ve yönetici ekranlarında web rotaları ve API rol kontrolleri kullanılır. `VITE_APP_TARGET=desktop` Vite komutuna aktarılır. Kullanıcı rehberi: [docs/desktop.md](../docs/desktop.md).

## Önkoşullar

- Her iki platformda Node.js 22 veya üzeri, npm ve Rust stable gerekir. Rust’ı [rustup](https://rustup.rs/) üzerinden kurabilirsiniz.
- Windows’ta Microsoft C++ Build Tools içindeki **Desktop development with C++** bileşenleri ve Microsoft Edge WebView2 Runtime gerekir.
- Linux’ta WebView2 yerine WebKitGTK 4.1 ve dağıtımın geliştirme paketleri gerekir. Debian veya Ubuntu için:

  ```bash
  sudo apt install build-essential curl wget file libwebkit2gtk-4.1-dev libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev libasound2-dev libdbus-1-dev
  ```

  Diğer dağıtımlar ve paketleme ayrıntıları [Tauri önkoşulları](https://v2.tauri.app/start/prerequisites/) sayfasındadır.

## Geliştirme ve paketleme

Depo kökünden bağımlılıkları yükleyin.

```sh
npm --prefix frontend ci
npm --prefix desktop ci
```

API’yi `http://localhost:5080` adresinde başlatın. Kamera işlevleri için görüntü servisini de `http://localhost:8000` adresinde başlatın. Ardından `desktop/` içinde çalıştırın.

```sh
npm run tauri dev
npm run tauri build
```

`dev` sırasında Vite, `http://localhost:5173` adresini kullanır. `build`, React’i `frontend/dist` dizinine derler ve çıktıyı pakete ekler. Debug paketi için `npm run tauri build -- --debug`, Rust kontrolü için `cargo check --locked --manifest-path src-tauri/Cargo.toml` komutunu kullanabilirsiniz.

## Sunucu adresleri

API ve görüntü servisi adresleri `server.json` dosyasında (Windows: `%APPDATA%\com.sharkpark.operator\server.json`; `apiUrl`, `visionUrl`, `lotCode`, `hardware`) tutulur ve Rust tarafında doğrulanır. Uygulamada giriş ekranındaki **Sunucu ayarları** (`/sunucu-ayarlari`) bu dosyayı düzenler. Betiklerden ayarlamak için:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\masaustu_sunucu.ps1 -Api http://localhost:5080 -Vision http://localhost:8000
```

`scripts\8_masaustu_baslat.bat` yerel adresleri, `scripts\9_bulut_test_baslat.bat` ortak bulut API'sini yazar; diğer alanlar korunur. Aynı dosya `tauri dev` ve paketli uygulama tarafından paylaşılır.

API, `tauri://localhost`, `http://tauri.localhost` ve `https://tauri.localhost` origin’lerini HTTP ve SignalR WebSocket bağlantılarında kabul eder; görüntü servisinin varsayılan `CORS_ORIGINS` listesi de bu origin’leri içerir. `tauri dev` sırasında origin `http://localhost:5173`'tür; bulut API'ye geliştirme modunda bağlanırken bulut backend'in `Cors:Origins` listesinde bu adres bulunmalıdır.

## Oturum ve kayıtlı hızlı giriş

Oturum belirteci `keyring` ile işletim sisteminin güvenli deposunda, sunucu adresinin SHA-256 özetine bağlı olarak saklanır (`secure_get_token`, `secure_set_token`, `secure_clear_token`).

| Tauri komutu | Parametreler | Sonuç |
| --- | --- | --- |
| `quick_login_list` | — | Etkin sunucu için kayıtlı e-postalar. |
| `quick_login_remember` | `email`, `password` | Rust girişi dener; hesap görevli/yöneticiyse parolayı `keyring`'e kaydeder (sunucu başına en çok 10). `{ status: "signedIn", session, saved }` veya `{ status: "invalidCredentials" }`. |
| `quick_login_sign_in` | `email` | Kayıtlı parolayla etkin sunucuya giriş yapar; aynı sonuç biçimi. Parola arayüze dönmez. |
| `quick_login_forget` | `email` | Kaydı siler. |

İstekler yalnızca `server.json` içindeki doğrulanmış API adresine (`POST /api/auth/login`) gider. Geliştirme hızlı girişi Rust'a bağlı değildir; yalnızca `npm run dev`/`tauri dev` altında `frontend/.env.development.local` değerleriyle formu doldurur (şablon `frontend/dev-quick-login.example`).

## Dosya kaydetme

`save_export_file` (`fileName`, `kind`: `csv`/`pdf`, `bytes`) içeriği doğrular, dosya adını temizler, yerel **Kaydet** penceresini açar ve dosyayı kullanıcının seçtiği yere yazar. Sonuç `{ status: "saved" }` veya iptalde `{ status: "cancelled" }`'dir.

## Donanım köprüsü

`get_server_config` ve `set_server_config` yapılandırmasının `hardware` alanında `mode` değeri `mock`, `tcp` veya `serial` olabilir. Varsayılan `mock` modudur. `tcp` için `relayAddress` alanına `192.168.1.20:502` biçiminde cihazın IP adresini ve portunu yazın.

| Tauri komutu | Parametreler | Sonuç |
| --- | --- | --- |
| `open_gate` | `gateId`, `durationMs` | Mock bariyeri belirtilen süre boyunca açar. |
| `get_gate_status` | `gateId` | Mock modunda `mockOpen` veya `mockClosed`, TCP iskeletinde `unknown` döndürür. |
| `print_receipt` | `payload: { title, lines }` | Mock modunda `{ status: "mock" }`, TCP ve seri modlarda ASCII ESC/POS baytlarıyla `{ status: "prepared", bytes }` döndürür. |

Fiziksel röle için cihaz protokolü, yazıcı için bağlantı sürücüsü ve karakter tablosu eklendiğinde ilgili trait üzerinden donanım bağlanabilir.

## Kurulum paketlerinin dağıtımı

GitHub'a `v1.2.3` biçiminde bir etiket gönderildiğinde Release iş akışı Windows NSIS (`.exe`), Windows MSI (`.msi`) ve Linux AppImage paketlerini aynı sürüm taslağına yükler. Paket sürümü etiketten alınır.

Güncelleme eklentisini etkinleştirmek için derlemede `SHARKPARK_UPDATER_PUBKEY` verin. Otomatik güncelleme kurulumu ayrıca imzalı güncelleme dosyaları, yapılandırılan Releases adresinde bir `latest.json` manifesti ve uygulama tarafında güncelleme akışı gerektirir.

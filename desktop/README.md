# Tauri masaüstü kabuğu

Tauri v2, React uygulamasını masaüstü penceresinde açar. Pencere mevcut giriş sayfasından başlar. Operatör ve yönetici ekranlarında mevcut web rotaları ve API rol kontrolleri kullanılır. `VITE_APP_TARGET=desktop` Vite komutuna aktarılır. Masaüstüne özel rota filtresi bu kurulumun kapsamı dışındadır.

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

Geliştirmede mevcut Vite proxy’si kullanılabilir. Paketli uygulama API ve görüntü servisine doğrudan bağlanır. Farklı adresler kullanacaksanız `VITE_API_URL` ve `VITE_VISION_URL` ortam değişkenlerini paketlemeden önce ayarlayın. Paket varsayılan olarak yukarıdaki yerel adresleri kullanır.

API, `tauri://localhost`, `http://tauri.localhost` ve `https://tauri.localhost` origin’lerini HTTP ve SignalR WebSocket bağlantılarında kabul eder. Diğer web origin’lerini backend’in `Cors:Origins` listesine ekleyebilirsiniz. Paketli uygulamadaki kamera API çağrıları için görüntü servisinin mevcut `CORS_ORIGINS` ayarına kullanılan Tauri origin’ini ekleyin. Birden fazla origin’i virgülle ayırın.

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

# OtoparkSistemi çalışma kuralları

## Masaüstü uygulaması (Tauri)

- Tek masaüstü mimarisi Tauri v2'dir: Rust kabuğu `desktop/src-tauri/`, arayüz `frontend/` altındaki React uygulamasıdır. Ayrı bir masaüstü arayüzü yazılmaz; yeni ekranlar React'e eklenir ve web ile masaüstünde birlikte çalışır.
- Arayüzde **Otopark Sistemi** adı ve Türkçe kullanılır. Masaüstünde yalnızca `Operator` (Görevli) ve `Admin` (Yönetici) oturum açar; yetki denetimi sunucudadır.
- Masaüstüne özgü yetenekler yalnızca `frontend/src/platform/bridge.js` (tipleri `bridge.ts`, ikisi eş tutulur) üzerinden çağrılır. Normal web tarayıcı modu (`!isTauri`) bozulmaz: her yetenek `canX()` ile denetlenir ve web'de gizlenir veya web karşılığına düşer.
- Yeni Tauri komutu `main.rs` içindeki `generate_handler!`, `build.rs` içindeki `AppManifest::commands` ve `capabilities/default.json` izinlerine birlikte eklenir. Rust tarafı yalnızca doğrulanmış `server.json` adreslerine istek atar.
- Backend API sözleşmesi (`docs/API_SOZLESMESI.md`) masaüstü için değiştirilmez. Oturum `/api/auth/login` ve JWT ile açılır; belirteç işletim sisteminin güvenli deposunda (`keyring`) tutulur, `localStorage` veya dosyaya yazılmaz. Kayıtlı hızlı giriş parolası da yalnızca `keyring` içinde, `sunucu|e-posta` anahtarıyla saklanır.
- Test hesapları ve parolaları üretim koduna girmez. Geliştirme hızlı girişi yalnızca `import.meta.env.DEV` altında tembel yüklenir ve değerlerini git dışındaki `frontend/.env.development.local` dosyasından okur. Her `npm run build` ve `npm run build:desktop` sonrasında `npm run check:dist-secrets` çalıştırılır.
- Kamera önizlemesi `/agents/{id}/stream` üzerinden okunur, kareler dosyaya yazılmaz. Bariyer ve yazıcı donanım köprüsü varsayılan olarak mock'tur; mock eylemleri gerçek işlem gibi gösterme.
- Kod içeren her adımda Windows'ta `cargo check/test/clippy --locked` (`desktop/src-tauri`), `npm test`, `npm run typecheck`, `npm run lint` ve iki derleme hedefi (`frontend/`) çalıştırılır. Ayrıntılar: `docs/desktop.md`, `desktop/README.md`.

## UI modernizasyonu — frontend kuralları

Bu kurallar `frontend/` altındaki her görsel değişiklik için geçerlidir. Stil katmanları şu sırayla yüklenir (`src/main.jsx`): Bootstrap → `theme/tokens.css` → `styles.css` → `theme/admin.css`. Üçü de global CSS'tir; şu an CSS Modules kullanılmıyor.

### 1. Veri, canlı akış ve 3D mantığına dokunma
- `src/api/*.js` içindeki çağrıların imzası, yolu, parametreleri ve dönüş biçimi değişmez. Yeni bir görünüm, mevcut fonksiyonu olduğu gibi çağırır.
- `src/realtime/useParkingHub.js` ve `useParkingLive.js` hook'larının olay adları, abonelik/temizlik mantığı ve döndürdüğü değerler korunur. Görsel bileşen bu hook'ları yalnızca **tüketir**; yeniden bağlanma, grup katılımı veya olay işleme mantığı UI işinde değiştirilmez.
- `src/components/ParkingMap3D.jsx` ve `src/components/intro3d/introScene.js` içindeki sahne kurulumu, kamera, render döngüsü, `carFleet.js` model/boya seçimi ve kaynak temizliği (dispose) değişmez. Bunların etrafındaki kapsayıcı, kart, başlık ve kontroller yenilenebilir; sahnenin kendisi değil.
- Bu dosyalarda gerçekten değişiklik gerekiyorsa UI işinden ayrı yapılır ve açıkça belirtilir.

### 2. Animasyonlar: tek kaynak `src/utils/motion.js`
- Yeni JS animasyonları (GSAP) `motion.js`'ten gelir: süre için `DUR` / `dur()`, eğri için `EASE`, kütüphane için oradan dışa aktarılan `gsap`. Bileşende ham süre/eğri sayısı yazılmaz; yeni bir hareket kalıbı gerekiyorsa önce `motion.js`'e adlandırılmış bir preset olarak eklenir, sonra kullanılır.
- CSS geçişleri `tokens.css`'teki `--ap-dur-1/2/3` ve `--ap-ease` / `--ap-ease-out` değişkenlerini kullanır. JS ve CSS süreleri birbiriyle uyumlu kalır (`DUR.micro` = `--ap-dur-1`, `DUR.ui` = `--ap-dur-2`, `DUR.color` = `--ap-dur-3`).
- Yalnızca `transform` ve `opacity` canlandırılır. `top/left/width/height`, `margin`, `background`, `box-shadow`, `stroke-width` gibi yerleşim veya boyama tetikleyen özellikler yeni animasyonlarda kullanılmaz. Mevcut istisnalar (`i3d-scan` → `top`, `ap-new-row` → `background`, `ap-shimmer` → `background-position`, `pm-flash` → `stroke-width`) örnek alınmaz; dokunulursa `transform`/`opacity` karşılığına çevrilir.
- `prefers-reduced-motion` zorunludur: GSAP'te süreyi `dur()` ile ver (azaltılmış harekette 0 olur) veya `prefersReducedMotion()` ile animasyonu atla. Her yeni `@keyframes` / `transition` için aynı dosyada `@media (prefers-reduced-motion: reduce)` bloğu yazılır.
- `will-change` yalnızca animasyon süresince ve dar kapsamda kullanılır; GSAP animasyonları bileşen kaldırılınca temizlenir (`useGSAP` kapsamı veya `ctx.revert()`).

### 3. Açık ve koyu tema eksiksiz desteklenir
- Renk, gölge ve yüzeyler yalnızca `theme/tokens.css`'teki anlamsal token'lardan gelir (`--ap-bg`, `--ap-surface*`, `--ap-text*`, `--ap-border*`, `--ap-brand*`, `--ap-accent*`, durum, `--ap-slot-*`, `--ap-map-*`). Bileşen stillerine ham `#hex`/`rgb()` yazılmaz.
- Yeni bir token eklenirse **hem** `:root, [data-bs-theme='light']` **hem** `[data-bs-theme='dark']` bloğuna eklenir. Bootstrap ile ilgiliyse köprü bölümünde `--bs-*` eşlemesi de yapılır.
- Bileşende `[data-bs-theme='dark'] .x { … }` gibi ayrı tema kuralları yazılmaz; fark token'da çözülür. (`styles.css` içindeki `.i3d-*` ve `.ring-tone-*` ham renkleri bu kurala uymayan eski kodlardır; dokunulduğunda token'a taşınır.)
- Her iki modda koyu kalan "komuta" yüzeyleri (navbar, vitrin, giriş paneli) `--ap-chrome-*` ve `--ap-accent-on-dark` kullanır.
- Durum renkleri tek işaret değildir: park yeri durumlarında simge/desen (P, ♿, R, ★, X) korunur. Metin kontrastı token yorumlarındaki AA değerlerini düşürmemelidir.
- JS ile boyanan yerler (Chart.js, Leaflet, Three.js malzemeleri) rengi `theme.js` içindeki `cssToken()` ile okur ve `THEME_EVENT` olayında yeniden boyanır. Tema durumu için `useTheme()` kullanılır.
- Her değişiklik iki modda da kontrol edilir.

### 4. Küçük bileşenler ve modüler CSS
- Büyük sayfalara (`pages/**`) yeni görsel blok eklerken blok ayrı, tek işlevli ve prop'larla yeniden kullanılabilir bir bileşene çıkarılır. Paylaşılanlar `src/components/`, alana özgüler `src/components/<alan>/` altına konur (örnek: `components/admin/`). Önce mevcut bileşenlere bakılır (`StatCard`, `PageHeader`, `EmptyState`, `Loading`, `ErrorAlert`, `Modal`, `MeterBar`, `PlateBadge`…).
- Veri çekme ve canlı akış sayfada veya hook'ta kalır; görsel bileşen veriyi prop olarak alır.
- `styles.css` (~1400 satır) ve `admin.css` büyütülmez. Yeni stiller bileşenin yanına `Bilesen.module.css` (CSS Modules, Vite'ta hazır) olarak yazılır ve bileşenden içe aktarılır. Modül dosyaları da yalnızca `tokens.css` değişkenlerini kullanır.
- Global seçici, `!important` ve Bootstrap sınıflarını doğrudan ezen kural eklenmez. Bootstrap yardımcı sınıfları (yerleşim, boşluk) kullanılabilir.
- Mevcut bir global sınıfı modüle taşırken eski kural, kullanıldığı her yer güncellendikten sonra `styles.css`'ten silinir.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

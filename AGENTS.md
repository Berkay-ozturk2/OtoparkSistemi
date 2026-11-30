# OtoparkSistemi çalışma kuralları

## Windows masaüstü uygulaması

- Proje ve namespace adlarında `OtoparkSistemi`, arayüzde **Otopark Sistemi** kullanılır. Arayüz dili Türkçedir.
- Masaüstü çalışması `masaüstü-uygulama` dalında ve `desktop/` altında yürütülür. Kök çalışma talimatları ve D15'teki masaüstü CI tanımı, yol haritasında öngörülen depo düzeyi eklerdir.
- WPF uygulaması `net10.0-windows`, ViewModel ve istemci sözleşmelerini içeren Core projesi `net10.0` hedefler. MVVM için CommunityToolkit.Mvvm, bağımlılık yönetimi için Microsoft.Extensions.Hosting ve testler için xUnit kullanılır.
- Tek uygulamada yalnızca `Operator` (Görevli) ve `Admin` (Yönetici) oturum açabilir. Yönetici görevli ekranlarına da erişebilir. Yönetim işlemlerinde sunucunun rol kontrolleri geçerlidir.
- Varsayılan koyu temada `#080402` arka plan, `#B6DFF5` vurgu ve `#E0091F` uyarı rengidir. Renk ve stilleri WPF ResourceDictionary dosyalarında tut. Durumları metin veya simgeyle de göster ve klavye odağını görünür kıl.
- D1–D13'te `UseMock=true` ile çalış. Örnek ve gerçek istemciler `IApiClient` ile `IRealtimeService` sözleşmelerini paylaşır. Örnek veriler yalnızca bellek içinde tutulur.
- Gerçek bağlantı D14'te `docs/API_SOZLESMESI.md` ve backend Swagger üzerinden doğrulanır. Masaüstü kendi veritabanını açmadan aynı API'yi kullanır. Varsayılan yerel adresler API için `http://localhost:5080`, görüntü servisi için `http://localhost:8000` ve canlı olaylar için `/hubs/parking` yoludur.
- Gerçek giriş mevcut `/api/auth/login` ve JWT sözleşmesine uyar. API'de istemci kanalı veya token yenileme uç noktası yoksa masaüstü bunlara bağımlı olmaz. Oturum süresi dolunca yeniden giriş ister. Kalıcı oturum tercihi kullanıldığında tokenı Windows DPAPI ile koru. Sözleşme farklarını D14'te `docs/desktop-api-notes.md` içinde kaydet.
- Kamera önizlemesi `/agents/{id}/stream` üzerinden bellekte işlenir. Yazılım bariyeri mevcut geçiş olaylarını kullanır. Kamera karelerini dosyaya yazma ve mock eylemlerini gerçek işlemler gibi gösterme.
- D0 plan ve onay, D1–D13 masaüstü geliştirme, D14 gerçek API entegrasyonu, D15 test ve paketlemedir. Kod içeren her adımda Windows üzerinde `dotnet build` çalıştır ve o adımın akışını doğrula. Test projesi oluştuğunda ilgili testleri çalıştır ve sonucu yaz.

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

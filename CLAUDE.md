## UI modernizasyonu — frontend kuralları

Bu kurallar `frontend/` altındaki her görsel değişiklik için geçerlidir. Stil katmanları şu sırayla yüklenir (`src/main.jsx`): Bootstrap → `theme/tokens.css` → `styles.css` → `theme/admin.css` → `theme/tailwind.css`. İlk dördü katmansız global CSS'tir; bileşen stilleri `*.module.css` (CSS Modules) dosyalarındadır. `tailwind.css` Tailwind v4'ü preflight olmadan, `tw:` önekiyle ve `@layer` içinde yükler (bkz. §4).

### 1. Veri, canlı akış ve 3D mantığına dokunma
- `src/api/*` (`.js` / `.ts`) içindeki çağrıların imzası, yolu, parametreleri ve dönüş biçimi değişmez. Yeni bir görünüm, mevcut fonksiyonu olduğu gibi çağırır.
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

#### Tailwind CSS v4 (`src/theme/tailwind.css`)
- Sınıflar yalnızca `tw:` önekiyle yazılır (`tw:flex tw:gap-3 tw:bg-surface`). Öneksiz Tailwind sınıfı üretilmez; böylece Bootstrap'in `table`, `border`, `rounded`, `collapse`, `container` gibi sınıflarıyla ad çakışması olmaz.
- Preflight yüklenmez (temel sıfırlamayı Bootstrap reboot yapar); geri eklenmez.
- Tema değerleri yalnızca `--ap-*` token'larından gelir: renkler (`tw:bg-surface`, `tw:text-text-secondary`, `tw:border-border`, `tw:bg-slot-free` …), boşluk (`--spacing` = `--ap-space-1`), yazı ölçeği, köşe, gölge, geçiş süresi/eğrisi. Tailwind'in varsayılan paleti kapalıdır (`tw:bg-red-500` çalışmaz) ve keyfi renk (`tw:bg-[#123456]`) yazılmaz. Yeni bir renk gerekiyorsa önce `tokens.css`'e (iki moda da) token, sonra `tailwind.css`'teki `@theme inline` bloğuna eşlemesi eklenir.
- Kırılım noktaları Bootstrap ile aynıdır (`tw:md:` ≡ `col-md-*`). `tw:dark:` uygulamanın `data-bs-theme` anahtarını izler; renk farkı yine token'da çözülür, `tw:dark:` yalnız yerleşim farkı için kullanılır.
- Tailwind kuralları `@layer` içinde olduğundan katmansız CSS'e (Bootstrap, `styles.css`, `*.module.css`) her zaman yenilir. Aynı öğede aynı özellik için Bootstrap sınıfı ile `tw:` sınıfı karıştırılmaz; bir blokta ya Bootstrap yardımcıları ya Tailwind kullanılır. Bootstrap bileşen sınıflarını (`.btn`, `.card`, `.form-control` …) `tw:` ile ezmeye çalışılmaz.
- Animasyon kuralları (§2) Tailwind için de geçerlidir: yalnızca `tw:transition-transform` / `tw:transition-opacity` ve `tw:motion-reduce:` varyantı.

### 5. Özellik bazlı modüller (`src/features/`)
- 500 satırı aşan sayfalar `src/features/<alan>/<özellik>/` altına bölünür. Şablon ve adımlar `frontend/src/features/README.md`'dedir; uygulanmış örnekler `features/reservation/` (`useReservationFlow`) ve `features/operator/camera-test/` (`useCameraTest`). Sıradakiler: `components/ParkingMap.jsx`, `pages/operator/AjanOfisi.jsx`.
- Yapı: `index.js` (dış yüz) · `<Özellik>Page.jsx` (yalnız yerleşim) · `hooks/use<Özellik>.js` (durum, yan etki, API) · `components/` (veriyi prop olarak alan tek işlevli parçalar) · `constants.js` · `utils.js` (React'siz saf yardımcılar).
- Rota yolu değişmez: eski `pages/...jsx` dosyası `export { default } from '../../features/<özellik>';` yönlendirmesine dönüşür, `App.jsx`'teki `lazy()` import'u ve chunk aynı kalır.
- Bölme sırasında JSX işaretlemesi ve sınıf adları birebir korunur (görsel değişiklik ayrı iş). Doğrulama: bölmeden önce ve sonra sayfanın `main` HTML'i karşılaştırılır, ardından iki temada bakılır.

### 6. Testler
- Birim/bileşen testleri: `src/__tests__/*.test.{ts,tsx}` — Vitest + jsdom + Testing Library (`npm test`). Saf yardımcılar (`utils/*`, `features/**/utils.js`) ve prop'la çalışan görsel bileşenler için test yazılır; `platform/bridge.ts` gibi modül düzeyinde durum tutan dosyalar `vi.resetModules()` ile her testte temiz yüklenir.
- Uçtan uca smoke testleri: `frontend/e2e/` — Playwright (`npm run test:e2e`, backend açık olmalı; sistem Chrome'u için `E2E_CHANNEL=chrome`). Smoke testler veri değiştirmez (rezervasyon oluşturmaz, ödeme yapmaz, ajan başlatmaz); hesaplar tohum demo hesaplarıdır, `E2E_<ROL>_EMAIL/PASSWORD` ile değiştirilebilir.
- Frontend değişikliği bitmeden `npx vitest run`, `npm run typecheck` ve `npm run build` hatasız geçmelidir.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

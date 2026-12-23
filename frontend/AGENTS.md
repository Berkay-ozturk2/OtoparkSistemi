# Frontend kuralları

Yollar `frontend/` klasörüne göredir. Stil katmanları şu sırayla yüklenir (`src/main.jsx`): Bootstrap → `theme/tokens.css` → `styles.css` → `theme/admin.css` → `theme/tailwind.css`. İlk dördü katmansız global CSS'tir; bileşen stilleri `*.module.css` (CSS Modules) dosyalarındadır. `tailwind.css` Tailwind v4'ü preflight olmadan, `tw:` önekiyle ve `@layer` içinde yükler (bkz. §4).

### 1. UI işinde veri, canlı akış ve 3D mantığı değişmez
Bu sınır görsel işler içindir. Bu dosyalarda gerçekten değişiklik gerekiyorsa UI işinden ayrı yapılır ve açıkça belirtilir.
- `src/api/*`: çağrıların imzası, yolu, parametreleri ve dönüş biçimi. Yeni bir görünüm, mevcut fonksiyonu olduğu gibi çağırır.
- `src/realtime/useParkingHub.js` ve `useParkingLive.js`: olay adları, yeniden bağlanma, grup katılımı, abonelik/temizlik mantığı ve dönüş değerleri. Görsel bileşen bu hook'ları yalnızca **tüketir**.
- `src/components/ParkingMap3D.jsx` ve `src/components/intro3d/introScene.js`: sahne kurulumu, kamera, render döngüsü, `carFleet.js` model/boya seçimi ve kaynak temizliği (dispose). Etraflarındaki kapsayıcı, kart, başlık ve kontroller yenilenebilir.

### 2. Animasyonlar: tek kaynak `src/utils/motion.js`
- İki katman vardır. Sayfa, liste, modal, çekmece gibi arayüz geçişleri Motion (`motion/react`) ile ve `motion.js`'teki hazır preset'lerle (`pageTransition`, `modalSpring`, `fadeUpItem` …) yapılır. Sayaç, çizgi ve 3D/tanıtım akışları GSAP kullanır: süre `DUR` / `dur()`, eğri `EASE`, kütüphane oradan dışa aktarılan `gsap`.
- Bileşende ham süre/eğri sayısı yazılmaz; yeni bir hareket kalıbı gerekiyorsa önce `motion.js`'e adlandırılmış bir preset olarak eklenir.
- CSS geçişleri `tokens.css`'teki `--ap-dur-*` ve `--ap-ease*` değişkenlerini kullanır. JS ve CSS süreleri eş kalır: `--ap-dur-1..5` = `DUR.micro`, `ui`, `color`, `page`, `slow`.
- Yalnızca `transform` ve `opacity` canlandırılır; yerleşim veya boyama tetikleyen özellikler yeni animasyonlarda kullanılmaz. Mevcut istisnalar (`i3d-scan` → `top`, `ap-new-row` → `background`, `ap-shimmer` → `background-position`, `pm-flash` → `stroke-width`) örnek alınmaz; dokunulursa `transform`/`opacity` karşılığına çevrilir.
- `prefers-reduced-motion` zorunludur: Motion'da `App.jsx`'teki `MotionConfig` bunu karşılar; GSAP'te süre `dur()` ile verilir veya animasyon `prefersReducedMotion()` ile atlanır; her yeni `@keyframes` / `transition` için aynı dosyada `@media (prefers-reduced-motion: reduce)` bloğu yazılır.
- `will-change` yalnızca animasyon süresince ve dar kapsamda kullanılır; GSAP animasyonları bileşen kaldırılınca temizlenir (`useGSAP` kapsamı veya `ctx.revert()`).

### 3. Açık ve koyu tema eksiksiz desteklenir
- Renk, gölge ve yüzeyler yalnızca `theme/tokens.css`'teki anlamsal token'lardan gelir (`--ap-bg`, `--ap-surface*`, `--ap-text*`, `--ap-border*`, `--ap-brand*`, `--ap-accent*`, durum, `--ap-slot-*`, `--ap-map-*`). Bileşen stillerine ham `#hex`/`rgb()` yazılmaz.
- Yeni bir token **hem** `:root, [data-bs-theme='light']` **hem** `[data-bs-theme='dark']` bloğuna eklenir. Bootstrap ile ilgiliyse köprü bölümünde `--bs-*` eşlemesi de yapılır.
- Bileşende `[data-bs-theme='dark'] .x { … }` gibi ayrı tema kuralları yazılmaz; fark token'da çözülür. (`styles.css` içindeki `.i3d-*` ve `.ring-tone-*` ham renkleri eski kodlardır; dokunulduğunda token'a taşınır.)
- Her iki modda koyu kalan "komuta" yüzeyleri (navbar, vitrin, giriş paneli) `--ap-chrome-*` ve `--ap-accent-on-dark` kullanır.
- Durum renkleri tek işaret değildir: park yeri durumlarında simge/desen (P, ♿, R, ★, X) korunur. Metin kontrastı token yorumlarındaki AA değerlerini düşürmemelidir.
- JS ile boyanan yerler (Chart.js, Leaflet, Three.js malzemeleri) rengi `theme/theme.js` içindeki `cssToken()` ile okur ve `THEME_EVENT` olayında yeniden boyanır. Tema durumu için `useTheme()` kullanılır.
- Her görsel değişiklik iki modda da kontrol edilir.

### 4. Küçük bileşenler ve modüler CSS
- Büyük sayfalara (`pages/**`) eklenen yeni görsel blok, prop'larla yeniden kullanılabilir ayrı bir bileşene çıkarılır. Paylaşılanlar `src/components/`, alana özgüler `src/components/<alan>/` altındadır; yenisini yazmadan önce oradaki mevcut bileşenlere bakılır.
- Veri çekme ve canlı akış sayfada veya hook'ta kalır; görsel bileşen veriyi prop olarak alır.
- `styles.css` ve `admin.css` büyütülmez. Yeni stiller bileşenin yanına `Bilesen.module.css` olarak yazılır ve yalnızca `tokens.css` değişkenlerini kullanır.
- Global seçici, `!important` ve Bootstrap sınıflarını doğrudan ezen kural eklenmez. Bootstrap yardımcı sınıfları (yerleşim, boşluk) kullanılabilir.
- Mevcut bir global sınıfı modüle taşırken eski kural, kullanıldığı her yer güncellendikten sonra `styles.css`'ten silinir.

#### Tailwind CSS v4 (`src/theme/tailwind.css`)
- Sınıflar yalnızca `tw:` önekiyle yazılır (`tw:flex tw:gap-3 tw:bg-surface`); öneksiz sınıf üretilmez. Böylece Bootstrap'in `table`, `border`, `collapse` gibi sınıflarıyla ad çakışması olmaz.
- Preflight yüklenmez (temel sıfırlamayı Bootstrap reboot yapar); geri eklenmez.
- Tema değerleri yalnızca `--ap-*` token'larından gelir: renkler (`tw:bg-surface`, `tw:text-text-secondary`, `tw:border-border`, `tw:bg-slot-free` …), boşluk (`--spacing` = `--ap-space-1`), yazı ölçeği, köşe, gölge, geçiş süresi/eğrisi. Varsayılan palet kapalıdır (`tw:bg-red-500` çalışmaz) ve keyfi renk (`tw:bg-[#123456]`) yazılmaz. Yeni renk için önce `tokens.css`'e (iki moda da) token, sonra `tailwind.css`'teki `@theme inline` bloğuna eşlemesi eklenir.
- Kırılım noktaları Bootstrap ile aynıdır (`tw:md:` ≡ `col-md-*`). `tw:dark:` uygulamanın `data-bs-theme` anahtarını izler ve yalnız yerleşim farkı için kullanılır; renk farkı token'da çözülür.
- Tailwind kuralları `@layer` içinde olduğundan katmansız CSS'e (Bootstrap, `styles.css`, `*.module.css`) her zaman yenilir. Bu yüzden bir blokta ya Bootstrap yardımcıları ya Tailwind kullanılır; Bootstrap bileşen sınıfları (`.btn`, `.card`, `.form-control` …) `tw:` ile ezilmez.
- §2 Tailwind için de geçerlidir: yalnızca `tw:transition-transform` / `tw:transition-opacity` ve `tw:motion-reduce:` varyantı.

### 5. Özellik bazlı modüller (`src/features/`)
500 satırı aşan sayfalar `src/features/<alan>/<özellik>/` altına bölünür; rota yolu ve JSX işaretlemesi değişmez. Şablon, kurallar ve adımlar: `src/features/README.md`. Doğrulama: sayfanın `main` HTML'i bölmeden önce ve sonra karşılaştırılır, ardından iki temada bakılır.

### 6. Platform köprüsü
- Masaüstüne özgü yetenekler yalnızca `src/platform/bridge.js` (tipleri `bridge.ts`, ikisi eş tutulur) üzerinden çağrılır.
- Normal web tarayıcı modu (`!isTauri`) bozulmaz: her yetenek `canX()` ile denetlenir ve web'de gizlenir veya web karşılığına düşer.
- Geliştirme hızlı girişi yalnızca `import.meta.env.DEV` altında tembel yüklenir ve değerlerini git dışındaki `.env.development.local` dosyasından okur.

### 7. Testler
- Birim/bileşen testleri `src/__tests__/` altındadır (Vitest + jsdom + Testing Library). Saf yardımcılar (`utils/*`, `features/**/utils.js`) ve prop'la çalışan görsel bileşenler için test yazılır; `platform/bridge.ts` gibi modül düzeyinde durum tutan dosyalar `vi.resetModules()` ile her testte temiz yüklenir.
- Uçtan uca smoke testleri `e2e/` altındadır (Playwright, `npm run test:e2e`; backend açık olmalı, sistem Chrome'u için `E2E_CHANNEL=chrome`). Smoke testler veri değiştirmez (rezervasyon oluşturmaz, ödeme yapmaz, ajan başlatmaz); hesaplar tohum demo hesaplarıdır, `E2E_<ROL>_EMAIL/PASSWORD` ile değiştirilebilir.
- İş bitmeden çalıştırılacak denetimler kök `AGENTS.md`'deki Doğrulama tablosundadır.

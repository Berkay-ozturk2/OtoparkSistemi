# Yerel ve bulut çalıştırma

SharkPark aynı kodla iki şekilde çalışır. **Tek fark veritabanıdır.** Programlar, ekranlar ve özellikler aynıdır.

| | Yerel (`scripts\2_baslat.bat`) | Bulut (`scripts\9_bulut_test_baslat.bat`) |
|---|---|---|
| Backend (API) | Bilgisayarda, http://localhost:5080 | Render: https://sharkpark-api-test.onrender.com |
| Veritabanı | `otopark.db` (SQLite, yalnızca bu bilgisayar) | Neon PostgreSQL (ekipteki herkes aynı veriyi görür) |
| Tahmin servisi | Bilgisayarda, http://localhost:8100 | Render'da ayrı servis (aşağıda) |
| Görüntü işleme | Bilgisayarda, http://localhost:8000 | **Yine bilgisayarda** (kamera bu makinede); okumaları bulut API'ye gönderir |
| Web arayüzü | http://localhost:5173 | http://localhost:5174 (istekler bulut API'ye yönlenir) |
| Masaüstü (Tauri) | `8_masaustu_baslat.bat` (yerel API) | Rust kuruluysa bulut betiği masaüstünü de bulut API'siyle açar |

Görüntü işleme servisi her iki modda da yerelde çalışır, çünkü kamera görüntüsü bu makinededir (kenar birimi).
Bulut modunda yalnızca okumaları nereye gönderdiği değişir.

**Yalnızca web’i bulut verisiyle denemek** için `scripts\13_web_bulut_baslat.bat` dosyasını çalıştırın.
Başlatıcı `http://localhost:5174` adresini tarayıcıda açar ve API ile SignalR isteklerini Render’a yönlendirir.

**Yalnızca masaüstünü bulut verisiyle denemek** için `scripts\12_masaustu_bulut_baslat.bat` dosyasını çalıştırın.
Başlatıcı Render API'sini kontrol eder, ardından Tauri'yi açar. Tarayıcıyı, yerel API'yi veya görüntü servisini başlatmaz.
Kamera kullanmak için görüntü servisini ayrıca çalıştırın. Ortak testte Görevli veya Yönetici hesabıyla oturum açın.

Masaüstü uygulaması sunucu adresini `%APPDATA%\com.sharkpark.operator\server.json` dosyasından okur. `8_masaustu_baslat.bat`
bu dosyaya yerel adresleri, `9_bulut_test_baslat.bat` bulut API adresini yazar (`scripts\masaustu_sunucu.ps1`); aynı ayar
uygulamadaki *Sunucu ayarları* ekranından da değiştirilebilir. Masaüstü geliştirme modunda (`tauri dev`) arayüz
`http://localhost:5173` kökeninden bulut API'ye doğrudan bağlanır; bu nedenle Render'daki API'nin `Cors__Origins`
ayarında `http://localhost:5173` bulunmalıdır. Kurulu (paketli) uygulamanın Tauri kökenlerine backend zaten izin verir.
Web arayüzü bulut modunda 5174 portunda açılır, böylece aynı anda çalışan masaüstü geliştirme sunucusuyla (5173) çakışmaz.

`9_bulut_test_baslat.bat` açılışta iki şey yapar:

1. Render'daki API uyuyorsa uyandırır. Ücretsiz planda ilk istek yaklaşık 1 dakika sürebilir.
2. Yereldeki kodda tanımlı tüm uç noktaların bulutta da bulunup bulunmadığını denetler (`scripts\bulut_kontrol.ps1`).
   Bulut eskiyse eksik uç noktaları listeler. Bu durumda aşağıdaki "Bulutu güncelleme" adımları yapılmalıdır.

## Bulutu güncelleme (Render hesabının sahibi yapar)

Render servisi ekipte Çağatay'ın hesabındadır. Bulutun yerelle aynı kalması için:

### 1. API servisi (`sharkpark-api-test`) her zaman `main`'den yayımlansın

Render panelinde *Settings → Build & Deploy* bölümünde:

- **Branch:** `main`. `canlı-veritabanı-test` dalı birleştirildi ve silindi. Servis hâlâ o dala bağlıysa yeni yayın yapılamaz.
- **Root Directory:** `backend` · **Runtime:** Docker (`backend/Dockerfile`)
- **Auto-Deploy:** *On Commit*. Böylece `main`'e giren her değişiklik bulutta da yayımlanır.

Ardından *Manual Deploy → Deploy latest commit* ile `main`'in son halini yayımlayın.

Yeni sürüm Neon'daki veriyi **silmez**. Yeni sütunlar (`ParkingSessions.DailyEntryRank`) ve tablolar (`DpReleases`,
`OccupancyObservations`, `GuidanceEvents`) açılışta `SchemaGuard` tarafından veri korunarak eklenir. Şema sürümü
değişmediği için sıfırlama yapılmaz.

### 2. Ortam değişkenleri

Mevcut değişkenler aynen kalır (`Database__Provider=PostgreSQL`, `ConnectionStrings__PostgreSQL`, `Jwt__Key`,
`Vision__ApiKey`, `SharedTest__*`). Yeni özellikler için şunlar eklenir:

| Değişken | Değer | Neden |
|---|---|---|
| `Privacy__PlateHmacKey` | `base64:` + en az 32 baytlık rastgele anahtar | Anahtar yoksa sunucu her açılışta geçici anahtar üretir ve plaka takma adları eşleşmez (MAHREMIYET.md §3.3) |
| `Forecast__BaseUrl` | `https://sharkpark-forecast.onrender.com` (3. adımdaki servisin adresi) | Doluluk tahmini. Yoksa tahminler `method: "anlik"` olarak döner |
| `Email__ApiKey` | Brevo API anahtarı | E-posta bildirimi. Yoksa e-posta gönderilmez, sistem çalışmaya devam eder |
| `Email__FromAddress` | Brevo'da doğrulanmış gönderen adresi | E-posta bildirimi için zorunludur |

Anahtar üretmek için (PowerShell):

```powershell
"base64:" + [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

### 3. Tahmin servisi (`sharkpark-forecast`)

Yereldeki 8100 portundaki servisin buluttaki karşılığıdır. Render'da *New → Web Service* ile oluşturulur:

- Repo: `Berkay-ozturk2/OtoparkSistemi` · **Branch:** `main` · **Root Directory:** `forecast-service`
- **Runtime:** Docker (`forecast-service/Dockerfile`, port 8100) · **Auto-Deploy:** *On Commit*
- Instance: Free yeterlidir. Servis durumsuzdur ve veritabanı gerektirmez.

Ücretsiz planda servis uyuyabilir. Uyuyorken backend 3 saniyede yanıt alamazsa anlık değere düşer ve 30 saniye sonra
tekrar dener. Sistem çalışmaya devam eder.

### 4. Doğrulama

`scripts\9_bulut_test_baslat.bat` çalıştırın. Şu satırı görmelisiniz:

```
Bulut API yereldeki kodla ayni ozelliklere sahip (... uc nokta).
```

## Güvenlik notu

Depo herkese açıktır. `backend/src/OtoparkSistemi.Api/appsettings.Neon.json` `.gitignore`'da olduğu halde 3 Aralık'ta
commit edilmiştir. Neon parolası, `Jwt__Key`, `Vision__ApiKey` ve ortak test parolaları yenilenmeli, dosya depodan
çıkarılmalıdır (`git rm --cached`). Yeni değerler yalnızca Render ortam değişkenlerine ve her ekip üyesinin kendi yerel
`appsettings.Neon.json` dosyasına yazılmalıdır.

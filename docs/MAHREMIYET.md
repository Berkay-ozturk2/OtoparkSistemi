# Konu 3 — Diferansiyel Mahremiyet ve Anonimleştirme

Bu belge, *SharkPark Geliştirme Taslağı*'ndaki **Konu 3: Diferansiyel mahremiyet ve anonimleştirme** işinin
projedeki karşılığını anlatır. Kod: `backend/src/OtoparkSistemi.Api/Services/Privacy/`, deney:
`analytics/dp_deney.py`. Sorumlu (İP1, İP7): Ramazan Ay. Belge tarihi: 3 Aralık 2026.

İş iki ayrı adımdan oluşur. **Plaka özetlemek diferansiyel mahremiyet değildir:**

| Adım | Ne korur | Nerede |
|---|---|---|
| 1. Açığı kapat | Veritabanında saklanan **tek tek kayıtlar** (plaka geri bulunamaz) | `PlateAnonymizer`, `DataRetentionWorker`, `PrivacyMaintenance`, `AuditService` |
| 2. Diferansiyel mahremiyet | Dışarı **yayımlanan istatistikler** (bir aracın varlığı/yokluğu sonuçtan anlaşılamaz) | `DpContribution`, `DiscreteLaplaceSampler`, `DpReleaseService`, `GET /api/open/entries/hourly` |

---

## 1. TÜBİTAK 2026–2028 öncelikli konusu ile eşleme

| Alan | Değer |
|---|---|
| Konu başlığı | Diferansiyel Mahremiyet ile Verilerin Anonimleştirilmesi |
| Ana hedef | Dijital Liderlik |
| Teknoloji alanı | Yapay Zeka ve Veri Bilimi |
| Alt teknoloji grubu | Güvenilir ve Sorumlu Yapay Zeka |
| THS aralığı (belgede) | 1–8 |
| Bu çalışmanın hedeflediği THS | 4 (bileşenlerin laboratuvar ortamında, sahte/sentetik veriyle doğrulanması) |

Belge bu konudan iki çıktı bekliyor. Projedeki karşılıkları:

| TÜBİTAK'ın beklediği çıktı (özet) | Projedeki karşılığı | Kanıt |
|---|---|---|
| Gerekli doğruluğu koruyan anonimleştirme | Hata her ε için ölçüldü, kuramsal değerle karşılaştırıldı; seçilen ayarda (ε = 1, k = 2) hata saatte yaklaşık 1,9 araç, 4 haftalık toplamda yaklaşık %5,6 | §6 tablo ve grafik, `DiscreteLaplaceSamplerTests` |
| Daha az özellik kullanmak | Yayında yalnız otopark, gün ve saat bulunur. Plaka, oturum, süre, ücret ve konum yayımlanmaz. Kayıt düzeyinde plaka yerine 96 bitlik anahtarlı takma ad saklanır. | §4.2, `OpenHourlyEntriesDto` |
| Verimli çalışmak | Deneyde hücre başına gürültü üretimi 0,05 µs'nin altında sürdü (numpy). Yayın günde bir kez üretilir ve saklanır; okumada hesap yapılmaz. | §6 (hız), `DpReleaseService` |
| Kurumlar arası iş birliği | Kişisel veri içermeyen açık veri uç noktası. Belediye veya İSPARK gibi kurumlar bu veriyi plaka görmeden kullanabilir. | §4, `GET /api/open/entries/hourly` |

> TÜBİTAK sayfası ve PDF (v01.07.2026) 3 Aralık 2026'da okundu. Başvuru yapılacaksa başlık, alan ve THS
> bilgileri PDF'in güncel sürümünden yeniden kontrol edilmelidir. Bu belge ekip içi bir taslaktır, başvuru değildir.

---

## 2. Tehdit modeli

| Saldırgan | Elinde ne var | Hedefi | Önlem |
|---|---|---|---|
| Veritabanı kopyasını ele geçiren (yedek, sızıntı, paylaşılan test DB) | Tüm tablolar | Eski kayıtlardaki plakaları bulmak | HMAC anahtarı veritabanında ve depoda **yok**. Silinen kayıtlarda yalnız rastgele belirteç kalır (§3). |
| Denetim kaydını okuyan yetkili/yetkisiz kişi | `AuditLogs` (90 gün) | Plaka hareketlerini izlemek | Plakalar maskelenir (`34 *** 23`). Eski kayıtlar da geçişte maskelenir. |
| Açık veri kullanıcısı | Yayımlanan saatlik sayılar + istediği kadar yan bilgi | Belirli bir aracın o gün geldiğini anlamak | Diferansiyel mahremiyet (ε = 1, araç-gün) (§4) |
| Log okuyucu | Görüntü servisi logları | Plaka | Loglarda plaka maskeli (`tr_plate.mask`) |

Kapsam dışı: canlı sistemde yetkili görevlinin gördüğü açık plakalar (hizmet için gerekli), sürücüye gösterilen
anlık boş yer sayısı ve HMAC anahtarının kendisini ele geçiren saldırgan (anahtar yönetimi: §3.3).

---

## 3. Adım 1 — Mevcut açığın kapatılması

### 3.1 Açık

`PlateHelper.Anonymize` anahtarsız SHA-256 kullanıyordu (`HASH:` + ilk 16 hane). Türk plaka uzayı küçük
olduğu için özet, aday plakalar denenerek geri bulunabiliyordu. Denemede `34ABC123` tek çekirdekte 6,5
saniyede bulundu. Test `Eski_anahtarsiz_ozet_kaba_kuvvetle_geri_bulunur` aynı saldırıyı küçük bir aday kümesiyle
yeniden üretir. Ayrıca bazı denetim kayıtları (cep atama, araç, abonelik, engelli izni, manuel giriş, onay
kuyruğu, rezervasyon) plakayı açık yazıyordu. Bu kayıtlar 90 gün, yani oturum plakalarından daha uzun saklanıyordu.

### 3.2 Düzeltme

| Ne | Önce | Sonra |
|---|---|---|
| Saklama süresi sonunda plaka | `HASH:` + SHA-256 (anahtarsız) | `Privacy:Mode=Hmac` → `HMAC:` + HMAC-SHA256(gizli anahtar) ilk 24 hane (96 bit) · `Privacy:Mode=Delete` → `ANON:` + 96 bit rastgele belirteç |
| KVKK silme talebi (Resolved) | SHA-256 özeti | Plaka **tamamen silinir**: her kayda farklı rastgele belirteç verilir (eşleştirilemez). Oturum, geçiş olayı (görüntüsüyle), onay kaydı, rezervasyon, abonelik ve engelli izni kapsanır. Abonelik ve izinde ad, telefon, belge numarası, not ve hesap bağlantısı da silinir. Süren bir işlem (içerideki araç, açık rezervasyon, ödenmiş abonelik, geçerli izin) varsa talep sonuçlanmaz. Başvurudaki plaka maskelenir. |
| Plakasız silme talebi | "Sonuçlandı" görünür, hiçbir kayıt silinmezdi | Başvurunun e-postasıyla açılmış sürücü hesabı ve ona bağlı kayıtlar silinir. Kapsam belirlenemezse talep sonuçlandırılamaz; yönetici plaka yazar ya da talebi reddeder. |
| Önceden sonuçlanmış silme talepleri | Abonelik ve izin kaydı kalıyordu | Açılışta ve saatte bir tamamlanır: maskeli plakası **ve** adı ya da e-postası tutan, talepten önce açılmış kayıtlar silinir. Hiç uygulanmamış plakasız talep, hesap duruyorsa yeniden açılır (hesap kendiliğinden silinmez). |
| Eski `HASH:` değerleri | — | Açılışta ve `POST /api/admin/privacy/legacy-migration` ile rastgele `ANON:` belirtecine çevrilir. Aynı eski değer aynı belirteci alır, eşleme tablosu saklanmaz. |
| Denetim kaydı | Açık plaka | `PlateHelper.Mask` → `34 *** 23`. `AuditService` ayrıca her metindeki TR plakasını maskeler. Eski kayıtlar geçişte maskelenir. |
| Görüntü servisi logu | Açık plaka | `tr_plate.mask` → `34 *** 23` |
| Testler / README | SHA-256 ifadesi | Güncellendi (`PlateAndCardTests`, `PrivacyTests`, README'ler) |

Takma ad, eşleştirme gerektiğinde kullanılır: aynı plaka aynı takma adı alır. Örneğin istatistikte katkı
sınırı uygulanırken açık plaka ile aynı plakanın takma adı aynı araç sayılır (`PlateAnonymizer.LinkKey`).
Eşleştirme gerekmiyorsa `Privacy:Mode=Delete` seçilir; bu kipte plaka tamamen silinir.

Değişmeyenler: Engelli izinleri (`DisabledPermit`) izin süresi boyunca saklanır, yoksa izinli araç tanınamaz. Silme
talebinde ve hesap silinince kişisel verileri silinir; geçerli iznin önce iptal edilmesi gerekir.
Açık oturumlar, aktif rezervasyonlar, kayıtlı araçlar ve abonelikler de hizmetin sürmesi için açık plaka tutar.
Kullanıcı silinince aboneliklerindeki plaka, ad ve telefon da silinir (`SubscriptionErasure`).

### 3.3 Anahtar yönetimi

Anahtar **depoda ve veritabanında tutulmaz**. Uzunluğu en az 32 bayt olmalıdır.

```powershell
# Geliştirme (Windows): user-secrets (csproj'da UserSecretsId tanımlı)
cd backend\src\OtoparkSistemi.Api
$k = [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
dotnet user-secrets set "Privacy:PlateHmacKey" "base64:$k"

# Sunucu / Docker: ortam değişkeni (kök dizinde .env → PLATE_HMAC_KEY=base64:...; .env git'e girmez)
$env:Privacy__PlateHmacKey = "base64:$k"
```

- Anahtar tanımlı değilse uygulama her açılışta **rastgele geçici anahtar** üretir ve uyarı yazar.
  Anonimleştirme yine güvenlidir, ancak takma adlar yeniden başlatmalar arasında eşleşmez.
- **Döndürme:** Anahtar değişince eski takma adlar yenileriyle eşleşmez. Bu bir veri kaybı değildir, mahremiyet
  açısından daha güvenli bir durumdur. Eski anahtar saklanmamalıdır.
- **İmha:** Anahtarın silinmesi, tüm HMAC takma adlarını kalıcı olarak bağlantısız hâle getirir (kripto-silme).

### 3.4 KVKK notu

HMAC ile üretilen takma ad, anahtar var olduğu sürece **takma adlı veri** sayılabilir. KVKK ve GDPR'de takma
adlı veri kişisel veri olmaya devam edebilir. Bu nedenle silme talebinde HMAC değil rastgele belirteç
kullanılır. HMAC'li verinin KVKK açısından durumu (anonim mi, takma adlı mı) ayrıca değerlendirilmelidir.
**Bu belge hukuki görüş değildir.**

---

## 4. Adım 2 — İstatistiklere diferansiyel mahremiyet

### 4.1 Tanım

Bir mekanizma M, herhangi iki komşu veri kümesi D ve D′ ile her çıktı kümesi S için
`P[M(D) ∈ S] ≤ e^ε · P[M(D′) ∈ S]` sağlıyorsa ε-diferansiyel mahremiyetlidir. Burada komşuluk, D ile D′'nin
**tek bir araç-gün** kadar farklı olmasıdır.

### 4.2 Yayın tasarımı

| Öğe | Seçim | Kod |
|---|---|---|
| Korunan birim | Bir aracın bir gündeki (Türkiye saati) tüm girişleri, yani araç-gün | `DpReleaseService.ProtectedUnitName` |
| Yayımlanan veri | Otopark başına saatlik giriş sayısı (24 hücre/gün) | `DpRelease.NoisyHourlyJson` |
| Katkı sınırı | Bir plaka günde en çok **k = 2** giriş sayılır (tüm otoparklar toplamı). Sıra giriş anında, plaka henüz açıkken yazılır (`ParkingSession.DailyEntryRank`). Böylece sınır anonimleştirmeden **önce** uygulanır ve plaka sonradan silinse de korunur. | `DpContribution` |
| Duyarlılık | Bir araç-gün tüm günlük yayını L1 normunda en çok k değiştirir | — |
| Gürültü | Her hücreye bağımsız **ayrık Laplace**, ölçek **b = k/ε** (k = 2, ε = 1 için b = 2, beklenen mutlak hata ≈ 1,92 araç) | `DiscreteLaplaceSampler` |
| Yapı | Tüm otoparklar × 24 saat, boş hücreler dâhil yayımlanır. Satır sayısı veriye bağlı değildir. | `PublishDayAsync` |
| Tek üretim | Her gün **bir kez** üretilir ve saklanır. (Otopark, gün) benzersiz indeksi vardır. Gün zaten yayımlandıysa yeniden gürültü üretilmez. | `DpReleases` tablosu |
| Zamanlama | Gün bittikten 15 dk sonra saatlik görevde yayımlanır. Anonimleştirmeden önce çalışır. | `DataRetentionWorker` |
| Son işlem | Yansız `noisyCounts` (negatif olabilir) ve gösterim için 0'ın altı kırpılmış `counts` birlikte verilir. Son işlem mahremiyeti bozmaz. | `GetPublishedAsync` |

**Bütçe muhasebesi.** Bir günün yayını (tüm otoparklar, 24 saat) için toplam harcanan bütçe ε'dur. Farklı
günler ayrık araç-günlere dayandığı için korunan birim (araç-gün) açısından her gün ayrı ε harcar (paralel
kompozisyon). Aynı aracın **birçok gününe birlikte** bakıldığında koruma birikir: n gün için n·ε. Bu, seçilen
korunan birimin bilinçli bir sonucudur ve raporda sınırlılık olarak belirtilmelidir.

**Neden elle yazılmış kayan noktalı Laplace değil?** Taslak, gürültünün OpenDP gibi bir kütüphaneyle
üretilmesini istiyor. Backend C# ile yazıldı ve OpenDP'nin C# bağlantısı yok. Bu yüzden backend, OpenDP'nin
tamsayı sayımlar için kullandığı yöntemi birebir uygular: Canonne–Kamath–Steinke (2020) kesin ayrık Laplace
örneklemesi. Bu yöntem yalnız tamsayı ve kesir aritmetiği ile `RandomNumberGenerator` kullanır. Böylece
kayan noktalı Laplace örneklemesinin bilinen açığından (Mironov 2012, düşük bitlerden sızıntı) kaçınılır. ε,
ondalık değerinden kesin kesire çevrilir (`0.5 → 1/2`). Deney betiği gürültüyü doğrudan OpenDP ile üretir
(`dp.m.then_laplace`, tamsayı alan) ve harcanan ε'u `meas.map(d_in=k)` ile denetler.

**Kapsam dışı:** Sürücüye gösterilen **anlık boş yer sayısı** bu korumanın kapsamında değildir. Hizmet için
gerçek değer gösterilir. Yönetici raporları (`/api/admin/reports/*`) da yetkili iç kullanım içindir ve
gürültüsüzdür.

### 4.3 Uç noktalar

| Yöntem | Yol | Rol | Açıklama |
|---|---|---|---|
| GET | `/api/open/entries/hourly?lot=&from=&to=` | herkese açık | Yayımlanmış gürültülü saatlik girişler (yyyy-MM-dd, en çok 366 gün; varsayılan son 30 gün) |
| GET | `/api/admin/privacy/status` | Admin | Kip, anahtar durumu, kalan eski `HASH:` sayısı, HMAC/ANON kayıt sayıları, ε, k, ölçek, yayımlanan gün sayısı |
| POST | `/api/admin/privacy/legacy-migration` | Admin | Eski özetleri rastgele belirteçle değiştirir, denetim kayıtlarını maskeler |
| POST | `/api/admin/privacy/dp-releases/publish` | Admin | Bekleyen günleri hemen yayımlar (yayımlanmış günler değişmez) |

Ayrıntılı alanlar: `docs/API_SOZLESMESI.md` §15.

### 4.4 Masaüstü uygulaması

Yönetim arayüzündeki **Veri Mahremiyeti** sayfası (`frontend/src/pages/admin/VeriMahremiyeti.jsx`, rota `/yonetim/veri-mahremiyeti`)
web tarayıcısında ve Tauri masaüstü uygulamasında aynıdır. Yukarıdaki üç yönetici uç noktasını ve açık veri uç noktasını kullanır:

- Kip, HMAC anahtarı (tanımlı/geçici), eski `HASH:` sayısı, `HMAC:` ve `ANON:` kayıt sayıları gösterilir. Eski özet varsa
  veya anahtar geçiciyse sayfanın üstünde uyarı çıkar.
- **Eski özetleri temizle** onay alındıktan sonra `legacy-migration` çağırır.
- **Bekleyen günleri yayımla** `dp-releases/publish` çağırır; yayımlanmış günler değişmez.
- **Açık veri önizlemesi** seçilen otopark ve tarih aralığındaki yayını gösterir: saatlik ortalama (yansız `noisyCounts`),
  gün listesi, seçilen günün grafiği (`counts`) ve CSV dışa aktarımı. CSV'de plaka veya kişi alanı yoktur.
- Uygulama, `:` içeren plaka değerlerini plaka rozetlerinde "Anonim" olarak gösterir (§15.1, `frontend/src/utils/plate.ts`).
  Masaüstünde CSV dosyası yerel **Kaydet** penceresiyle kaydedilir.
- Testler: `frontend/src/__tests__/privacyData.test.js`, `frontend/src/__tests__/anonymizedPlate.test.jsx`.

---

## 5. Parametre seçimi

### 5.1 ε = 1 (gün başına)

- **Mahremiyet:** Bir aracın o gün otoparka gelip gelmediği, yayından en çok e¹ ≈ 2,72 kat olasılık oranıyla
  ayırt edilebilir. ε ≤ 1 literatürde güçlü koruma olarak kabul edilir.
- **Fayda:** Saat başına beklenen hata ≈ 1,9 araçtır. Sabah ve akşam piklerindeki (saatte 10–30 giriş) eğilim
  okunabilir. Haftalık toplamda hata yaklaşık %10, 4 haftalık toplamda yaklaşık %6'dır.
- **Tahmin etkisi:** Gürültülü geçmişle "geçen haftanın aynı saati" tahmini yaklaşık %53 kötüleşir (ε = 2'de
  %19). Bu etki yalnız **açık veriyi kullanan dış taraflar** içindir. Konu 1'deki tahmin servisi, sistem içinde
  gürültüsüz veriyle eğitilir. Diferansiyel mahremiyet yalnız dışarı yayımlanan veriye uygulanır.
- Dış kullanımda daha yüksek doğruluk gerekirse **ε = 2** önerilir: hata yarıya iner, koruma e² ≈ 7,4 olur.
  Karar gerçek veriyle yeniden ölçülerek verilmelidir. Ayar: `DifferentialPrivacy:Epsilon`. Önceki günlerin
  yayınları değişmez.

### 5.2 k = 2

| k | Atılan giriş | Hücre MAE | Günlük göreli hata | Haftalık | 4 haftalık |
|---|---|---|---|---|---|
| 1 | %12,7 | 1,03 | %16,3 | %12,2 | %11,2 |
| **2** | **%5,7** | **1,97** | %24,5 | **%9,6** | **%5,6** |
| 3 | %2,4 | 2,96 | %35,4 | %12,0 | %6,3 |
| 5 | %0,4 | 4,97 | %58,8 | %20,3 | %9,0 |

*(ε = 1, sentetik veri, 30 tekrar.)* k küçüldükçe gürültü azalır, ancak birden çok kez gelen araçların girişleri
**sistematik olarak** atılır. Bu yanlılık kullanıcı tarafından bilinemez ve toplulaştırınca baskın hâle gelir.
Gürültü ise yansızdır ve ölçeği yayımlanır. k = 1 yalnız saatlik ve günlük düzeyde daha iyidir. Açık verinin
tipik kullanımı olan haftalık ve aylık planlamada en düşük hatayı **k = 2** verir. Gerçek veride günde
ikiden fazla giriş oranı farklıysa k yeniden seçilmelidir. Ayar: `DifferentialPrivacy:ContributionBound`.

---

## 6. Deney sonuçları (ε – hata)

Komut: `python analytics/dp_deney.py --sentetik --tekrar 30`. Veri: 55 gün, 4 otopark, 12 726 giriş, sahte
plakalar. Gerçek plaka kullanılmadı.

| ε | ölçek b | MAE (ölçülen) | MAE (kuramsal) | toplam MAE | günlük toplam göreli hata | tahmin MAE artışı |
|---|---|---|---|---|---|---|
| 0.1 | 20.00 | 20.01 | 19.99 | 20.01 | %238.2 | %723.5 |
| 0.5 | 4.00 | 3.96 | 3.96 | 3.99 | %47.9 | %126.0 |
| **1** | **2.00** | **1.92** | **1.92** | **1.97** | **%24.5** | **%52.6** |
| 2 | 1.00 | 0.85 | 0.85 | 0.93 | %13.0 | %18.6 |
| 5 | 0.40 | 0.17 | 0.17 | 0.29 | %6.5 | %3.0 |

![ε – hata ve tahmin etkisi](img/dp_epsilon_hata.png)

- Ölçülen MAE, kuramsal değerle (2·e^(−1/b) / (1 − e^(−2/b))) örtüşür. Bu, örnekleyicinin doğru çalıştığını
  gösterir. C# testi `Ornekler_beklenen_dagilima_uyar` aynı karşılaştırmayı 40 000 örnekle yapar.
- "Toplam MAE", katkı sınırının yanlılığını da içerir (gürültülü değer ile sınırsız gerçek sayım arasındaki fark).
- Hız: hücre başına örnekleme süresi 0,02–0,05 µs (numpy yedeği). C# kesin örnekleyicinin süresi henüz
  ölçülmedi; bir günlük yayın yalnız 96 örnek (4 otopark × 24 saat) gerektirir.
- **Uyarı:** Tablodaki sayılar, OpenDP kurulu olmayan bir ortamda betiğin yedek örnekleyicisiyle üretildi. Yedek
  örnekleyici aynı ayrık Laplace dağılımını verir. Rapora girecek sonuçlar ekip makinesinde OpenDP ile
  yeniden üretilmelidir:
  `pip install -r analytics/requirements.txt && python analytics/dp_deney.py --db backend/src/OtoparkSistemi.Api/otopark.db --opendp-zorunlu`.

---

## 7. Başarı ölçütleri

| Ölçüt (taslaktan) | Nasıl doğrulanır | Durum |
|---|---|---|
| Veritabanı kopyasından anahtarsız plaka geri bulunamaz | `Anahtarsiz_kaba_kuvvet_HMAC_takma_adini_bulamaz`, `Silme_her_seferinde_farkli_rastgele_belirtec_uretir`, `Eski_ozetler_rastgele_belirtecle_degisir...`; `/api/admin/privacy/status` → `legacyHashRecords = 0` | Testler eklendi |
| Yeni denetim kayıtlarında açık plaka yok | `Denetim_kaydina_acik_plaka_yazilmaz`, `Metindeki_plakalar_maskelenir` | Testler eklendi |
| Her ε değeri için hata raporlanmış | §6 tablo ve grafik, `analytics/cikti/dp_epsilon_hata.csv` | Sentetik veriyle yapıldı, OpenDP ile tekrarlanacak |
| Seçilen ε gerekçeli | §5 | Yazıldı |

Çalıştırma: `cd backend && dotnet test` · `cd vision-service && python -m pytest tests/test_tr_plate.py`.

---

## 8. Sınırlılıklar

- Bütçe araç-gün başınadır. Aynı aracın çok günlük davranışı için koruma n·ε'a kadar birikir (§4.2).
- Bu özellikten önce oluşmuş ve rastgele belirteçle silinmiş kayıtlar birbirine bağlanamaz. Bu kayıtlarda
  günlük sıra, yayın sırasında her biri ayrı araç sayılarak tamamlanır. Yeni kayıtlarda sıra giriş anında
  yazıldığı için bu sorun yoktur.
- Aynı gün içinde silme talebiyle plakası silinen bir araç aynı gün yeniden girerse, sıra yeniden 1'den başlar.
  Bu çok nadir bir durumdur ve bilinçli olarak kabul edilmiştir.
- Gerçek otopark verisi yoktur. Sonuçlar sentetik ve demo veriyle elde edilmiştir. Genelleme iddiası yapılmaz.
- Yeni bir otopark, eklendiği günden önceki yayınlara sonradan eklenmez. Bir gün yalnız bir kez yayımlanır.

## 9. Kaynaklar

- C. Dwork, A. Roth, *The Algorithmic Foundations of Differential Privacy*, 2014.
- C. Canonne, G. Kamath, T. Steinke, *The Discrete Gaussian for Differential Privacy*, NeurIPS 2020 (Algoritma 1–2).
- I. Mironov, *On Significance of the Least Significant Bits for Differential Privacy*, CCS 2012.
- OpenDP Library belgeleri: <https://docs.opendp.org>.
- TÜBİTAK 2026–2028 Öncelikli Ar-Ge ve Yenilik Konuları: <https://tubitak.gov.tr/tr/kurumsal/politikalar/tubitak-2026-2028-oncelikli-ar-ge-ve-yenilik-konulari> (erişim 3 Aralık 2026).
- 6698 sayılı Kişisel Verilerin Korunması Kanunu.

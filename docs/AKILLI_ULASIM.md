# Akıllı Ulaşım (Konu 1): doluluk tahmini, akıllı yönlendirme ve tahmini etki

Bu belge, SharkPark'ın otopark doluluğunu nasıl tahmin ettiğini, sürücüyü nasıl yönlendirdiğini ve bunun çevresel
etkisini nasıl **tahmin ettiğini** anlatır. Uç noktaların sözleşmesi: [API_SOZLESMESI.md §16](API_SOZLESMESI.md).

## 1. Kısaca

| Adım | Ne olur | Nerede |
|---|---|---|
| Gözlem | Her otoparkın doluluğu 15 dakikada bir kaydedilir | `OccupancyRecorderWorker` → `OccupancyObservations` |
| Tahmin | 15, 30 ve 60 dk sonraki doluluk tahmin edilir (%80 aralıkla) | `forecast-service` (FastAPI, port 8100) |
| Öneri | Yol tarifi otoparkları mesafe, **varıştaki** tahmini boş yer ve ücrete göre puanlar | `frontend/src/utils/lotScoring.ts`, `useSmartGuidance` |
| Şarj yerleri | Yönetmeliğe göre park yerlerinin en az %10'u elektrikli araç şarj yeri; krokide ⚡ | `Services/EvCharging.cs`, `components/map/evSlot.jsx` |
| Yönlendirme kaydı | En yakın otopark varışta dolu görünüp sürücü boş olana gidince anonim kayıt | `POST /api/mobility/guidance` → `GuidanceEvents` |
| Tahmini etki | Önlenen "yer arama" sürüşü varsayımlarla km, CO₂ ve yakıta çevrilir | `MobilityImpactService`, `/akilli-ulasim` sayfası |

Arayüz: **Akıllı Ulaşım** sayfası (`/akilli-ulasim`, Hizmetler menüsü) ve **Yol Tarifi** sayfasındaki "Akıllı öneri".

## 2. Mimari

```
Tarayıcı ──(forecast, outlook, impact, guidance)──► Backend (ASP.NET Core, 5080)
                                                      │  geçmiş (8 gün) + kapasite
                                                      ▼
                                        forecast-service (FastAPI, 8100) — durumsuz
                                                      ▲
analytics/veri_topla.py ─► analytics/veri/*.csv ─► analytics/egit_tahmin.py ─► forecast-service/models/
```

- Tahmin servisi görüntü işleme servisinden ayrıdır ve **durumsuzdur**: geçmişi her istekte backend gönderir, servis veritabanına bağlanmaz.
- Servis kapalıysa ya da hata verirse backend 30 sn boyunca onu denemez (devre kesici) ve **anlık boş yer** sayısını döndürür
  (`method: "anlik"`). Sistem bu yüzden tahmin servisi olmadan da eksiksiz çalışır.
- Model dosyası yoksa servis ilk açılışta sentetik veriyle birkaç saniyede bir başlangıç modeli eğitir. Ekip arkadaşlarının
  ayrıca kurulum yapması gerekmez: `scripts\2_baslat.bat` servisi açar, sanal ortam yoksa kendisi kurar.

## 3. Veri

### 3.1 Kaynaklar ve lisanslar

| Kaynak | Ne | Lisans / not |
|---|---|---|
| SharkPark'ın kendi gözlemleri | `OccupancyObservations` (15 dk) | Proje verisi. Plaka/kişi yok |
| İSPARK açık veri (`api.ibb.gov.tr/ispark/Park`) | İstanbul otoparklarının anlık kapasite / boş | İBB Açık Veri Lisansı. Geçmiş vermez → `veri_topla.py` biriktirir |
| İzmir Büyükşehir açık veri (İZUM otoparkları) | Anlık doluluk | İzmir açık veri portalı lisansı; kullanmadan önce portalda doğrulayın |
| UCI "Parking Birmingham" | 30 otopark, Ekim–Aralık 2016, ~30 dk aralıklı | CC BY 4.0. Hemen model denemek için |

Canlı servisler geçmiş vermediği için `analytics/veri_topla.py` sürekli açık bir bilgisayarda çalıştırılmalıdır. Alan adları
üçüncü taraf örneklerinden alınmıştır; betik ilk okumada eşleşmeyen anahtarları yazdırır, `--bir-kez --ham-kaydet` ile doğrulayın.

### 3.2 Örnek veri etiketi

GAZI, MERKEZ, AVM ve HASTANE otoparklarının **gerçek geçmişi yoktur**. Yönetici panelindeki "Demo verisi üret", demo
oturumlarından son 30 günün 15 dakikalık gözlemlerini ve örnek yönlendirme kayıtlarını üretir. Bunlar veritabanında
`IsSample = true` / `Source = "ornek"` ile işaretlenir ve arayüzde her yerde **"örnek veri"** rozetiyle gösterilir
(`isSampleData`, `hasSampleData`). Canlı sistemin kaydettiği gözlemler (`Source = "sistem"`) örneklerle karışmaz:
demo verisi yeniden üretilince yalnızca örnekler silinir.

### 3.3 Mahremiyet

- Gözlemler otopark düzeyinde sayılardır; plaka, oturum ya da kişi içermez.
- Yönlendirme kaydında konum yoktur: 15 dakikaya yuvarlanmış zaman, iki otopark kodu, iki tahmin ve 100 m'ye yuvarlanmış ek yol.
  Tarayıcı mesafeleri de 100 m'ye yuvarlayarak gönderir; sunucu yalnızca farklarını saklar.
- `GET /api/open/occupancy` yalnızca anlık toplu sayıları yayımlar. Geçmiş, Konu 3'teki diferansiyel mahremiyetli yayınla
  (`/api/open/entries/hourly`) paylaşılır.

## 4. Model

| | |
|---|---|
| Yöntem | Gradient boosting (scikit-learn `HistGradientBoostingRegressor`), her ufuk için ayrı model (15, 30, 60 dk) |
| Hedef | Ufuk sonundaki doluluk oranı (0..1) |
| Girdiler | saat (sin/cos), haftanın günü, hafta sonu, resmî/dinî tatil, log(kapasite), şimdiki oran, 15 ve 60 dk önceki oran, son 15 dk değişim, geçen haftanın aynı saati |
| Izgara | 15 dk; ara dakikalar doğrusal ara değerlenir, 60 dk ötesi "extrapolated" |
| Aralık | Kalibrasyon kümesindeki mutlak hataların 0,8 yüzdeliği → %80 aralık |
| Doluluk → boş yer | Tahmini doluluk değişimi anlık boş sayısından düşülür, `[0, normal cep]` aralığına sınırlanır |

### 4.1 Temel yöntemler ve değerlendirme

- **Son değer**: ufuk sonunda doluluk şimdikiyle aynıdır.
- **Geçen haftanın aynı saati**: 7 gün önceki aynı 15 dk dilimi.
- **Zamana göre bölme**: son %20 zaman dilimi test, ondan önceki %15 kalibrasyon. Rastgele bölme yoktur; **test verisi her
  zaman eğitim verisinden sonradır**.
- Ölçüt: ortalama mutlak hata (MAE), oran ve araç cinsinden. Model kartı ve `analytics/cikti/tahmin_rapor.md` her ufuk için
  üç yöntemi yan yana verir.

**Başarı ölçütü:** 30 dakikalık MAE, iki temel yöntemin ikisinden de düşük olmalıdır. Sağlanmazsa eğitim betiği uyarır,
model kartı "sağlanmıyor" gösterir.

Sentetik veriyle başlangıç modelinde 30 dk MAE ≈ 0,037 (son değer ≈ 0,050, geçen hafta ≈ 0,090). **Bu, gerçek otopark
başarısı değildir**; sentetik veri modelin öğrenebileceği örüntülerle üretilmiştir. Gerçek veriyle ölçülen sayılar
`analytics/cikti/tahmin_rapor.md`'den alınmalıdır. Birmingham gibi 30 dakikalık aralıklı veride 15 dk ufukta "son değer"
modelden iyi çıkabilir; rapor bunu gizlemeden yazar.

### 4.2 Modeli eğitmek

```powershell
cd forecast-service
.venv\Scripts\activate
cd ..
python analytics\egit_tahmin.py --birmingham indirilenler\dataset.csv     # UCI Birmingham
python analytics\egit_tahmin.py --toplanan "analytics/veri/doluluk_*.csv"  # veri_topla.py çıktısı
python analytics\egit_tahmin.py --db backend\src\OtoparkSistemi.Api\otopark.db --ornek-haric  # yalnız gerçek gözlemler
```

Model `forecast-service/models/` klasörüne yazılır (git'e girmez); tahmin servisi yeniden başlatılınca kullanılır.
Bir otoparkın en az 14 günlük verisi yoksa (`--en-az-gun`) eğitime alınmaz.

## 5. Akıllı yönlendirme (Yol Tarifi)

1. Her otopark için kuş uçuşu mesafeden kaba varış süresi: `mesafe / 25 km/sa + 2 dk`, 5 dk'nın katına yukarı yuvarlanır.
2. Her otopark için o varış dakikasında tahmin istenir (`/forecast?minutes=…`).
3. Puan = %45 mesafe + %40 varıştaki boş yer + %15 ücret (1 saatlik tahmini ücret). Boş yer puanı hem tahmini hem aralığın
   alt sınırını kullanır (10 / 5 boş yerde doygun). Varışta dolu tahmin edilen otopark her zaman sona düşer.
4. "Akıllı öneri" düğmesi en yüksek puanlı, varışta dolu olmayan otoparkı seçer. Hedef seçilip OSRM rotası gelince hedefin
   tahmini **gerçek rota süresiyle** yenilenir; şu an boş ama varışta dolması beklenen hedef için uyarı gösterilir.
5. Rota hesaplanınca aynı başlangıç (≈100 m) ve hedef için bir kez anonim yönlendirme kaydı gönderilir.

Eski "en yakın boş otopark" kuralı (yalnızca anlık boş yer + mesafe) bu puanlamayla değiştirildi.

## 5a. Elektrikli araç şarj yerleri

Her otoparkta park yerlerinin **en az %10'u** (yukarı yuvarlanır, en az 1) elektrikli araç şarj yeridir.

| Otopark | Kapasite | Şarj yeri | Cepler |
|---|---|---|---|
| GAZI (açık) | 28 | 3 | `C06–C08` (fakülte binasının yanı) |
| HASTANE (açık) | 60 | 6 | `Z09–Z14` (ziyaretçi bölgesi, giriş tarafı) |
| MERKEZ (kapalı, 3 kat) | 96 | 10 | zemin `ZM-11–ZM-16` (6), `B1-15–16` (2), `K1-15–16` (2) |
| AVM (açık) | 144 | 15 | `F-17–F-24`, `F-06–F-12` (ana yol ve girişe en yakın uç) |

**Yönetmelik dayanağı:**
- Otopark Yönetmeliği md. 6(5): bölge/genel otoparklar ve alışveriş merkezi otoparklarında park yeri sayısının en az %10'u,
  şarj ünitesi dâhil elektrikli araç park yeri olarak ayrılır. md. 5(1)(j): 20 ve üzeri otopark gereken yeni yapılarda en az %5,
  1'den az olamaz. Sistem her otoparkta daha sıkı olan %10'u uygular. Eski 3 / 5 / 7 kuralı MERKEZ'de (5 < 10) ve AVM'de (7 < 15)
  yönetmeliğin altında kalıyordu, HASTANE'de %10'u karşılamıyordu (5 < 6); GAZI zaten uygundu.
- AVM'lerde 30.000 m² üzeri kullanım alanında en az 1, 70.000 m² üzeri alanda en az 2 hızlı şarj ünitesi istenir. AVM otoparkı
  144 cep × ~35 m² ≈ 5.000 m² olduğundan ve AVM yapı alanı projede tanımlı olmadığından hızlı şarj zorunluluğu modellenmedi.
- Bina Yangın Yönetmeliği (RG 27.11.2026, yürürlük 01.01.2028): kapalı otoparkta dışarıya doğrudan açılan katta en çok %20,
  diğer katlarda en çok %10 şarj yeri olabilir; asansörle araç taşınan otoparkta şarj sistemi kurulamaz. MERKEZ'de zemin kat 6,
  B1 ve K1 en çok 3'tür; yönetici bu sınırı aşan bir cebe şarj ünitesi ekleyemez.
- Bu oranlar yönetmelikte yeni yapılacak otoparklar için konmuştur; projedeki otoparklar yeni otopark gibi ele alındı.

- **Krokide:** 2D'de boş şarj yeri açık camgöbeği zemin, kesikli iç kenarlık ve ⚡ simgesiyle; dolu/rezerve şarj yerinde köşede
  ⚡ rozeti. 3D'de boş şarj yeri camgöbeği, cebin köşesinde bir şarj ünitesi ve üstünde ⚡ tabelası (dolu iken de görünür).
  Lejant, kat sekmeleri, otopark kartları ve Yol Tarifi listesinde "⚡ boş/toplam" gösterilir. Renk tek işaret değildir (simge + desen).
- **Öneri:** normal öneri ve otomatik rezervasyon şarjlı cepleri en sona bırakır; böylece elektrikli araçlar için boş kalma olasılıkları artar.
  Sistem plakadan aracın elektrikli olduğunu bilemez; diğer cepler dolunca şarjlı cep de önerilir.
- **Yönetim:** Yönetici → Otoparklar ve Kroki sayfasında cebe tıklayıp "Elektrikli araç şarj ünitesi" anahtarıyla ekleyip kaldırır.
  Otopark listesinde "⚡ mevcut/en az" görünür; sayı %10'un altına düşerse krokinin üstünde uyarı ve **Yönetmeliğe göre tamamla**
  düğmesi çıkar. Eski (3 / 5 / 7) veritabanı ilk açılışta kendiliğinden tamamlanır.
- Şarj yerleri kapasiteye dâhildir (ayrı kapasite değildir); `evTotal` / `evFree` ek bilgi olarak döner (API §16.6).
- Sınır: şarj ünitesinin çalışıp çalışmadığı, şarj süresi ya da ücreti sistemde izlenmez; CO₂ hesabına şarj etkisi katılmaz.

## 6. Tahmini çevresel etki (CO₂)

> **Bu değerler tahminidir; ölçülmüş bir emisyon azalması değildir.** Arayüz her yerde "tahmini" etiketini, varsayımları ve
> kaynakları gösterir. Rapor ve sunumda "emisyon azaldı" denmemeli; "varsayımlar altında tahmini …" denmelidir.

Bir yönlendirme yalnızca şu durumda sayılır: en yakın otopark varışta **dolu** tahmin edildi (≤ `FullThresholdFree`, vars. 0)
ve sürücü boş yer beklenen **başka** bir otoparka rota aldı. O zaman sürücünün dolu otoparkta yer arayarak dolaşmayacağı varsayılır.

```
önlenen km   = yönlendirme × (arama süresi dk / 60) × arama hızı km/sa
net km       = önlenen km − ek yol km          (ek yol: seçilen − en yakın mesafe, 100 m'ye yuvarlı)
CO₂ (kg)     = net km × emisyon g/km / 1000
yakıt (L)    = CO₂ / 2,31 kg/L
```

| Varsayım | Varsayılan | Gerekçe |
|---|---|---|
| Önlenen arama süresi | 3 dk | Shoup'un derlediği kent merkezi çalışmalarında ortalama ≈ 8 dk; başka GPS çalışmalarında çok daha kısa. Tutucu değer |
| Arama hızı | 15 km/sa | Yer ararken yavaş kent içi sürüş |
| Emisyon | 107 g CO₂/km | EEA: Avrupa'da 2024'te kayıt edilen yeni binek araçların ortalaması ≈ 106,8 g/km (WLTP, geçici veri). Gerçek kullanımda ve eski araçlarda daha yüksektir → tutucu |
| Yakıt dönüşümü | 2,31 kg CO₂/L | 1 L benzin ≈ 2,3 kg CO₂ (U.S. EIA; Natural Resources Canada) |

- Net değer negatif çıkabilir (ek yol, önlenen aramadan uzunsa) ve gizlenmez.
- Sayfadaki hesaplayıcı varsayımları yalnızca tarayıcıda değiştirir; sunucudaki değerler `appsettings.json` → `Mobility:Impact`.
- Dolu otoparkta yer aramanın gerçekten önlendiği ölçülmemiştir; sürücünün öneriye uyup uymadığı da bilinmez (rota almak, oraya gitmek demek değildir).

## 7. Sınırlar

- Demo otoparklarının geçmişi örnek veridir; bu otoparklar için gösterilen doğruluk gerçek değildir.
- Başlangıç modeli sentetik veriyle eğitilir; gerçek veri (İSPARK/İzmir toplayıcısı ya da kendi gözlemler) birikince yeniden eğitilmelidir.
- Varış süresi ilk sıralamada kuş uçuşu mesafeden kaba tahmindir; yalnızca seçilen hedef OSRM süresiyle yenilenir. OSRM trafiği bilmez.
- Tahmin aralığı kalibrasyon dönemine göredir; özel günlerde (maç, konser, kar) hata büyür.
- 2027 dinî bayram tarihleri yaklaşıktır (`forecast-service/app/features.py`); kesinleşince güncellenmelidir.

## 8. Çalıştırma ve test

| İş | Komut |
|---|---|
| Tümünü başlat | `scripts\2_baslat.bat` (tahmin servisi ayrı pencerede, ilk sefer ortamını kurar) |
| Yalnız tahmin servisi | `scripts\tahmin_servisi.bat` · belgeler http://localhost:8100/docs |
| Testler | `scripts\4_testler.bat` (backend xUnit + görüntü + tahmin pytest) · arayüz: `cd frontend && npx vitest run` |
| Docker | `docker compose --profile tam up -d --build` (`forecast` servisi dâhil) |
| Veri toplama | `python analytics\veri_topla.py` (sürekli) · `--bir-kez --ham-kaydet` (deneme) |

Hızlı deneme: yönetici olarak "Demo verisi üret" → `/akilli-ulasim` sayfasında grafikler dolar; `/yol-tarifi`'nde bir başlangıç
noktası seçince listede "Varışta ~N boş" rozetleri ve "Akıllı öneri" düğmesi görünür. Tahmin servisini kapatınca sayfalar
"anlık (tahmin servisi kapalı)" moduna geçer, hata vermez.

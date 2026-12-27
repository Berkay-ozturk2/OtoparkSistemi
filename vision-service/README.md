# Görüntü İşleme Servisi (vision-service)

Görüntü İşleme Destekli Akıllı Otopark Sistemi'nin (BMT-315, Gazi Üniversitesi) görüntü işleme servisidir.

- **Plaka tanıma:** PlakaTanimaSistemi'nde eğitilen iki YOLOv8s modeli — plaka bulucu + karakter modeli — ve TR plaka
  biçimine göre düzeltme; giriş/çıkışta karakter bazında çok kareli oylama
- **Telefon kamerası:** Iriun Webcam ile telefon, bilgisayara sanal kamera olarak bağlanır (`source: "iriun"`)
- **Doluluk analizi:** YOLOv8n (COCO) ile araç tespiti ve `config/slots.json` içindeki cep poligonlarıyla kesişim
- **Kamera ajanları:** giriş/çıkış ve doluluk kameralarını arka planda işleyip sonucu ana backend'e (ASP.NET Core) gönderir
- **Simülatör:** kamera ve makine öğrenmesi olmadan sunumda sistemi canlı göstermek için

Bütün modüllerin uyduğu sözleşme: [`docs/API_SOZLESMESI.md`](../docs/API_SOZLESMESI.md) (bölüm 3, 9 ve 10).

```
                         ┌───────────────── vision-service (FastAPI :8000) ─────────────────┐
 Telefon (Iriun) / video → │ GateAgent ──► plaka bulucu ► kırpma ► karakter modeli ► TR düzeltme ► oylama │──► POST /api/vision/plate-events
                         │ OccupancyAgent ──► araç tespiti ► cep poligonu kesişimi ► yumuşatma    │──► POST /api/vision/occupancy
                         │ AgentManager ──► 10 sn'de bir                                          │──► POST /api/vision/heartbeat
 Web arayüzü (React) ──► │ /recognize, /occupancy/analyze, /agents, /health                      │       backend :5080
                         └────────────────────────────────────────────────────────────────────────┘
```

---

## 1. Kurulum (Windows + Anaconda)

Desteklenen Python sürümleri: **3.10–3.12** (öneri 3.11).

```bat
cd OtoparkSistemi\vision-service
conda create -n otopark python=3.11 -y
conda activate otopark
pip install -r requirements.txt
copy .env.example .env
```

> `ultralytics` kurulurken torch'un **CPU** sürümü de kurulur. NVIDIA ekran kartınız varsa önce aşağıdaki GPU bölümüne bakın.

### GPU (CUDA) kullanmak isterseniz

NVIDIA kartlı bilgisayarda `scripts\gpu_kur.bat` çalıştırın (`1_kurulum.bat` de NVIDIA sürücüsü bulursa bunu
kendisi yapar). Betik `.venv`'deki torch'u aynı sürümün CUDA'lı paketiyle değiştirir (cu132 → cu130 → cu128 → cu126
sırayla denenir), açık görüntü servisini kapatıp yeniden başlatır.

`DEVICE` boşsa GPU varken otomatik kullanılır. Kontrol: `/health` → `details.plateDevice` (`"0"` = GPU,
`"cpu"` = işlemci) ve `details.plateDeviceName`. Plaka okuma işlemcide saniyede ~3, GPU'da (RTX 4070) çok daha
hızlı çalışır. İşlemcide torch çekirdeklerin yarısıyla sınırlanır (`CPU_THREADS`), böylece kamera önizlemesi ve
bilgisayarın geri kalanı takılmaz.

### Modeller

| Dosya | Görev | Kaynak |
|---|---|---|
| `models/plaka_bulucu.pt` | Plaka bulucu — YOLOv8s, 1 sınıf | PlakaTanimaSistemi (5.12.2026): test mAP50 **0,987**, duyarlılık 0,95 (208 görüntü) |
| `models/karakter_modeli.pt` | Karakter modeli — YOLOv8s, 33 sınıf (0-9 + Türk plakası harfleri) | PlakaTanimaSistemi (5.12.2026): mAP50 0,9995, tam plaka doğruluğu %95,5 (110 kırpım, tek kare) |
| `models/yolov8n.pt` | Araç tespiti (doluluk; COCO: car, motorcycle, bus, truck) | İlk çalıştırmada ultralytics **otomatik indirir** (internet gerekir) |

Modeller yeniden eğitilirse (PlakaTanimaSistemi → `YENI_EGITIM.bat`, `egitim/karsilastir.py`) yeni `.pt` dosyalarını
aynı adlarla `models/` altına koyup servisi yeniden başlatmak yeterlidir. Başka ad için `.env` → `PLATE_MODEL`, `CHAR_MODEL`.

### ONNX notu

Araç dedektörü ultralytics/torch olmadan `.onnx` ile çalışabilir (`.env` → `PREFER_ONNX=true`).
Plaka okuyucu ultralytics + torch gerektirir.

---

## 2. Çalıştırma

```bat
conda activate otopark
cd OtoparkSistemi\vision-service
uvicorn app.main:app --port 8000
```

- Etkileşimli API belgesi: http://localhost:8000/docs
- Servis yalnızca bu bilgisayardan kullanılabilir (`LOCAL_ONLY=true`); ağdaki başka cihazlar 403 alır.
- Modeller arka planda yüklenir; servis hemen açılır. Durum: http://localhost:8000/health
- Model yüklenemezse servis yine çalışır; `/health` hangi modelin eksik olduğunu gösterir ve `/recognize` **503** + Türkçe açıklama döner.

`/health` örnek yanıtı (`ocr: "yolo-char"` = karakter modeli yüklü):
```json
{ "status": "ok",
  "models": { "plateDetector": true, "vehicleDetector": true, "ocr": "yolo-char" },
  "details": { "loading": false, "plateDetectorBackend": "ultralytics",
               "plateModels": ["plaka_bulucu.pt", "karakter_modeli.pt"], "plateDevice": "0", "errors": {} },
  "agents": 3 }
```

### Uç noktalar (sözleşme bölüm 9)

| Yöntem | Yol | Açıklama |
|---|---|---|
| GET | `/health` | model durumu |
| GET | `/agents` | `[{id, type, gate, source, enabled, status, fps, lastPlate, lastError}]` |
| POST | `/agents/{id}/start`, `/agents/{id}/stop` | ajanı başlat/durdur |
| GET | `/agents/{id}/snapshot` | son işlenmiş kare (JPEG, yalnızca bellekte) |
| POST | `/recognize?gate=Entry&forward=false[&cameraId=web-test]` | multipart `file` → plaka sonuçları + çizimli görüntü |
| POST | `/agents/{id}/assign?lot=AVM` · `?layout=MERKEZ-K1` | kamerayı başka otoparka / krokiye bağlar (servis yeniden başlayana kadar) |
| POST | `/agents/{id}/source?webcam=1` · `?iriun=true` | kameranın kaynağını bir webcam numarasına ya da adıyla Iriun telefon kamerasına çevirir (dosya yolu/URL kabul edilmez; servis yeniden başlayana kadar) |
| GET | `/cameras/webcams[?count=4]` | webcam'leri tarar: `[{index, name, available, inUse, usedBy, width, height, previewBase64}]` (önizleme kaydedilmez) |
| POST | `/occupancy/analyze?layout=AVM&detector=yolo&forward=false[&cameraId=web-test]` | multipart `file` → cep durumları + çizimli görüntü (`detector=color`: sentetik örnek) |
| GET | `/occupancy/sample?layout=AVM&ratio=0.5[&seed=7]` | seçilen kroki için sentetik üstten görünüş görüntü (JPEG) |
| GET | `/config/layouts[?lot=MERKEZ]` | tanımlı krokiler / kamera görüş alanları |
| GET | `/config/slots[?layout=AVM]` | cep poligonları (vars. GAZI) |

`annotatedImageBase64` ve `imageBase64` alanları **öneksiz** base64 JPEG'dir; tarayıcıda
`data:image/jpeg;base64,` + değer şeklinde gösterilir. Hatalar `{ "message": "..." }` biçimindedir.

Windows'ta deneme (PowerShell'de `curl.exe` yazın):
```bat
curl.exe -F "file=@samples\arac.jpg" "http://localhost:8000/recognize?gate=Entry&forward=false"
```

`/recognize` yanıtı:
```json
{ "plates": [ { "plate": "34ABC123", "rawText": "34ABC123", "confidence": 0.82, "formatValid": true,
                "bbox": [224, 361, 421, 390], "detectionConfidence": 0.90, "ocrConfidence": 0.91 } ],
  "backendResponse": null, "elapsedMs": 180.4, "annotatedImageBase64": "/9j/4AAQ...", "ocr": "yolo-char", "message": null }
```
`confidence = plaka bulucu güveni × ortalama karakter güveni` (`ocrConfidence` = ortalama karakter güveni). `forward=true` ise en iyi sonuç backend'e gönderilir ve backend yanıtı
`backendResponse` alanında döner.

### Komut satırından tek resim denemesi

```bat
python tools\test_image.py samples\arac.jpg --out sonuc.jpg --show
python tools\test_image.py samples\ --mode plate                 :: klasördeki tüm resimler
python tools\test_image.py samples\otopark.jpg --mode occupancy
```

---

## 3. Plaka okuma hattı (`app/pipeline/plate_reader.py`, `app/pipeline/plaka_okuyucu.py`)

Hat, PlakaTanimaSistemi projesindeki `plaka_okuyucu.py` ile birebir aynıdır (eşikler `live_camera.py` ile aynı):

1. **Gece iyileştirmesi** (`ENHANCE_MODE=auto`): yalnızca karanlık karelerde (parlaklık < 70) CLAHE + gama;
   gündüz karesine dokunulmaz.
2. **Plaka bulucu** `plaka_bulucu.pt` (`PLATE_CONFIDENCE=0.25`, 640 px).
3. **Kırpma:** her plaka kutusu yatayda %15, dikeyde %40 payla kırpılır; kırpımlar karakter modeline **toplu** verilir.
   Tüm kare de bir kez okunur (kameraya çok yakın plaka için).
4. **Karakter modeli** `karakter_modeli.pt` (`CHAR_CONFIDENCE=0.30`): her karakter bir nesne. Karakterler
   birleşim-bul ile plakalara ayrılır (farklı araçlar karışmaz); eğik tek satırlı ve iki satırlı (kare) plakalar
   doğru sırayla okunur; aynı yere düşen çift tespitlerden (0/O) yüksek skorlu kalır.
5. **TR biçim düzeltme:** il kodu 01–81, 1 harf+4/5 rakam, 2 harf+3/4 rakam, 3 harf+2/3 rakam. Tüm bölünmeler denenir;
   en az değişiklik gerektiren seçilir ve **güveni yüksek karakter zor değiştirilir** (34ED418 → 34E0418 hatası yok).
6. **Kesik okuma şüphesi:** plaka kutusunun sağında/solunda bir karakterden geniş boşluk kalmışsa okuma
   "kenardaki karakter düşmüş olabilir" diye işaretlenir; oylamada ağırlığı düşer.

KVKK: backend'e yalnızca plaka kutusunun kırpıntısı gönderilir (`SEND_PLATE_CROP`).

## 4. Kamera ajanları (`config/cameras.yaml`)

| Ajan | Ne yapar |
|---|---|
| **GateAgent** (Entry/Exit) | Her karede plakaları okur; plakalar kutu örtüşmesiyle **izlere** bağlanır. İz içindeki okumalar **karakter-konum bazında**, karakter güveniyle ağırlıklı oylanır: en az **4** geçerli okuma ve her konumda **%75** uzlaşma olunca plaka onaylanır (okumalar uzunlukta çelişiyorsa ya da çoğu kesik şüpheliyse iki katı okuma beklenir). Aynı plaka **30 sn**, 1 karakter farklı okuması 30 sn tekrar gönderilmez. Gönderilen güven = (uzlaşma + ortalama karakter güveni) / 2. Yalnızca TR biçimine uyan plakalar gönderilir. Sonuç `POST /api/vision/plate-events`. |
| **OccupancyAgent** | Saniyede 1 kare. Cep alanının ≥%35'i araç kutusuyla kaplıysa dolu; son 5 karede çoğunlukla titreme önlenir. Yalnızca **değişen** cepler + her **60 sn**'de tüm cepler `POST /api/vision/occupancy`. |
| **AgentManager** | Ajanları yaml'dan oluşturur, `enabled: true` olanları açılışta başlatır, 10 sn'de bir `POST /api/vision/heartbeat`. |

Kaynak (`source`): `"iriun"` telefon kamerası (Iriun Webcam, adıyla bulunur), `"0"` webcam,
`"rtsp://kullanici:parola@ip:554/stream"` IP kamera, `"samples/otopark.mp4"` video (bitince başa sarar). Bağlantı koparsa ajan `Error` durumuna geçer ve artan aralıklarla yeniden bağlanır.
`/agents` çıktısında RTSP parolaları gizlenir.

Örnek yaml ajanlarının hepsi `enabled: false` gelir; arayüzden ya da şöyle başlatılır:
```bat
curl.exe -X POST http://localhost:8000/agents/giris-1/start
```
Canlı görüntü: http://localhost:8000/agents/giris-1/snapshot (yenileyerek)

## 5. Cep poligonlarını çizme (`tools/slot_editor.py`)

Örnek `config/slots.json` 1280×720 görüntü için 28 cep içerir (A01–A10, B01–B10, C01–C08; 3 sıra) ve
backend'deki cep kodlarıyla aynıdır. Gerçek kameranız için yeniden çizin:

```bat
python tools\slot_editor.py --video samples\otopark.mp4 --frame 30
python tools\slot_editor.py --image samples\otopark.jpg --load config\slots.json   :: var olanı düzenle
```
Sol tık: nokta · Sağ tık/Enter: cebi kapat (kod sırayla A01, A02 …) · `c`: kodu elle yaz · `r`: sonraki sıra harfi ·
`u`: geri al · `s`: kaydet · `q`: çık. Poligonlar farklı çözünürlükteki karelere otomatik ölçeklenir.

Eğik açılı kamerada araç kutusu komşu cebe taşar; `.env` → `OCCUPANCY_FOOTPRINT=0.5` (kutunun yalnızca alt yarısı) deneyin.

### Diğer otoparkların krokileri (`config/slots/*.json`)

Her otopark — çok katlıysa her kat — ayrı bir doluluk kamerası görüş alanıdır:

| Kimlik | Otopark | Cep |
|---|---|---|
| `GAZI` | Gazi Teknoloji Fakültesi (`config/slots.json`, gerçek kamera açısı) | 28 |
| `MERKEZ-B1`, `MERKEZ-Z`, `MERKEZ-K1` | Merkez Katlı Otopark (kat başına) | 32 + 32 + 32 |
| `AVM` | Çarşı AVM | 144 |
| `HASTANE` | Şehir Hastanesi | 60 |

GAZI dışındakiler backend krokisinden **üstten görünüş** olarak üretilmiştir (cep kodları backend ile aynı).
Kroki değişirse yeniden üretin (sistem açıkken):

```bat
python tools\kroki_to_slots.py                 :: tüm otoparklar (GAZI hariç)
python tools\kroki_to_slots.py --lots AVM       :: yalnızca AVM
```

Gerçek bir kamera kurulduğunda yerleşimi kameranın görüntüsü üzerinde yeniden çizin (kodlar aynı kalmalı):
`python tools\slot_editor.py --image kare.jpg --load config\slots\AVM.json --out config\slots\AVM.json`.
Dosyada `lotCode` yoksa dosya adının ilk parçası otopark kodu sayılır (`HASTANE-ACIL.json` → HASTANE).

**Kamera Testi ekranında** kroki seçilir; fotoğraf yoksa *Örnek görüntü oluştur* ile seçilen krokinin sentetik
görüntüsü üretilip renk dedektörüyle analiz edilir. Kamera Ajanları tablosundaki *Otopark / Kroki* sütunundan
doluluk kamerası başka bir krokiye/kata, giriş-çıkış kameraları başka bir otoparka bağlanabilir (kalıcı ayar için
`config/cameras.yaml` → `lotCode` ve `slotsFile: config/slots/AVM.json`).

## 6. Simülatör — kamera/ML olmadan canlı demo

Sunumda backend + arayüz açıkken:
```bat
python tools\simulator.py
python tools\simulator.py --interval 2 --low-confidence-rate 0.2 --seed 42
```
| Argüman | Açıklama |
|---|---|
| `--backend` | backend adresi (vars. `http://localhost:5080`) |
| `--api-key` | `X-Api-Key` (vars. `dev-vision-key`) |
| `--interval` | olaylar arası ortalama süre, sn (vars. 4) |
| `--low-confidence-rate` | düşük güvenli/bozuk okuma oranı → operatör onay kuyruğu (vars. 0.1) |
| `--pay-rate` | çıkıştan önce test kartıyla ödeme olasılığı (vars. 0.7) — ödenmeyenler `Denied` alır |
| `--count`, `--seed`, `--no-occupancy`, `--initial-occupancy`, `--exit-rate` | diğer ayarlar |

Simülatör yalnızca Python standart kütüphanesini kullanır; giriş/çıkışlarla tutarlı doluluk değişiklikleri ve sahte
ajan heartbeat'leri de gönderir. Seed sürücünün aracı `06ABC123` ara sıra giriş yapar.

Backend hazır değilse sahte backend ile deneyin: `python -m tests.mock_backend --port 5080`.

## 7. Testler

```bat
python -m pytest            :: ya da: python -m unittest discover tests
```
Testler TR plaka biçimi/düzeltme, poligon doluluk hesabı ve yumuşatma, oylama/tekrar önleme, karakter birleştirme
(iki satırlı plaka), YOLO çıktı çözümleme, backend istemcisi (sahte HTTP sunucusu), ajan mantığı, kamerayı adıyla
bulma (Iriun) ve video döngüsünü kapsar. Model gerektirmezler; `ultralytics` varsa iki plaka modeli için bir duman
testi de çalışır (`samples/test_plate.jpg` koyarsanız gerçek okuma da denenir).

## 8. Backend'e gönderilen JSON örnekleri (sözleşme bölüm 3)

```json
POST /api/vision/plate-events      (X-Api-Key: dev-vision-key)
{ "cameraId": "giris-1", "gate": "Entry", "plate": "34ABC123", "confidence": 0.8712,
  "formatValid": true, "timestamp": "2026-11-25T08:30:00Z", "imageBase64": "/9j/4AAQ..." }

POST /api/vision/occupancy
{ "cameraId": "doluluk-1", "timestamp": "2026-11-25T08:30:00Z",
  "slots": [ { "code": "A01", "occupied": true, "confidence": 0.93 } ] }

POST /api/vision/heartbeat
{ "agents": [ { "id": "giris-1", "type": "Gate", "status": "Running", "fps": 4.8, "lastError": null } ] }
```
Okunan metin TR biçimine uymuyorsa `plate` normalize edilmiş ham metindir ve `formatValid=false` gönderilir
(backend `PendingReview` yapar). Backend kapalıysa istekler yeniden denenir, hata loglanır; servis çökmez.

## 9. Ayarlar (`.env`)

Tümü `.env.example` içinde açıklamalıdır. En önemlileri: `BACKEND_URL`, `VISION_API_KEY`, `PLATE_MODEL`,
`CHAR_MODEL`, `PLATE_CONFIDENCE`, `CHAR_CONFIDENCE`, `DEVICE`, `PLATE_MIN_READS`, `PLATE_MIN_AGREEMENT`,
`PLATE_COOLDOWN_SECONDS`, `IRIUN_*`, `CAMERA_WIDTH/HEIGHT`, `OCCUPANCY_*`, `CORS_ORIGINS`.
Eski `.env` dosyalarında kalan `PLATE_MODEL=plate_detector_tr.pt` / `CHAR_MODEL=char_reader.pt` değerleri yeni
modellere yönlendirilir; kaldırılan `OCR_*`, `VOTE_*`, `CONFIDENCE` anahtarları yok sayılır.
Ortam değişkenleri `.env` değerlerini ezer.

## 10. KVKK notları

- Kamera kareleri **diske yazılmaz**; `/agents/{id}/snapshot` yalnızca bellekteki son kareyi sunar (`Cache-Control: no-store`).
- Backend'e yalnızca **plaka kırpıntısı** gönderilir (tam kare/yüz/araç içi gönderilmez). `SEND_PLATE_CROP=false` ile tamamen kapatılabilir.
- Doluluk kamerası hiçbir görüntü göndermez; yalnızca cep kodu + dolu/boş bilgisi.
- RTSP kullanıcı adı/parolası API çıktısında ve loglarda gizlenir.
- Plaka metni loglara **maskeli** yazılır (`34 *** 23`, `tr_plate.mask`); açık plaka yalnızca backend'e gönderilen olayda bulunur.
- Saklama süresi (`dataRetentionDays`) ve ilgili kişi talepleri backend tarafındadır.
- Demo görüntülerini (`samples/`) git'e eklemeyin (`.gitignore` hazır).

## 11. Lisanslar

- **ultralytics (YOLOv8): AGPL-3.0.** Kaynak kodu açık bir akademik projede kullanmak uygundur; kapalı ticari
  ürünlerde Ultralytics'ten kurumsal lisans gerekir.
- **Plaka bulucu ve karakter modeli:** ekibin PlakaTanimaSistemi projesinde ultralytics ile eğitildi (Roboflow
  "Turkish Number Plates" v2, "plaka-cript" v1 ve turkiye-plaka-tespiti veri setleri; her birinin kendi lisansı geçerlidir).
- FastAPI: MIT · OpenCV: Apache-2.0 · Iriun Webcam: üreticisinin ücretsiz uygulaması (ayrıca kurulur).

## 12. Sorun giderme

| Belirti | Çözüm |
|---|---|
| `/recognize` 503 "Modeller hâlâ yükleniyor" | Birkaç saniye bekleyin (CPU'da ilk açılış ~10 sn sürebilir). |
| `plateDetector: false` / `ocr: "none"` | `models/plaka_bulucu.pt` ve `models/karakter_modeli.pt` var mı? `/health` → `details.errors`. |
| `vehicleDetector: false` | İnternet yoksa `yolov8n.pt` indirilemez; dosyayı elle `models/` altına koyun. |
| "'Iriun' adlı kamera bulunamadı" | Bilgisayara Iriun Webcam kurulu mu? `scripts\5_kamera_bul.bat` kameraların adlarını listeler. |
| Telefon görüntüsü gelmiyor | Telefonda Iriun açık, telefon ve bilgisayar aynı Wi-Fi'da (ya da USB) olmalı; bilgisayardaki Iriun penceresinde telefon görünmeli. |
| Plaka bulunuyor ama okunmuyor | Telefonu yaklaştırın (plaka en az ~130 px genişlik), plaka uzaksa `.env` → `CAMERA_WIDTH=1920`, `CAMERA_HEIGHT=1080` deneyin, odak/bulanıklığa bakın. |
| torch DLL hatası (Windows) | Microsoft Visual C++ Redistributable kurun. |
| Sürekli `PendingReview` | Işık/bulanıklık; backend `confidenceThreshold` (vars. 0,70) ayarına bakın. |

## Çoklu otopark (v2)

Her kamera aynı anda tek bir otoparka bağlıdır; servis açılırken `config/cameras.yaml` içindeki
`lotCode: GAZI | MERKEZ | AVM | HASTANE` geçerlidir. Tek giriş ve tek çıkış kamerası varsa bunlar arayüzde seçilen
otoparka geçer (görüntü kesilmez) ve okunan plaka o otoparka yazılır. Aynı yönde birden çok kamera tanımlanırsa
her biri kendi otoparkında kalır.
Görüntü servisi otopark kodunu plaka ve doluluk olaylarına `lotCode` olarak ekler. `/recognize` ve `/occupancy/analyze`
uç noktaları `?lot=AVM` gibi bir otopark parametresi alır (varsayılan `GAZI`).

Simülatör artık backend'deki tüm otoparkları ve engelli cepleri kullanır; ara sıra izinsiz bir aracı engelli cebe
park ettirerek ihlal senaryosu üretir:
```
python tools/simulator.py --lots GAZI,AVM --violation-rate 0.2
```

## Telefon kamerası ile kullanım (Iriun Webcam)

Plakalar şimdilik telefon kamerasıyla okunur. **Iriun Webcam**, telefonu bilgisayara "Iriun Webcam" adlı sanal
bir kamera olarak bağlar; servis bu kamerayı numarasıyla değil **adıyla** bulur (`config/cameras.yaml` →
`source: "iriun"`), böylece bilgisayara başka kamera takılınca numara kaysa da doğru kamera açılır.

1. Bilgisayara Iriun Webcam kurulu olmalı (`C:\Program Files (x86)\Iriun Webcam`), telefona da Iriun uygulaması.
2. Telefon ve bilgisayar aynı Wi-Fi ağında (ya da USB ile bağlı) olmalı; telefonda Iriun uygulamasını açın.
3. Kamera Testi ekranından `giris-1` ya da `cikis-1`'i başlatın. Iriun masaüstü uygulaması kapalıysa servis onu
   otomatik açar (`IRIUN_AUTOSTART=true`); bulunamazsa `.env` → `IRIUN_PATH`.
4. Kamera 1280×720 istenir (`CAMERA_WIDTH/HEIGHT`); Iriun uygulamasındaki çözünürlük en az bu değerde olmalı.
   RTX 4070'te bir kare 1280×720'de ~37 ms, 1920×1080'de ~65 ms sürer; yüksek çözünürlüğü yalnızca plaka uzaksa kullanın.
   Plaka görüntüde en az ~130 piksel genişlikte olmalı (telefonu plakaya 1–3 m mesafede, plakaya dik tutun).

Üç kamera da aynı telefonu kullanır; görüntü bir kez açılıp ajanlar arasında paylaşılır
(`app/agents/shared_camera.py`). Aynı telefonu kullanan **giriş ve çıkış aynı anda çalışmaz**: Kamera Testi'nde
birini başlatmak diğerini durdurur. Böylece aynı plakayı önce "giriş"te, sonra "çıkış"ta okutabilirsiniz.
İkinci bir telefon için çıkışta `source: "iriun:2"` kullanın. Kameraların adlarını ve Iriun durumunu görmek için:
`scripts\5_kamera_bul.bat`.

### Görevli ekranından kamera seçimi (Canlı Kamera)

Görevli ekranında **Canlı Kamera** → *Kamera kaynağı* listesinden kamera seçilebilir:

- **Iriun Webcam (adıyla bul)** — önerilen; numara kaysa da telefon kamerası bulunur (`source: "iriun"` ile aynı).
- **Kamera 0, 1, 2 …** — bilgisayara bağlı webcam'ler numarasıyla. **Kameraları tara** her numaranın adını ve küçük
  bir önizlemesini gösterir (önizlemeler kaydedilmez).

Ekrandan yapılan seçim servis yeniden başlayana kadar geçerlidir; kalıcı ayar `config/cameras.yaml` → `source`.

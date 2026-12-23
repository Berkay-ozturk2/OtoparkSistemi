# SharkPark — Görüntü İşleme Destekli Akıllı Otopark Sistemi

Gazi Üniversitesi Teknoloji Fakültesi · BMT-315 Yazılım Mühendisliği · 2026-2027 Güz

Plaka tanıma ile biletsiz giriş-çıkış, tek geniş açılı kamerayla cep doluluğu, web rezervasyonu,
çevrimiçi ödeme (iyzico sandbox taklidi), terk edilmiş araç tespiti ve doluluk/gelir raporları.

## Klasör yapısı

```
OtoparkSistemi/
├── vision-service/   Görüntü işleme servisi (Python, FastAPI, YOLOv8) — kamera ajanları (telefon: Iriun Webcam)
│   ├── app/agents/       GateAgent (giriş/çıkış), OccupancyAgent (doluluk), AgentManager
│   ├── app/pipeline/     plaka okuma (plaka bulucu + karakter modeli), TR plaka biçimi, araç tespiti, doluluk
│   ├── models/           plaka_bulucu.pt + karakter_modeli.pt (PlakaTanimaSistemi'nde eğitilen YOLOv8s modelleri)
│   ├── config/           cameras.yaml, slots.json (cep poligonları)
│   └── tools/            simulator.py, slot_editor.py, test_image.py
├── forecast-service/ Doluluk tahmin servisi (Python, FastAPI, scikit-learn) — Konu 1, port 8100
├── analytics/        Deney ve veri betikleri (DP deneyi, açık veri toplayıcı, tahmin modeli eğitimi)
├── training/         Model eğitimi (Roboflow TR veri setleri, YOLOv8 eğitim, ONNX, doğruluk ölçümü)
├── backend/          Ana API (ASP.NET Core 10, EF Core, SignalR, JWT) + xUnit testleri
├── frontend/         Web arayüzü (React 19 + Vite + Bootstrap 5.3)
├── docs/             API_SOZLESMESI.md (tek doğru kaynak), AJANLAR.md (modül/ekip dağılımı)
├── scripts/          Windows için kurulum ve başlatma .bat dosyaları
└── docker-compose.yml  PostgreSQL 17 (+ isteğe bağlı tüm sistem)
```

Modüllerin ekip üyelerine dağılımı ve use-case eşlemesi: **[docs/AJANLAR.md](docs/AJANLAR.md)**

## Hızlı başlangıç (Windows)

### 1. Gerekenler
| Araç | Sürüm | İndirme |
|---|---|---|
| Python | 3.10 – 3.12 (Anaconda olur) | https://www.python.org |
| Node.js | 22 LTS | https://nodejs.org |
| .NET SDK | 10 | https://dotnet.microsoft.com/download |
| Docker Desktop | isteğe bağlı (PostgreSQL için) | https://www.docker.com |
| Rust (stable) + C++ Build Tools | isteğe bağlı (masaüstü uygulaması için) | https://rustup.rs |

> .NET 10 yerine yalnızca .NET 8 kuruluysa: `backend/README.md` → ".NET 8'e düşürme" bölümüne bakın.

### 2. Kurulum (bir kez)
`scripts\1_kurulum.bat` dosyasına çift tıklayın. Python sanal ortamını kurar, paketleri indirir.
(İlk kurulum torch/ultralytics nedeniyle birkaç dakika sürebilir.)

### 3. Çalıştırma
`scripts\2_baslat.bat` → dört pencere açılır ve tarayıcıda http://localhost:5173 açılır.

| Servis | Adres |
|---|---|
| Web arayüzü | http://localhost:5173 |
| Backend + Swagger | http://localhost:5080/swagger |
| Görüntü servisi + dokümantasyon | http://localhost:8000/docs |
| Doluluk tahmin servisi (Konu 1) | http://localhost:8100/docs |

### 4. Giriş bilgileri
| Rol | E-posta | Parola |
|---|---|---|
| Yönetici | admin@otopark.local | Admin123! |
| Operatör | operator@otopark.local | Operator123! |
| Sürücü | surucu@otopark.local | Surucu123! |

### 5. Kamerasız demo
Ayrıntılı adımlar: **[docs/DEMO_TEST_REHBERI.md](docs/DEMO_TEST_REHBERI.md)** (demo videoları, slot çizimi, doğrulamalı senaryo).

- `scripts\6_demo_baslat.bat` → sentetik videolarla demo kameraları (gerçek YOLO + OCR, doluluk ve harita).
- `scripts\7_demo_senaryo.bat` → adım adım, doğrulamalı uçtan uca senaryo (26 kontrol).
- `scripts\3_simulator.bat` → sahte giriş/çıkış ve doluluk olayları üretir; operatör ekranı canlı akar,
  düşük güvenli okumalar Onay Kuyruğu'na düşer.
- Yönetici › Panel › **Demo verisi üret** → son 30 güne ait örnek veriler (raporlar dolu görünür).
- Operatör › **Kamera Testi** → bir araç fotoğrafı yükleyip plaka okumayı canlı deneyin.

Test kartı (sandbox): `5528 7900 0000 0008`, SKT 12/30, CVC 123.

### 6. Masaüstü uygulaması (Tauri)
Görevli ve yönetici ekranları, web arayüzüyle aynı React koduyla Tauri masaüstü uygulamasında da çalışır
(güvenli oturum deposu, bildirim, dosya kaydetme, fiş yazıcı, kayıtlı hızlı giriş).

- `scripts\8_masaustu_baslat.bat` → backend, görüntü servisi ve masaüstü uygulaması (geliştirme modu, yerel API).
- `scripts\9_bulut_test_baslat.bat` → ortak bulut API'siyle web arayüzü (5174) ve masaüstü.
- `scripts\11_masaustu_testler.bat` → Rust ve masaüstü testleri.

Ayrıntılar: **[docs/desktop.md](docs/desktop.md)** · geliştirici notları: [desktop/README.md](desktop/README.md).

## Yeni bilgisayarda kurulum (ekip üyeleri için)

Projeyi kendi bilgisayarınızda ilk kez çalıştıracaksanız bu adımları sırayla izleyin.
Her bilgisayarda **bir kez** yapılır; sonra yalnızca `2_baslat.bat` yeterli.

### Adım 1 — Programları kurun
Python 3.10–3.12, Node.js 22 LTS ve .NET 10 SDK (linkler yukarıdaki "Gerekenler" tablosunda).
Kurduktan sonra açık terminalleri kapatıp yeniden açın.

### Adım 2 — Repoyu klonlayın
GitHub Desktop'ta *File › Clone repository* → `Berkay-ozturk2/OtoparkSistemi`, ya da:
```
git clone https://github.com/Berkay-ozturk2/OtoparkSistemi.git
cd OtoparkSistemi
git checkout main
```

### Adım 3 — `scripts\1_kurulum.bat` dosyasına çift tıklayın
Bu betik her şeyi kendisi yapar:
- Python sanal ortamlarını (`vision-service\.venv`, `forecast-service\.venv`) kurar ve paketleri indirir (ilk seferde birkaç dakika sürer),
- `vision-service\.env` dosyasını `.env.example`'dan **otomatik oluşturur** — içine bir şey yazmanız gerekmez,
- backend paketlerini (`dotnet restore`) ve arayüz paketlerini (`npm install`) indirir.

### Adım 4 — 3D araç modellerini üretin (polycars)
Bu modeller lisans gereği repoda **yoktur**; her bilgisayarda üretilir. Atlanırsa uygulama çalışır,
ancak **3D tanıtım sayfası açılmaz** ve krokide araç görselleri çıkmaz.
1. `polycars.zip` dosyasını Berkay'dan **özelden** isteyin ve Masaüstüne `polycars` klasörü olarak çıkarın.
   Klasörün içinde doğrudan `Beatall.fbx`, `cone.fbx` gibi dosyalar ve `Exports` klasörü görünmeli
   (`polycars\polycars\...` gibi iç içe çıktıysa içteki klasörü kullanın).
   Lisans gereği zip'i veya içindeki dosyaları GitHub'a, grup sohbetine ya da herkese açık bir yere koymayın.
2. `frontend` klasöründe çalıştırın:
   ```
   node scripts/convert-polycars.mjs "C:\Users\<kullanici-adiniz>\Desktop\polycars"
   ```
   Çıktı `frontend\public\models\polycars\` altına yazılır (bu klasör `.gitignore`'dadır, commitlemeyin).

### Adım 4b — Ana sayfa 3D vitrini (isteğe bağlı)
Ana sayfanın üstündeki karanlık otopark + spor araba sahnesi iki model dosyası kullanır. Bunlar da
lisans gereği repoda **yoktur**; yoksa vitrin düz koyu arka planla açılır, başka bir şey bozulmaz.
1. `garage.glb` ve `hero-car-svj.glb` dosyalarını Berkay'dan **özelden** isteyin.
2. `frontend\public\models\hero\` klasörüne koyun (klasör `.gitignore`'da, commitlemeyin).

Kaynaklar: garaj — [Basement Parking Garage Environment Underground](https://sketchfab.com/3d-models/basement-parking-garage-environment-underground-1ce0cc998a654a408d25832ab620a5d1),
PolyNeast (Sketchfab Standard lisansı); araba — [Lamborghini Aventador LP 770-4 SVJ](https://sketchfab.com/3d-models/lamborghini-aventador-lp-770-4-svj-71460dcc354045ddb1e7a8670678ffca),
amogusstrikesback2 (CC BY 4.0, atıf vitrinin sağ alt köşesinde). Dosyalar web için küçültüldü
(dokular en fazla 1024 px, arabanın hasar parçaları çıkarıldı): ~24 MB + 4 MB → ~6,6 MB + 3,3 MB.

### Adım 5 — Çalıştırın
`scripts\2_baslat.bat` → dört pencere açılır, birkaç saniye sonra tarayıcıda http://localhost:5173 açılır.
Giriş bilgileri yukarıdaki tabloda.

**Sunum için** `scripts\12_sunum_baslat.bat` kullanın: aynı servisler açılır, arayüz derlenmiş (hızlı) sürümle gelir;
geliştirici simgesi, hızlı giriş kutusu ve demo verisi düğmesi görünmez. Önce açık SharkPark pencerelerini kapatın.

Aynı programları ekibin ortak bulut veritabanıyla (Render + Neon) çalıştırmak için `scripts\9_bulut_test_baslat.bat`
kullanın. Tek fark veritabanıdır; betik bulut API'nin yereldeki kodla aynı sürümde olup olmadığını da denetler.
Ayrıntılar: [docs/BULUT.md](docs/BULUT.md).

Kendiliğinden oluşan dosyalar (bir şey yapmanız gerekmez):
- `otopark.db` — backend ilk açılışta veritabanını ve örnek kullanıcıları oluşturur.
- `yolov8n.pt` — görüntü servisi ilk açılışta bu modeli internetten indirir.
- `forecast-service\.venv` ve `forecast-service\models\` — tahmin servisi ortamı yoksa ilk açılışta kurulur (1–2 dk),
  model yoksa birkaç saniyede kendi başlangıç modelini eğitir. Servis kapalı kalsa da sistem çalışır.

### Her `git pull` sonrası
Başkası yeni bir paket eklemiş olabilir. Pull'dan sonra hata alırsanız `scripts\1_kurulum.bat`'ı
yeniden çalıştırın (zaten kurulu olanları atlar) ya da yalnızca arayüz için `frontend` klasöründe `npm install`.

### Sık karşılaşılan hatalar
| Hata | Çözüm |
|---|---|
| `Failed to resolve import "motion/react"` (veya başka bir paket adı) | Paket kurulmamış: `frontend` klasöründe `npm install`, sonra `npm run dev` |
| Paket kurulduğu hâlde aynı hata | Vite önbelleği: `npm run dev -- --force` |
| `Python bulunamadı` | Python 3.10–3.12 kurun; Windows Store'daki sahte "python" kısayolu çalışmaz |
| `.NET SDK bulunamadı` | .NET 10 SDK kurun (yalnızca .NET 8 varsa `backend/README.md`'ye bakın) |
| 3D tanıtım sayfası boş / "polycars modelleri bulunamadı" | Adım 4'ü yapın |
| Port kullanımda (5080, 8000, 8100, 5173) | Önceki pencereleri kapatın ve `2_baslat.bat`'ı yeniden çalıştırın |

**Commitlemeyin:** `.env`, `otopark.db`, `node_modules`, `.venv`, `frontend/public/models/polycars/`, `frontend/public/models/hero/`.
Bunlar `.gitignore`'da; GitHub Desktop'ta görünürlerse işaretlerini kaldırın.

## Kameraları bağlama

1. `vision-service/config/cameras.yaml` içinde kaynakları yazın (webcam `0`, RTSP adresi veya video dosyası)
   ve `enabled: true` yapın.
2. Doluluk kamerası için cepleri çizin: `python tools/slot_editor.py --image kare.jpg` → `config/slots.json`.
3. Ajanlar servis açılınca başlar; Operatör › Kamera Testi'nden başlatılıp durdurulabilir.

## Veritabanı

Varsayılan: **SQLite** (`backend/src/OtoparkSistemi.Api/otopark.db`, kurulum gerektirmez).
PostgreSQL 17'ye geçmek için: `scripts\postgresql_baslat.bat`, ardından `appsettings.json` içinde
`"Database": { "Provider": "PostgreSQL" }`. Şema ve başlangıç verileri ilk açılışta otomatik oluşur.

## Model eğitimi

`training/README.md`: Roboflow'daki Türk plakası veri setleri (plaka tespiti: guler-kandeger/plate-detection-vh2rk,
karakter okuma: metehan-yasar/plaka-cript) ile YOLOv8n eğitimi, Colab defteri, ONNX dışa aktarımı ve
B1 başarı ölçütü (plaka okuma doğruluğu ≥ %90) için `degerlendir.py`.
Servisin kullandığı plaka modelleri (`plaka_bulucu.pt`, `karakter_modeli.pt`) ekibin PlakaTanimaSistemi projesinde
eğitilir; yeni sürümler aynı adlarla `vision-service/models/` içine konur. Telefonla kullanım: `vision-service/README.md`
→ "Telefon kamerası ile kullanım (Iriun Webcam)".

## Testler

```
cd vision-service && .venv\Scripts\activate && pytest
cd forecast-service && .venv\Scripts\activate && pytest
cd backend && dotnet test
cd frontend && npx vitest run
```

## Akıllı ulaşım (Konu 1)

Her otoparkın doluluğu 15 dakikada bir kaydedilir; ayrı bir tahmin servisi (gradient boosting) 15/30/60 dakika sonrasını
tahmin eder. **Yol Tarifi**, eski "en yakın boş otopark" yerine otoparkları mesafe, **varış anındaki** tahmini boş yer ve
ücrete göre sıralar ("Akıllı öneri"). **Akıllı Ulaşım** sayfası (`/akilli-ulasim`) doluluk tahmini grafiği, tipik gün profili,
model doğruluğu (iki basit yöntemle karşılaştırmalı) ve yönlendirmelerin **tahmini** CO₂ / yakıt etkisini varsayımları ve
kaynaklarıyla gösterir. Demo otoparklarının geçmişi **örnek veri** olarak işaretlidir; CO₂ değerleri ölçüm değil tahmindir.
Açık veri: `GET /api/open/occupancy`. Ayrıntı: [docs/AKILLI_ULASIM.md](docs/AKILLI_ULASIM.md).

## KVKK

Ham video ağ dışına çıkmaz; doluluk görüntüsü kaydedilmez; yalnızca plaka kırpıntısı onay için saklanır ve 7 günde silinir;
tamamlanmış oturum plakaları 30 gün sonra **gizli anahtarlı HMAC-SHA256** ile anonimleştirilir (anahtar depoda ve
veritabanında tutulmaz; `Privacy:Mode=Delete` ile plaka tamamen silinir); KVKK silme talebinde plaka rastgele belirteçle
silinir; denetim kayıtlarında ve görüntü servisi loglarında plaka maskelidir (`34 *** 23`); ödeme kartının yalnızca son
4 hanesi tutulur; web'de aydınlatma metni ve ilgili kişi başvuru formu bulunur.

Dışarı yayımlanan istatistik (`GET /api/open/entries/hourly`, otopark başına saatlik giriş sayısı) **diferansiyel
mahremiyet** ile korunur: korunan birim araç-gün, katkı sınırı k = 2, ayrık Laplace gürültüsü (ε = 1). Ayrıntı, TÜBİTAK
2026–2028 öncelikli konusu ile eşleme ve ε–hata deneyi: [docs/MAHREMIYET.md](docs/MAHREMIYET.md).

```powershell
# Kalıcı HMAC anahtarı (geliştirme): user-secrets'a bir kez yazılır (1_kurulum.bat ve 12_sunum_baslat.bat da çağırır)
scripts\hmac_anahtari.bat
# ε–hata deneyi
pip install -r analytics\requirements.txt
python analytics\dp_deney.py --sentetik
```

## Lisans notları

Doluluk verisi: İBB İSPARK açık verisi (İBB Açık Veri Lisansı), İzmir açık veri portalı, UCI "Parking Birmingham" (CC BY 4.0);
toplanan veri repoya eklenmez.

Ultralytics YOLOv8 **AGPL-3.0**; plaka tespit modeli (Semihocakli/turkish-plate-recognition) **Apache-2.0**;
referans ANPR yaklaşımı computervisioneng/automatic-number-plate-recognition-python-yolov8 (AGPL-3.0).

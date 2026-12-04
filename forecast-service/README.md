# forecast-service — Doluluk tahmin servisi (Konu 1)

FastAPI ile yazılmış, görüntü işleme servisinden **ayrı** ve **durumsuz** bir servis. Backend her istekte otoparkın son
8 günlük 15 dakikalık doluluk geçmişini gönderir; servis 15/30/60 dk (ve aradaki dakikalar) için doluluk oranı ve %80
tahmin aralığı döndürür. Yöntem ve sonuçlar: [docs/AKILLI_ULASIM.md](../docs/AKILLI_ULASIM.md). Sözleşme: API_SOZLESMESI §16.4.

## Çalıştırma

En kolayı: `scripts\2_baslat.bat` (ayrı pencerede açar). Elle:

```powershell
scripts\tahmin_servisi.bat          # sanal ortam yoksa kurar, sonra açar
# ya da
cd forecast-service
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --port 8100
```

- Belgeler: http://localhost:8100/docs · durum: `GET /health` · model bilgisi: `GET /model`
- `models/tahmin_modeli.joblib` yoksa servis açılışta **sentetik veriyle** birkaç saniyede başlangıç modeli eğitir
  (`FORECAST_AUTO_TRAIN=true`). Eğitim sürerken temel yöntem (geçen hafta / son değer) kullanılır.
- Servis kapalıysa backend çalışmaya devam eder; tahminler `method: "anlik"` (anlık boş yer) olarak döner.

## Gerçek veriyle model

```powershell
python analytics\egit_tahmin.py --birmingham indirilenler\dataset.csv
python analytics\egit_tahmin.py --toplanan "analytics/veri/doluluk_*.csv"
python analytics\egit_tahmin.py --db backend\src\OtoparkSistemi.Api\otopark.db --ornek-haric
```

Model `models/` klasörüne yazılır; servisi yeniden başlatın. Rapor `analytics/cikti/tahmin_rapor.md`.

## Ayarlar (`.env`, örnek: `.env.example`)

| Değişken | Açıklama | Varsayılan |
|---|---|---|
| `FORECAST_MODEL_DIR` | Model klasörü | `models` |
| `FORECAST_AUTO_TRAIN` | Model yoksa sentetik başlangıç modeli eğit | `true` |
| `FORECAST_UTC_OFFSET_MINUTES` | Yerel saat farkı (özellikler yerel saate göre) | `180` |
| `CORS_ORIGINS` | İzin verilen kökenler | `http://localhost:5173` |
| `LOG_LEVEL` | Günlük düzeyi | `INFO` |

## Kod

| Dosya | İçerik |
|---|---|
| `app/features.py` | 15 dk ızgara, özellikler (saat, gün, tatil, kapasite, son değerler, geçen hafta), temel yöntemler |
| `app/model.py` | Eğitim (zamana göre bölme, kalibrasyon, MAE karşılaştırması), tahmin, kaydet/yükle |
| `app/synthetic.py` | Sentetik doluluk üretici (başlangıç modeli ve testler) |
| `app/main.py` | FastAPI uç noktaları |
| `tests/` | `python -m pytest` |

Kimlik doğrulama yoktur; servis yalnızca yerel ağda (backend'in yanında) açılmalıdır. Plaka veya kişisel veri işlemez.

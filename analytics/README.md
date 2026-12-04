# analytics/

Ölçüm ve deney betikleri. Backend'den bağımsız çalışır, gerçek otopark gerekmez.

| Betik | Konu |
|---|---|
| `dp_deney.py` | Konu 3: diferansiyel mahremiyet ε – hata deneyi |
| `veri_topla.py` | Konu 1: İSPARK / İzmir açık veri doluluk toplayıcı (15 dk) |
| `egit_tahmin.py` | Konu 1: doluluk tahmin modeli eğitimi ve temel yöntemlerle karşılaştırma |

## dp_deney.py — Konu 3: ε – hata deneyi

Backend'in (`DpReleaseService`) yaptığı diferansiyel mahremiyetli yayını farklı ε ve k değerleri için tekrar
tekrar üretir. Ölçtükleri:

- hücre başına gürültü hatası (MAE, RMSE) ve kuramsal MAE,
- katkı sınırının yanlılığı (atılan giriş oranı),
- günlük, haftalık ve 4 haftalık toplamlarda göreli hata,
- tahmin etkisi: "geçen haftanın aynı saati" tahmininde gürültülü geçmiş kullanılınca MAE artışı,
- hücre başına örnekleme süresi.

```powershell
pip install -r analytics\requirements.txt

# Sahte veriyle (DemoDataService benzeri; gerçek plaka yok)
python analytics\dp_deney.py --sentetik

# Yerel veritabanından (önce yönetici panelinden "Demo verisi üret")
python analytics\dp_deney.py --db backend\src\OtoparkSistemi.Api\otopark.db --opendp-zorunlu

# Seçenekler
python analytics\dp_deney.py --sentetik --epsilon 0.1 0.5 1 2 5 --k 1 2 3 5 --k-secili 2 --tekrar 30
```

Çıktılar `analytics/cikti/` altına yazılır (git'e girmez):

| Dosya | İçerik |
|---|---|
| `dp_epsilon_hata.csv` | Her (ε, k) için tüm ölçümler |
| `dp_epsilon_hata.png` | ε – hata ve tahmin etkisi grafiği (`--k-secili`) |
| `dp_ozet.json` | Veri özeti, gürültü kaynağı ve sonuçlar |

Gürültü **OpenDP** ile üretilir (`dp.m.then_laplace`, tamsayı alan = ayrık Laplace). Betik, harcanan ε değerini
`meas.map(d_in=k)` ile denetler. OpenDP kurulu değilse aynı dağılımı veren yedek örnekleyiciye geçer ve bunu
çıktıda açıkça yazar. Rapordaki sayılar `--opendp-zorunlu` ile üretilmelidir.

Veritabanı salt okunur açılır. Plakalar yalnızca bellekte, "aynı aracın günlük giriş sırası" için kullanılır;
hiçbir çıktıya yazılmaz. Yoldan geçen yabancı araçların plakalarını veri setine koymayın.

Sonuçlar ve ε seçiminin gerekçesi: [docs/MAHREMIYET.md](../docs/MAHREMIYET.md).

## veri_topla.py — Konu 1: açık veri doluluk toplayıcı

İSPARK (`api.ibb.gov.tr/ispark/Park`) ve İzmir otopark servislerini 15 dakikada bir okur; her otopark için kaynak, kimlik,
ad, zaman, kapasite ve boş sayısını `analytics/veri/doluluk_YYYY-MM.csv` dosyasına ekler (git'e girmez). Canlı servisler
geçmiş vermediği için sürekli açık bir bilgisayarda çalışmalıdır; iki aralık boyunca okuma olmazsa `EKSİK KAYIT` uyarısı yazar.

```powershell
python analytics\veri_topla.py                          # sürekli, 15 dk
python analytics\veri_topla.py --bir-kez --ham-kaydet   # tek okuma + ham JSON (alan adlarını doğrulayın)
python analytics\veri_topla.py --kaynak ispark --aralik 10
```

Veri otopark düzeyinde sayılardır; plaka veya kişisel veri yoktur. Lisanslar: İBB Açık Veri Lisansı, İzmir açık veri portalı.

## egit_tahmin.py — Konu 1: doluluk tahmin modeli

Gradient boosting (ufuk başına bir model: 15, 30, 60 dk) eğitir ve "son değer" ile "geçen haftanın aynı saati" yöntemleriyle
karşılaştırır. Test verisi her zaman eğitim verisinden sonraki tarihlerdir. Başarı ölçütü: 30 dk MAE iki yöntemden de düşük.

```powershell
python analytics\egit_tahmin.py --birmingham indirilenler\dataset.csv     # UCI Parking Birmingham (CC BY 4.0)
python analytics\egit_tahmin.py --toplanan "analytics/veri/doluluk_*.csv" --kaynak-filtre ispark
python analytics\egit_tahmin.py --db backend\src\OtoparkSistemi.Api\otopark.db --ornek-haric
python analytics\egit_tahmin.py --sentetik --kaydetme                      # yalnızca deneme
```

Model `forecast-service/models/` klasörüne, rapor `analytics/cikti/tahmin_rapor.json` ve `tahmin_rapor.md` dosyalarına yazılır.
Ayrıntı: [docs/AKILLI_ULASIM.md](../docs/AKILLI_ULASIM.md).

# analytics/

Ölçüm ve deney betikleri. Backend'den bağımsız çalışır, gerçek otopark gerekmez.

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

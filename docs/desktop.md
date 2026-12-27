# Otopark Sistemi masaüstü uygulaması

Masaüstü uygulaması, web arayüzünü (React, `frontend/`) Tauri v2 kabuğunda açar. Görevli (`Operator`) ve yönetici
(`Admin`) hesaplarıyla kullanılır; yönetici görevli ekranlarına da erişir. Ekranlar ve API web arayüzüyle aynıdır;
masaüstüne özgü yetenekler (güvenli oturum deposu, yerel bildirim ve ses, dosya kaydetme penceresi, fiş yazıcı,
bariyer, kayıtlı hızlı giriş, tepsi ve kısayollar) Rust kabuğundan bir köprüyle gelir. Web tarayıcısında bu
yetenekler gizlenir veya web karşılığına düşer.

Geliştirici ayrıntıları: [desktop/README.md](../desktop/README.md) · olaylar ve kısayollar: [desktop/EVENTS.md](../desktop/EVENTS.md) ·
API notları: [desktop-api-notes.md](desktop-api-notes.md)

## Kurulum

1. GitHub Releases'teki taslak sürümden Windows kurulum dosyasını (`.exe` NSIS ya da `.msi`) indirip çalıştırın.
   Linux için AppImage paketi vardır. Windows'ta Microsoft Edge WebView2 Runtime gerekir (Windows 10/11'de genellikle kuruludur).
2. Uygulamayı açın. Giriş ekranındaki **Sunucu ayarları** bağlantısından API ve görüntü servisi adreslerini girin,
   **Bağlantıyı test et** ile doğrulayıp **Kaydet**'e basın. Hazır bağlantılar: yerel (`http://localhost:5080`,
   `http://localhost:8000`) ve ortak bulut test API'si.
3. Görevli veya yönetici hesabınızla giriş yapın.

Sunucu ayarı Windows'ta `%APPDATA%\com.sharkpark.operator\server.json` dosyasında tutulur. API adresi değişince
uygulama yeniden yüklenir ve oturum yeni sunucu için yeniden açılır.

## Oturum ve hızlı giriş

- Oturum anahtarı (JWT) işletim sisteminin güvenli deposunda (Windows Kimlik Bilgisi Yöneticisi) sunucu adresine
  bağlı olarak saklanır; dosyaya yazılmaz. Süresi dolunca uygulama yeniden giriş ister.
- **Kayıtlı hızlı giriş:** giriş formunda *Bu bilgisayarda hızlı giriş için kaydet* seçilirse, giriş başarılı olduğunda
  ve hesap görevli ya da yöneticiyse parola aynı güvenli depoya `sunucu|e-posta` anahtarıyla kaydedilir. Sonraki
  açılışlarda giriş ekranındaki kartla giriş yapılır. Giriş isteğini Rust kabuğu atar; parola web arayüzüne geri
  dönmez. Kayıtlı parola artık geçmiyorsa uygulama sorar ve onaylanırsa kaydı siler. Her kartta **Kaydı sil**
  düğmesi vardır. Sunucu başına en çok 10 hesap kaydedilir. Web tarayıcısında bu seçenek yoktur.
- **Hızlı test girişi** kartları yalnızca geliştirme modunda (`npm run dev`, `npm run tauri dev`) görünür; üretim
  derlemesinde ve kurulum paketinde yoktur. Parolalar `frontend/.env.development.local` dosyasından okunur
  (git dışında; şablon: `frontend/dev-quick-login.example`). `npm run check:dist-secrets` derleme çıktısında test
  hesabı veya parola kalmadığını doğrular; CI ve sürüm iş akışında zorunludur.

## Ekranlar

| Ekran | Rota | Kullanım |
|---|---|---|
| Giriş | `/giris` | Görevli veya yönetici girişi, kayıtlı hızlı giriş, sunucu ayarları bağlantısı |
| Sunucu Ayarları | `/sunucu-ayarlari` | API ve görüntü servisi adresleri, hazır bağlantılar, bağlantı testi (yalnızca masaüstü) |
| Canlı İzleme | `/operator` | Kroki, doluluk, bariyerler, ihlaller ve giriş-çıkış olayları; krokide son güncelleme saati |
| Canlı Operasyon | `/operator/canli-operasyon` | Seçili otoparkın kamerası ve son okuması, hızlı plaka arama, kompakt onay kuyruğu, kroki |
| Onay Kuyruğu | `/operator/onay-kuyrugu` | Düşük güvenli okumayı düzeltip onaylayın veya reddedin; plakayı Manuel Geçiş'e aktarın |
| Aktif Araçlar | `/operator/aktif-araclar` | İçerideki araçlar, gişede nakit ödeme, manuel çıkış; masaüstünde **Fiş Yazdır** |
| Rezervasyonlar | `/operator/rezervasyonlar` | Bugünkü, yaklaşan ve geçmiş rezervasyonlar, plaka araması; yalnızca bilgi, onay ve iptal yoktur |
| Manuel Geçiş | `/operator/manuel-gecis` | Plaka ile giriş/çıkış. `?lot=&plate=&gate=` yalnızca formu doldurur, göndermez |
| İhlaller | `/operator/ihlaller` | Engelli yeri ihlalleri |
| Canlı Kamera | `/operator/kamera` | Kamera seçimi, canlı MJPEG akışı, son okumalar, bariyer paneli (masaüstünde el ile açma) |
| Kamera Testi / Ajan Ofisi | `/operator/kamera-testi`, `/operator/ajan-ofisi` | Görüntü servisi ajanlarını deneme ve yönetme |
| Yönetim Paneli | `/yonetim` | Doluluk, günlük özetler ve uyarılar |
| Otoparklar ve Kroki | `/yonetim/otoparklar` | Otopark bilgileri, cep türü ve kullanım durumu |
| Tarifeler ve Ayarlar | `/yonetim/tarifeler` | Süre dilimleri, ücret ayarları ve değişiklik geçmişi |
| Kullanıcılar | `/yonetim/kullanicilar` | Personel hesapları; güçlü ilk parola üretimi ve tek seferlik gösterim |
| Terk Edilmiş Araçlar | `/yonetim/terk-edilmis` | Süre sınırını aşan araçlar ve eşik ayarı |
| Doluluk / Gelir Raporu | `/yonetim/raporlar/doluluk`, `/yonetim/raporlar/gelir` | Tarih aralığı ve otopark seçimi; CSV ve PDF dışa aktarma |
| Denetim Kayıtları | `/yonetim/denetim-kayitlari` | İşlem kayıtları ve CSV |
| KVKK Talepleri | `/yonetim/kvkk-talepleri` | Talep durumu ve sonuç notu; plakalı silme talebinde geri alınamaz anonimleştirme onayı |
| Veri Mahremiyeti | `/yonetim/veri-mahremiyeti` | Anonimleştirme durumu, eski özetlerin temizlenmesi, DP yayını ve açık veri önizlemesi/CSV ([MAHREMIYET.md](MAHREMIYET.md)) |

Anonimleştirilmiş plakalar (`HMAC:`, `ANON:` veya eski `HASH:` önekli değerler) plaka rozetlerinde **Anonim** olarak
görünür; belirteç ekranda gösterilmez.

CSV ve PDF dışa aktarımı masaüstünde yerel **Kaydet** penceresini açar; hedef konumu kullanıcı seçer. Web'de dosya
tarayıcı üzerinden indirilir. PDF, React tarafında üretilir (jsPDF, gömülü Türkçe font; yalnızca ihtiyaç anında yüklenir).

## Geliştirme, test ve dağıtım

Depo kökünden:

```powershell
scripts\1_kurulum.bat            # bir kez: Python, .NET, frontend, desktop npm ve Rust paketleri
scripts\8_masaustu_baslat.bat    # backend + görüntü servisi + "npm run tauri dev" (yerel sunucu)
scripts\9_bulut_test_baslat.bat  # görüntü servisi + tarayıcı arayüzü (5174) + masaüstü, ortak bulut API'siyle
scripts\11_masaustu_testler.bat  # cargo test --locked + desktop ci testleri + frontend testleri
```

Elle:

```powershell
npm --prefix frontend ci
npm --prefix desktop ci
cd desktop
npm run tauri dev                 # geliştirme (arayüz 5173)
npm run tauri build               # kurulum paketleri: src-tauri\target\release\bundle\
cd src-tauri
cargo test --locked
cargo clippy --all-targets --locked
```

GitHub Actions `ci.yml` iş akışı Tauri Rust denetimini ve testlerini Windows'ta, frontend derlemesini (web ve
masaüstü hedefi, ardından `check:dist-secrets`) ve testlerini çalıştırır. `v*` etiketi gönderildiğinde
`desktop-release.yml` Windows (NSIS, MSI) ve Linux (AppImage) paketlerini sürüm taslağına yükler.

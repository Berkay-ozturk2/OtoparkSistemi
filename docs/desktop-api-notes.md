# Masaüstü API entegrasyonu

Masaüstü uygulaması (Tauri + React) web arayüzüyle aynı kodu ve aynı backend'i kullanır; kendi veritabanı yoktur.
API sözleşmesi: [API_SOZLESMESI.md](API_SOZLESMESI.md). Masaüstü için sözleşmede değişiklik yapılmamıştır.

## Bağlantı

- API ve görüntü servisi adresleri Rust kabuğunda doğrulanıp `server.json` dosyasında saklanır (uygulamadaki
  *Sunucu ayarları* ekranı ya da `scripts\masaustu_sunucu.ps1`). Varsayılanlar `http://localhost:5080` ve
  `http://localhost:8000`'dir. Paketli uygulama API'ye doğrudan bağlanır; geliştirmede arayüz Vite'tan (5173) yüklenir.
- CORS: backend `tauri://localhost`, `http://tauri.localhost` ve `https://tauri.localhost` kökenlerini kabul eder.
  Görüntü servisinin varsayılan `CORS_ORIGINS` listesi de bu kökenleri içerir. Geliştirmede (`tauri dev`) köken
  `http://localhost:5173`'tür; bulut API'ye geliştirme modunda bağlanırken bulut backend'in `Cors:Origins` ayarı bu
  kökeni içermelidir.

## Oturum

Giriş `POST /api/auth/login` (`{ email, password }` → `{ token, user }`) ile yapılır; sunucu oturumu çerez kullanmaz,
belirteç yanıt gövdesindedir. Arayüz yenilenebilir oturum (`useRefreshToken`) istemez: belirtecin süresi dolunca
401 yanıtıyla oturum kapanır ve kullanıcı yeniden giriş yapar. Masaüstünde belirteç işletim sisteminin güvenli
deposunda (`secure_set_token`), sunucu adresine bağlı olarak saklanır.

Kayıtlı hızlı girişte (`quick_login_*` komutları) giriş isteğini Rust kabuğu aynı uç noktaya aynı gövdeyle atar ve
arayüze yalnızca sunucunun giriş yanıtını döndürür; arayüz bu yanıtı normal girişteki gibi açar. Parola güvenli
depoda `sunucu|e-posta` anahtarıyla tutulur ve yalnızca Rust tarafında saklanan etkin sunucuya gönderilir.

Canlı olaylar JWT ile `/hubs/parking` üzerinden alınır; kopan bağlantı yeniden denenir. Kamera önizlemesi görüntü
servisindeki `/agents/{id}/stream` adresinden `<img>` ile okunur; kareler kaydedilmez.

## Sözleşme sınırları ve masaüstü davranışı

| İşlev | Davranış |
|---|---|
| Plaka kuyruğunda ret | `POST /api/operator/review-queue/{id}/resolve` yalnızca `correctedPlate` ve `approve` alır; ret gerekçesi alanı yoktur. |
| Bariyer | Arayüz bariyeri `GateEvent` yayınlarına göre gösterir. Masaüstünde bariyer paneli yerel donanım köprüsünü (`open_gate`, `get_gate_status`; varsayılan mock) kullanır; el ile açma geçiş kaydı oluşturmaz, araç kaydı için Manuel Geçiş kullanılır. |
| Gişe ödemesi | Nakit tahsilat `POST /api/operator/sessions/{id}/cash-payment` ile yapılır. Sunucuda POS kaydı uç noktası yoktur. Masaüstünde ödeme ve çıkış sonrası fiş `print_receipt` ile yazdırılır. |
| Tarifeler | Dilimler ayrı ayrı yazılır. Değişiklik geçmişi denetim kayıtlarından (`/api/admin/audit-logs`, "Tarife …" ve "Sistem ayarları güncellendi") okunur. |
| Terk edilmiş araçlar | Liste `/api/admin/abandoned`, eşik `/api/admin/settings`. Görevliye bildirim ve oturumu doğrudan kapatma uç noktası yoktur. |
| Raporlar | Doluluk ve gelir raporları sunucudan alınır; CSV ve PDF arayüzde üretilir, masaüstünde `save_export_file` ile kaydedilir. |
| KVKK ve mahremiyet | `GET/PUT /api/admin/privacy-requests`, `/api/admin/privacy/*` ve herkese açık `/api/open/entries/hourly`. Çözülen silme talebindeki anonimleştirmeyi sunucu yürütür; `:` içeren plaka değerleri "Anonim" gösterilir. |

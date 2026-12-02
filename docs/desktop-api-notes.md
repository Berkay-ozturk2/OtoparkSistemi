# Masaüstü API entegrasyonu

D14’te [API sözleşmesi](API_SOZLESMESI.md), yerel sunucunun `/swagger/v1/swagger.json` belgesi ve SignalR yayınları karşılaştırıldı. Masaüstü, web uygulamasıyla aynı backend’i kullanır. Veritabanı bağlantısını backend yönetir.

## Bağlantı

Masaüstü uygulamasının yanındaki `appsettings.json` dosyasında `UseMock` varsayılan olarak `false` değerindedir. `ApiBaseUrl` varsayılanı `http://localhost:5080`, `VisionBaseUrl` varsayılanı `http://localhost:8000` adresidir. Örnek akış için `UseMock` değerini `true` yapın.

Giriş `POST /api/auth/login` üzerinden yapılır. Masaüstü, `Admin` ve `Operator` rollerine izin verir. Kalıcı oturum seçilirse JWT, Windows DPAPI ile mevcut Windows kullanıcısına bağlı olarak şifrelenir. Masaüstü, açık oturumu 15 saniyede bir `GET /api/auth/me` üzerinden kontrol eder. Sunucu oturumu reddederse, kullanıcı bulunamazsa veya rol değişirse giriş ekranı tekrar açılır.

Canlı olaylar JWT ile `/hubs/parking` üzerinden alınır. Sunucu personel hesabını `operators` grubuna ekler. Kopan bağlantı yeniden denenir ve üst çubuk bağlantı durumunu gösterir. Kamera önizlemesi görüntü servisindeki `/agents/{id}/stream` adresinden okunur. JPEG kareleri bellekte işlenir.

## Sözleşme farkları

| İşlev | Mevcut sözleşme ve masaüstü davranışı |
|---|---|
| Oturum yenileme ve istemci kanalı | Giriş sözleşmesi e-posta ve parola alır. Yenileme uç noktası bulunmadığı için JWT geçersiz olduğunda kullanıcı yeniden giriş yapar. `/api/auth/me` yanıtı rolü taşır, hesap etkinliği alanını taşımaz. |
| Plaka kuyruğunda ret | `POST /api/operator/review-queue/{id}/resolve` yalnızca `correctedPlate` ve `approve` alır. Ret gerekçesi alanı örnek modda gösterilir. |
| Bariyer | Yazılım bariyeri, sunucunun `GateEvent` yayınındaki `barrierState` alanını kullanır. Gerekçeli bağımsız bariyer açma örnek moddadır. Olay yükü görüntünün yakalanma zamanını taşımadığı için gerçek modda sunucu olayı ile masaüstüne ulaşma arasındaki süre gösterilir. |
| Gişe ödemesi | Sunucu nakit tahsilat uç noktası sağlar. Gişeden POS sonucu kaydı örnek modda kullanılabilir. |
| Son işlemler | `/api/operator/gate-events` geçiş olaylarını verir. Gerçek geçmişte ücret, ilgili park cebi ve işlemi yapan kişiye ait alanlar boş gösterilir. |
| Tarifeler | Tarife dilimleri ayrı ayrı yazılır. Toplu işlem ve geçerlilik tarihi desteği yoktur. Bir kaydetme yarıda kalırsa güncel tarifeleri tekrar yükleyin. Tarife geçmişi mevcut denetim kayıtlarından okunur. |
| Terk edilmiş araçlar | Liste `/api/admin/abandoned` ve eşik `/api/admin/settings` üzerinden yönetilir. Görevliye bildirim ve park oturumunu doğrudan kapatma için uç nokta bulunmadığından bu işlemler örnek modda çalışır. |
| Engelli cep ve KVKK | Cep türü `PUT /api/admin/slots/{id}` ile güncellenir. KVKK işlemleri `GET /api/admin/privacy-requests` ve `PUT /api/admin/privacy-requests/{id}` uç noktalarını kullanır. Çözülen silme taleplerindeki mevcut anonimleştirmeyi sunucu yürütür. |

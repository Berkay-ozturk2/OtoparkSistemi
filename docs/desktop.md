# Otopark Sistemi masaüstü uygulaması

Otopark Sistemi, Windows üzerinde görevli ve yönetici hesaplarıyla kullanılır. Yönetici, görevli ekranlarına da erişebilir.

## Kurulum

1. Windows x64 dağıtım arşivini bir klasöre çıkarın. Paketin içinde `OtoparkSistemi.Desktop.exe` ve `appsettings.json` bulunur.
2. API ve görüntü servisi adreslerini `appsettings.json` dosyasına yazın. Yerel servisleri çalıştırmak için [backend](../backend/README.md) ve [görüntü servisi](../vision-service/README.md) kılavuzlarına bakın.
3. `OtoparkSistemi.Desktop.exe` dosyasını açıp görevli veya yönetici hesabınızla giriş yapın.

Uygulama .NET çalışma zamanını içinde taşır. `Beni hatırla` seçilirse oturum anahtarı Windows kullanıcısına bağlı olarak şifrelenir. Oturumun süresi dolduğunda tekrar giriş yapın.

## Ayarlar

```json
{
  "ApiBaseUrl": "http://localhost:5080",
  "VisionBaseUrl": "http://localhost:8000",
  "UseMock": false
}
```

| Ayar | Kullanımı |
|---|---|
| `ApiBaseUrl` | Giriş, kroki ve işlemler için paylaşılan API adresi. SignalR bağlantısı aynı adresin `/hubs/parking` yolunu kullanır. |
| `VisionBaseUrl` | Canlı kamera önizlemesi için görüntü servisi adresi. |
| `UseMock` | `false` ile gerçek sunucuya bağlanır. `true` ile giriş ekranında gösterilen örnek hesaplar ve uygulama kapatılınca sıfırlanan örnek veriler kullanılır. |

Ayarları düzenledikten sonra uygulamayı yeniden başlatın. Üst çubuk canlı bağlantının durumunu gösterir. Sunucudaki işlev farkları [API entegrasyon notlarında](desktop-api-notes.md) listelenir.

## Ekranlar

Son sütundaki dosya adları ekran görüntüsü yer tutucularıdır.

| Ekran | Kullanım | Ekran görüntüsü yer tutucusu |
|---|---|---|
| Personel girişi | Görevli veya yönetici hesabıyla giriş yapın. | `personel-girisi.png` |
| Canlı Kamera | Kamerayı seçin, son okumaları ve ilgili yazılım bariyerinin durumunu izleyin. | `canli-kamera.png` |
| Onay Kuyruğu | Düşük güvenli okumayı seçin, gerekirse plakayı düzeltin ve onaylayın veya reddedin. | `onay-kuyrugu.png` |
| Canlı Kroki | Otoparkı ve katı seçin. Durumunu ve ayrıntılarını görmek için bir park cebine tıklayın. | `canli-kroki.png` |
| Manuel İşlem | Plaka ile araç arayın, giriş veya çıkış kaydedin, park cebi atayın veya gişede nakit tahsil edin. | `manuel-islem.png` |
| Son İşlemler | Geçiş geçmişini tarih, plaka ve işlem kaynağına göre filtreleyin. | `son-islemler.png` |
| Gösterge Paneli | Yönetici olarak doluluğu, günlük özetleri ve uyarıları izleyin. | `gosterge-paneli.png` |
| Tarifeler | Yönetici olarak süre dilimlerini düzenleyin ve kaydetmeden önce ücret önizlemesini kontrol edin. | `tarifeler.png` |
| Kullanıcılar | Yönetici olarak personel hesabı oluşturun, rolünü ve hesap durumunu yönetin. | `kullanicilar.png` |
| Raporlar | Yönetici olarak tarih aralığı seçin ve gelir ile doluluk raporlarını PDF veya CSV olarak alın. | `raporlar.png` |
| Terk Edilmiş Araçlar | Yönetici olarak park süresi sınırını ayarlayın ve süreyi aşan araçları listeleyin. | `terk-edilmis-araclar.png` |
| Otopark Yapısı | Yönetici olarak bölge ve cepleri krokide önizleyin, cep türünü değiştirin. | `otopark-yapisi.png` |
| Denetim Logu | Yönetici olarak işlem kayıtlarını filtreleyin ve CSV dosyasına aktarın. | `denetim-logu.png` |
| KVKK Talepleri | Yönetici olarak talep durumunu güncelleyin ve sonuç notunu kaydedin. Silme talebi sonuçlanınca plaka her kayıtta farklı rastgele belirteçle silinir. | `kvkk-talepleri.png` |
| Veri Mahremiyeti | Yönetici olarak anonimleştirme durumunu (kip, HMAC anahtarı, eski özetler) izleyin, eski anahtarsız özetleri temizleyin, bekleyen diferansiyel mahremiyet yayınlarını üretin ve herkese açık gürültülü saatlik veriyi önizleyip CSV olarak alın. Ayrıntı: [MAHREMIYET.md](MAHREMIYET.md). | `veri-mahremiyeti.png` |

Anonimleştirilmiş plakalar (`HMAC:`, `ANON:` veya eski `HASH:` önekli değerler) Son İşlemler ve Canlı Kamera listelerinde **Anonim** olarak görünür; belirteç ekranda gösterilmez. Son İşlemler'de plaka filtresine `anonim` yazarak bu kayıtları listeleyebilirsiniz.

## Derleme, test ve dağıtım

Depo kökünde Windows ve .NET 10 SDK ile çalıştırın.

```powershell
dotnet build desktop/OtoparkSistemi.Desktop.sln -c Release
dotnet test desktop/OtoparkSistemi.Desktop.Tests/OtoparkSistemi.Desktop.Tests.csproj -c Release --no-build
dotnet publish desktop/OtoparkSistemi.Desktop/OtoparkSistemi.Desktop.csproj -c Release -r win-x64 --self-contained -p:PublishSingleFile=true -p:DebugType=embedded
```

Yayın çıktısı uygulama projesinin `bin/Release/net10.0-windows10.0.19041.0/win-x64/publish/` klasöründedir. Dağıtım için yürütülebilir dosyayı ve yanındaki `appsettings.json` dosyasını birlikte arşivleyin. Uygulama sürümü proje dosyasındaki `Version` alanından gelir.

GitHub Actions masaüstü CI işi, masaüstü değişikliklerinde Windows üzerinde Release derlemesini ve testleri çalıştırır. [CI tanımı](../.github/workflows/ci.yml)

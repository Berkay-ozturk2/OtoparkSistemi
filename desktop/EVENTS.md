# Masaüstü operatör olayları

Tauri ana pencereyi öne alır ve aşağıdaki DOM olaylarını `window` üzerinde yayımlar. Olaylar veri taşımaz. React bileşenleri `useEffect` içinde abone olup bileşen kaldırıldığında dinleyiciyi temizleyebilir.

| Tetikleyici | Olay | Web tarafındaki kullanım |
|---|---|---|
| F1 | `sharkpark:shortcut:manual-gate` | Manuel geçiş ekranını açın. Araç geçişi veya bariyer komutu mevcut yetki ve onay akışından geçer. |
| Ctrl+K veya macOS’ta Cmd+K | `sharkpark:shortcut:plate-search` | Plaka aramayı açın ve giriş alanına odaklanın. |
| Tepside Canlı İzleme | `sharkpark:shortcut:live-monitoring` | Mevcut operatör canlı izleme rotasına gidin. |

```jsx
useEffect(() => {
  window.addEventListener('sharkpark:shortcut:plate-search', openPlateSearch);
  return () => {
    window.removeEventListener('sharkpark:shortcut:plate-search', openPlateSearch);
  };
}, [openPlateSearch]);
```

F11 ve tepsideki **Kiosk Modu Aç/Kapat**, pencerenin tam ekran durumunu Tauri tarafında değiştirir. **Çıkış** uygulamayı sonlandırır. **Kapatınca tepsiye küçült** seçimi açılışta etkindir ve o çalışma oturumu boyunca değiştirilebilir. **Oturum açıldığında başlat** seçimi işletim sisteminde kaydedilir. Tepsi kullanılamıyorsa pencere normal şekilde kapanır.

Web iş akışları bildirim için köprüdeki `notify({ title, body, level })`, ses için `playAlertSound(type)` metodunu kullanabilir. Bekleyen plaka onayı için `warning`, ihlal için `error` seviyesi kullanın. Yerel bildirim pencere gizliyken de gönderilir. İşletim sisteminin bildirim ayarları görünürlüğü belirler. Ses tarayıcı etkileşimi gerektirmez. Linux’ta ses için ALSA geliştirme paketleri, tepsi ve global kısayollar için uyumlu masaüstü oturumu gerekir. Global kısayol başka bir uygulama tarafından ayrılmışsa kayıt başarısız olabilir.

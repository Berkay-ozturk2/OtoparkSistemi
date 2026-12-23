# Masaüstü kuralları (Tauri v2)

Yollar depo köküne göredir. Arayüz `frontend/` altındadır; platform köprüsü kuralları `frontend/AGENTS.md` §6'dadır. Ayrıntılar: `docs/desktop.md`, `desktop/README.md`.

- Masaüstünde yalnızca `Operator` (Görevli) ve `Admin` (Yönetici) oturum açar.
- Yeni Tauri komutu `desktop/src-tauri/` altındaki üç yere birlikte eklenir: `src/main.rs` içindeki `generate_handler!`, `build.rs` içindeki `AppManifest::commands` ve `capabilities/default.json` izinleri.
- Rust tarafı yalnızca doğrulanmış `server.json` adreslerine istek atar.
- Oturum `/api/auth/login` ve JWT ile açılır; belirteç işletim sisteminin güvenli deposunda (`keyring`) tutulur, `localStorage` veya dosyaya yazılmaz. Kayıtlı hızlı giriş parolası da yalnızca `keyring` içinde, `sunucu|e-posta` anahtarıyla saklanır.
- Kamera önizlemesi `/agents/{id}/stream` üzerinden okunur, kareler dosyaya yazılmaz.
- Bariyer ve yazıcı donanım köprüsü varsayılan olarak mock'tur; mock eylemleri gerçek işlem gibi gösterilmez.
- İş bitmeden çalıştırılacak denetimler kök `AGENTS.md`'deki Doğrulama tablosundadır.

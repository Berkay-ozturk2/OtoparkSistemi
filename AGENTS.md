# OtoparkSistemi çalışma kuralları

Bu dosya tüm kod ajanları için tek kaynaktır; `CLAUDE.md` dosyaları yalnızca yanındaki `AGENTS.md`'yi içe aktarır. Alan kuralları alt klasörlerdedir. O alanda dosya oluşturmadan veya değiştirmeden önce ilgili dosya okunur:

- `frontend/AGENTS.md`: arayüz, tema, animasyon, Tailwind, platform köprüsü, testler
- `desktop/AGENTS.md`: Tauri kabuğu, oturum ve belirteç saklama, donanım köprüsü

## Mimari

- `backend/`: .NET API · `frontend/`: React (web ve masaüstünün ortak arayüzü) · `desktop/src-tauri/`: Tauri v2 Rust kabuğu · `vision-service/`, `forecast-service/`: Python servisleri
- Tek masaüstü mimarisi Tauri v2'dir. Ayrı bir masaüstü arayüzü yazılmaz; yeni ekranlar React'e eklenir ve web ile masaüstünde birlikte çalışır.
- Arayüzde **Otopark Sistemi** adı ve Türkçe kullanılır.
- API sözleşmesi `docs/API_SOZLESMESI.md`'dedir ve masaüstü için değiştirilmez. Yetki denetimi sunucudadır.
- Test hesapları ve parolaları üretim koduna girmez.

## Doğrulama

İş bitmeden, dokunulan alanın denetimleri hatasız geçmelidir:

| Alan | Komutlar |
| --- | --- |
| `frontend/` | `npm test`, `npm run typecheck`, `npm run lint`. Platform köprüsü, ortam/derleme ayarları, giriş veya test hesabı kodu ya da bağımlılıklar değiştiyse ayrıca `npm run build` ve `npm run build:desktop`; her iki derlemenin ardından ayrı ayrı `npm run check:dist-secrets` |
| `desktop/src-tauri/` | Windows'ta `cargo check --locked`, `cargo test --locked`, `cargo clippy --all-targets --locked` |
| `backend/` | `dotnet test` |
| `vision-service/`, `forecast-service/` | servisin kendi `.venv` ortamında `pytest` |

## graphify

This project has a knowledge graph at `graphify-out/` (overview: `GRAPH_REPORT.md`).

- For cross-file or architecture questions, `graphify query "<question>"`, `graphify path "<A>" "<B>"` and `graphify explain "<concept>"` are usually cheaper than wide searches. If `graphify` is not installed, search normally.
- After code changes, run `graphify update .` once at the end of the task. It rewrites `graph.json` whole, so a large diff there is expected.

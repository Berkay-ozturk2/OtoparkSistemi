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
| `frontend/` | `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run build:desktop`; her iki derlemenin ardından ayrı ayrı `npm run check:dist-secrets` |
| `desktop/src-tauri/` | Windows'ta `cargo check --locked`, `cargo test --locked`, `cargo clippy --all-targets --locked` |
| `backend/` | `dotnet test` |
| `vision-service/`, `forecast-service/` | servisin kendi `.venv` ortamında `pytest` |

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

- For a codebase question, run `graphify query "<question>"` before grepping or reading source files, and pass this rule to subagents that explore code. Use `graphify path "<A>" "<B>"` for relationships, `graphify explain "<concept>"` for one concept, and `graphify section "<heading>"` for text under a Markdown heading. Exact-text searches and files you already know can be opened directly.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when those commands do not surface enough context.
- After code changes, run `graphify update .` once at the end of the task (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

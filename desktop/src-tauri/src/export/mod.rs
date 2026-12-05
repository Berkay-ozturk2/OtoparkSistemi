//! Rapor dışa aktarma komutu (CSV / PDF).
//!
//! En az yetki: web arayüzüne dosya sistemi ya da kaydetme penceresi izni verilmez. Arayüz yalnızca
//! içeriği, türü ve önerilen adı gönderir; hedef yolu kullanıcı yerel kaydetme penceresinde seçer
//! ve dosyayı bu komut yazar. Yol hiçbir zaman arayüzden gelmez.

mod file;

use file::ExportKind;
use serde::Serialize;
use tauri::AppHandle;
use tauri_plugin_dialog::DialogExt;

#[derive(Debug, PartialEq, Eq, Serialize)]
#[serde(tag = "status", rename_all = "camelCase")]
pub enum SaveResult {
    Saved,
    Cancelled,
}

#[tauri::command]
pub async fn save_export_file(
    app: AppHandle,
    file_name: String,
    kind: String,
    bytes: Vec<u8>,
) -> Result<SaveResult, String> {
    let kind = ExportKind::parse(&kind)?;
    file::validate_payload(kind, &bytes)?;
    let suggested = file::suggested_name(&file_name, kind);

    // Kaydetme penceresi ana iş parçacığını kilitlemesin diye engelleyici iş havuzunda açılır.
    let chosen = tauri::async_runtime::spawn_blocking(move || {
        app.dialog()
            .file()
            .set_title("Raporu kaydet")
            .set_file_name(suggested)
            .add_filter(kind.filter_name(), &[kind.extension()])
            .blocking_save_file()
    })
    .await
    .map_err(|_| "Kaydetme penceresi açılamadı.".to_owned())?;

    let Some(chosen) = chosen else {
        return Ok(SaveResult::Cancelled);
    };
    let path = chosen
        .into_path()
        .map_err(|_| "Seçilen konum kullanılamıyor.".to_owned())?;
    let path = file::target_path(path, kind);
    tauri::async_runtime::spawn_blocking(move || file::write_atomic(&path, &bytes))
        .await
        .map_err(|_| "Dosya kaydedilemedi.".to_owned())??;
    Ok(SaveResult::Saved)
}

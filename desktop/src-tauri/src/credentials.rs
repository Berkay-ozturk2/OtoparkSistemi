use crate::server::server_url;
use keyring::{Entry, Error};
use sha2::{Digest, Sha256};
use std::{fmt::Write, sync::Mutex};

static KEYRING_LOCK: Mutex<()> = Mutex::new(());
const STORE_ERROR: &str = "İşletim sisteminin güvenli oturum deposuna erişilemedi.";

async fn with_entry<T: Send + 'static>(
    api_url: String,
    operation: impl FnOnce(Entry) -> Result<T, Error> + Send + 'static,
) -> Result<T, String> {
    let mut account = String::with_capacity(64);
    for byte in Sha256::digest(server_url(&api_url, 5080)?.as_bytes()) {
        // String'e yazmak hata döndürmez.
        let _ = write!(account, "{byte:02x}");
    }
    tauri::async_runtime::spawn_blocking(move || {
        let _guard = KEYRING_LOCK.lock().map_err(|_| STORE_ERROR)?;
        let entry = Entry::new("tr.otoparksistemi.desktop", &account).map_err(|_| STORE_ERROR)?;
        operation(entry).map_err(|_| STORE_ERROR)
    })
    .await
    .map_err(|_| STORE_ERROR)?
    .map_err(str::to_owned)
}

#[tauri::command]
pub async fn secure_get_token(api_url: String) -> Result<Option<String>, String> {
    with_entry(api_url, |entry| match entry.get_password() {
        Ok(token) => Ok(Some(token)),
        Err(Error::NoEntry) => Ok(None),
        Err(error) => Err(error),
    }).await
}

#[tauri::command]
pub async fn secure_set_token(api_url: String, token: String) -> Result<(), String> {
    if token.trim().is_empty() {
        return Err("Oturum anahtarı boş olamaz.".into());
    }
    with_entry(api_url, move |entry| entry.set_password(&token)).await
}

#[tauri::command]
pub async fn secure_clear_token(api_url: String) -> Result<(), String> {
    with_entry(api_url, |entry| match entry.delete_credential() {
        Ok(()) | Err(Error::NoEntry) => Ok(()),
        Err(error) => Err(error),
    }).await
}

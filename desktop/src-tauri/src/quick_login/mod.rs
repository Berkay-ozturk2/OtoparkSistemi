//! Kayıtlı hızlı giriş (yalnızca masaüstü, personel hesapları, kullanıcı onayıyla).
//!
//! Güvenlik:
//! - Parola işletim sisteminin güvenli deposunda (keyring) tutulur; dosyaya ya da WebView'e yazılmaz.
//! - Parola WebView'e hiç geri dönmez: giriş isteğini bu modül atar, arayüze yalnızca sunucunun normal
//!   giriş yanıtı (`{ token, user }`) döner ve oturum her zamanki gibi `secure_set_token` ile saklanır.
//! - İstek yalnızca kayıtlı (doğrulanmış) etkin sunucu adresine gider; adres arayüzden alınmaz.
//!   Parola `sunucu|e-posta` anahtarıyla saklanır, başka sunucuya gönderilemez.
//! - Yalnızca başarılı ve personel rolüyle (Görevli / Yönetici) dönen girişte kaydedilir.
//! - Sunucu oturumu çerez kullanmaz: erişim belirteci yanıt gövdesindedir (POST /api/auth/login).

mod logic;

use logic::LoginStatus;
use reqwest::{
    header::{ACCEPT, CONTENT_TYPE},
    redirect::Policy,
    Client,
};
use serde::Serialize;
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::{fmt::Write, sync::Mutex, time::Duration};
use tauri::{AppHandle, State};

use crate::server::{get_server_config, SettingsLock};

const SERVICE: &str = "tr.otoparksistemi.desktop.quicklogin";
const STORE_ERROR: &str = "İşletim sisteminin güvenli deposuna erişilemedi.";
const MAX_RESPONSE_BYTES: usize = 256 * 1024;
static STORE_LOCK: Mutex<()> = Mutex::new(());

#[derive(Debug, Serialize)]
#[serde(tag = "status", rename_all = "camelCase")]
pub enum QuickLoginOutcome {
    /// Giriş başarılı. `session` sunucunun giriş yanıtıdır; `saved` parolanın kayıtlı olup olmadığı.
    SignedIn { session: Value, saved: bool },
    /// Sunucu 401 döndü (kayıtlı parola artık geçersiz olabilir).
    InvalidCredentials,
}

fn hex(bytes: &[u8]) -> String {
    let mut out = String::with_capacity(bytes.len() * 2);
    for byte in bytes {
        let _ = write!(out, "{byte:02x}");
    }
    out
}

fn password_account(api_url: &str, email: &str) -> String {
    hex(&Sha256::digest(format!("{api_url}\n{email}").as_bytes()))
}

fn index_account(api_url: &str) -> String {
    format!("index-{}", hex(&Sha256::digest(api_url.as_bytes())))
}

/// Etkin sunucu: arayüzden değil, Rust tarafında doğrulanıp saklanan ayardan okunur.
fn active_api_url(app: AppHandle, lock: State<'_, SettingsLock>) -> Result<String, String> {
    Ok(get_server_config(app, lock)?.api_url().to_owned())
}

/// Anahtar deposu işlemlerini kilit altında, engelleyici iş havuzunda çalıştırır.
async fn with_store<T: Send + 'static>(
    operation: impl FnOnce() -> Result<T, keyring::Error> + Send + 'static,
) -> Result<T, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let _guard = STORE_LOCK.lock().map_err(|_| STORE_ERROR)?;
        operation().map_err(|_| STORE_ERROR)
    })
    .await
    .map_err(|_| STORE_ERROR)?
    .map_err(str::to_owned)
}

fn entry(account: &str) -> Result<keyring::Entry, keyring::Error> {
    keyring::Entry::new(SERVICE, account)
}

fn read_secret(account: &str) -> Result<Option<String>, keyring::Error> {
    match entry(account)?.get_password() {
        Ok(value) => Ok(Some(value)),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(error) => Err(error),
    }
}

fn delete_secret(account: &str) -> Result<(), keyring::Error> {
    match entry(account)?.delete_credential() {
        Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
        Err(error) => Err(error),
    }
}

fn read_index(api_url: &str) -> Result<Vec<String>, keyring::Error> {
    Ok(read_secret(&index_account(api_url))?
        .map(|raw| logic::decode_index(&raw))
        .unwrap_or_default())
}

fn write_index(api_url: &str, list: &[String]) -> Result<(), keyring::Error> {
    let account = index_account(api_url);
    if list.is_empty() {
        delete_secret(&account)
    } else {
        entry(&account)?.set_password(&logic::encode_index(list))
    }
}

/// Parolayı ve dizindeki e-postayı siler.
async fn forget_account(api_url: String, email: String) -> Result<(), String> {
    with_store(move || {
        delete_secret(&password_account(&api_url, &email))?;
        let list = read_index(&api_url)?;
        write_index(&api_url, &logic::without_email(&list, &email))
    })
    .await
}

/// Giriş yanıtındaki kullanıcının rolü ve e-postası (biçim beklenmedikse None).
fn session_identity(session: &Value) -> Option<(String, String)> {
    let token = session.get("token")?.as_str()?;
    if token.is_empty() {
        return None;
    }
    let user = session.get("user")?;
    let role = user.get("role")?.as_str()?.to_owned();
    let email = logic::normalize_email(user.get("email")?.as_str()?).ok()?;
    Some((role, email))
}

fn error_message(body: &[u8], code: u16) -> String {
    serde_json::from_slice::<Value>(body)
        .ok()
        .and_then(|value| {
            value
                .get("message")
                .and_then(Value::as_str)
                .map(str::to_owned)
        })
        .filter(|message| !message.trim().is_empty() && message.chars().count() <= 300)
        .unwrap_or_else(|| logic::fallback_message(code).to_owned())
}

enum LoginResult {
    Session(Value),
    Invalid,
}

/// Sunucunun mevcut giriş uç noktasına istek atar (web arayüzüyle aynı gövde; API sözleşmesi değişmez).
async fn login_request(api_url: &str, email: &str, password: &str) -> Result<LoginResult, String> {
    let client = Client::builder()
        .redirect(Policy::none())
        .connect_timeout(Duration::from_secs(10))
        // Ücretsiz bulut planındaki uyuyan sunucunun uyanması için cömert süre
        .timeout(Duration::from_secs(60))
        .build()
        .map_err(|_| "Giriş isteği hazırlanamadı.".to_owned())?;
    let body = serde_json::to_vec(&json!({ "email": email, "password": password }))
        .map_err(|_| "Giriş isteği hazırlanamadı.".to_owned())?;
    let mut response = client
        .post(format!("{api_url}/api/auth/login"))
        .header(CONTENT_TYPE, "application/json")
        .header(ACCEPT, "application/json")
        .body(body)
        .send()
        .await
        .map_err(|_| {
            "Sunucuya ulaşılamadı. Sunucu ayarlarını ve bağlantıyı kontrol edin.".to_owned()
        })?;
    let code = response.status().as_u16();
    let mut bytes = Vec::new();
    while let Some(chunk) = response
        .chunk()
        .await
        .map_err(|_| "Sunucu yanıtı okunamadı.".to_owned())?
    {
        if bytes.len() + chunk.len() > MAX_RESPONSE_BYTES {
            return Err("Sunucu yanıtı beklenenden büyük.".into());
        }
        bytes.extend_from_slice(&chunk);
    }
    match logic::classify_status(code) {
        LoginStatus::Success => serde_json::from_slice::<Value>(&bytes)
            .ok()
            .filter(|session| session_identity(session).is_some())
            .map(LoginResult::Session)
            .ok_or_else(|| "Sunucu yanıtı beklenmedik biçimde.".to_owned()),
        LoginStatus::InvalidCredentials => Ok(LoginResult::Invalid),
        LoginStatus::Failed(code) => Err(error_message(&bytes, code)),
    }
}

/// Etkin sunucu için kayıtlı e-postalar.
#[tauri::command]
pub async fn quick_login_list(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
) -> Result<Vec<String>, String> {
    let api_url = active_api_url(app, lock)?;
    with_store(move || read_index(&api_url)).await
}

/// Kayıtlı parolayla giriş yapar. Parola arayüze dönmez; yalnızca giriş yanıtı döner.
#[tauri::command]
pub async fn quick_login_sign_in(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
    email: String,
) -> Result<QuickLoginOutcome, String> {
    let api_url = active_api_url(app, lock)?;
    let email = logic::normalize_email(&email)?;
    let account = password_account(&api_url, &email);
    let Some(password) = with_store(move || read_secret(&account)).await? else {
        // Parola yoksa dizindeki artık kaydı temizle
        forget_account(api_url, email).await?;
        return Err("Bu hesap için kayıtlı parola yok. Parolanızla giriş yapın.".into());
    };
    match login_request(&api_url, &email, &password).await? {
        LoginResult::Invalid => Ok(QuickLoginOutcome::InvalidCredentials),
        LoginResult::Session(session) => match session_identity(&session) {
            Some((role, user_email)) if logic::is_staff_role(&role) && user_email == email => {
                Ok(QuickLoginOutcome::SignedIn {
                    session,
                    saved: true,
                })
            }
            _ => {
                // Hesap artık personel değil ya da başka bir hesaba ait: kayıt kullanılmaz ve silinir
                forget_account(api_url, email).await?;
                Err("Bu hesap artık hızlı giriş için uygun değil; kayıt silindi.".into())
            }
        },
    }
}

/// Kullanıcının onayıyla: parolayla giriş yapar; giriş başarılı ve hesap personelse parolayı kaydeder.
/// Yanlış parola hiçbir zaman kaydedilmez.
#[tauri::command]
pub async fn quick_login_remember(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
    email: String,
    password: String,
) -> Result<QuickLoginOutcome, String> {
    let api_url = active_api_url(app, lock)?;
    let email = logic::normalize_email(&email)?;
    logic::validate_password(&password)?;
    let session = match login_request(&api_url, &email, &password).await? {
        LoginResult::Invalid => return Ok(QuickLoginOutcome::InvalidCredentials),
        LoginResult::Session(session) => session,
    };
    let eligible = matches!(session_identity(&session), Some((role, user_email)) if logic::is_staff_role(&role) && user_email == email);
    if !eligible {
        return Ok(QuickLoginOutcome::SignedIn {
            session,
            saved: false,
        });
    }
    let saved = with_store(move || {
        let list = read_index(&api_url)?;
        let Ok(next) = logic::with_email(&list, &email) else {
            return Ok(false);
        };
        entry(&password_account(&api_url, &email))?.set_password(&password)?;
        write_index(&api_url, &next)?;
        Ok(true)
    })
    .await
    .unwrap_or(false);
    Ok(QuickLoginOutcome::SignedIn { session, saved })
}

/// Kaydı siler (parola ve dizin satırı).
#[tauri::command]
pub async fn quick_login_forget(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
    email: String,
) -> Result<(), String> {
    let api_url = active_api_url(app, lock)?;
    let email = logic::normalize_email(&email)?;
    forget_account(api_url, email).await
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn keys_are_bound_to_server_and_email() {
        let a = password_account("http://localhost:5080", "operator@otopark.local");
        assert_eq!(a.len(), 64);
        assert!(a.bytes().all(|b| b.is_ascii_hexdigit()));
        assert_ne!(
            a,
            password_account(
                "https://sharkpark-api-test.onrender.com",
                "operator@otopark.local"
            )
        );
        assert_ne!(
            a,
            password_account("http://localhost:5080", "admin@otopark.local")
        );
        assert_ne!(
            index_account("http://localhost:5080"),
            index_account("http://192.168.1.5:5080")
        );
        assert!(index_account("http://localhost:5080").starts_with("index-"));
    }

    #[test]
    fn session_identity_requires_token_role_and_email() {
        let ok = json!({ "token": "eyJ...", "user": { "email": "Operator@Otopark.local", "role": "Operator" } });
        assert_eq!(
            session_identity(&ok),
            Some(("Operator".into(), "operator@otopark.local".into()))
        );
        assert_eq!(
            session_identity(&json!({ "token": "", "user": { "email": "a@b", "role": "Admin" } })),
            None
        );
        assert_eq!(session_identity(&json!({ "token": "x" })), None);
        assert_eq!(
            session_identity(&json!({ "token": "x", "user": { "role": "Admin" } })),
            None
        );
    }

    #[test]
    fn error_messages_prefer_the_server_text() {
        assert_eq!(
            error_message(br#"{"message":"Hesabiniz pasif."}"#, 403),
            "Hesabiniz pasif."
        );
        assert_eq!(
            error_message(b"<html>", 503),
            "Sunucu hatası. Biraz sonra tekrar deneyin."
        );
        assert_eq!(
            error_message(br#"{"message":"   "}"#, 429),
            "Çok fazla giriş denemesi. Biraz sonra tekrar deneyin."
        );
    }

    #[test]
    fn outcomes_serialize_for_the_webview() {
        let value = serde_json::to_value(QuickLoginOutcome::InvalidCredentials).unwrap();
        assert_eq!(value, json!({ "status": "invalidCredentials" }));
        let value = serde_json::to_value(QuickLoginOutcome::SignedIn {
            session: json!({ "token": "t" }),
            saved: true,
        })
        .unwrap();
        assert_eq!(
            value,
            json!({ "status": "signedIn", "session": { "token": "t" }, "saved": true })
        );
    }
}

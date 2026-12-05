use reqwest::{redirect::Policy, Client, Url};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::{
    fs,
    io::{self, Write},
    path::Path,
    sync::Mutex,
    time::Duration,
};
use tauri::{AppHandle, Manager, State};

#[derive(Default)]
pub struct SettingsLock(Mutex<()>);

#[derive(Debug, Clone, PartialEq, Eq, Deserialize, Serialize)]
#[serde(default, rename_all = "camelCase")]
pub struct ServerConfig {
    api_url: String,
    vision_url: String,
    lot_code: String,
    pub(crate) hardware: crate::hardware::HardwareConfig,
}

impl Default for ServerConfig {
    fn default() -> Self {
        Self {
            api_url: "http://localhost:5080".into(),
            vision_url: "http://localhost:8000".into(),
            lot_code: "GAZI".into(),
            hardware: crate::hardware::HardwareConfig::default(),
        }
    }
}

impl ServerConfig {
    /// Doğrulanmış API adresi (sonda "/" yok)
    pub(crate) fn api_url(&self) -> &str {
        &self.api_url
    }

    fn validated(self) -> Result<Self, String> {
        let lot_code = self.lot_code.trim().to_uppercase();
        if lot_code.chars().count() > 20 || lot_code.chars().any(char::is_control) {
            return Err("Otopark kodu geçersiz.".into());
        }
        Ok(Self {
            api_url: server_url(&self.api_url, 5080)?,
            vision_url: server_url(&self.vision_url, 8000)?,
            lot_code: if lot_code.is_empty() { Self::default().lot_code } else { lot_code },
            hardware: self.hardware.validated()?,
        })
    }
}

pub fn server_url(value: &str, default_port: u16) -> Result<String, String> {
    let value = value.trim();
    let explicit_scheme = value.contains("://");
    let candidate = if explicit_scheme {
        value.to_owned()
    } else if value.parse::<std::net::Ipv6Addr>().is_ok() {
        format!("http://[{value}]")
    } else {
        format!("http://{value}")
    };
    let invalid = || "Geçerli bir HTTP veya HTTPS sunucu adresi girin.".to_owned();
    if value.is_empty() || value.contains('\\') || value.chars().any(char::is_control) {
        return Err(invalid());
    }
    let mut url = Url::parse(&candidate).map_err(|_| invalid())?;
    if !matches!(url.scheme(), "http" | "https")
        || url.host().is_none()
        || url.query().is_some()
        || url.fragment().is_some()
        || !url.username().is_empty()
        || url.password().is_some()
    {
        return Err(invalid());
    }
    let authority = candidate.split_once("://").unwrap().1.split('/').next().unwrap();
    let has_port = authority.rsplit_once(':').is_some_and(|(_, port)| {
        !port.is_empty() && port.bytes().all(|c| c.is_ascii_digit())
    });
    if !explicit_scheme && !has_port {
        url.set_port(Some(default_port)).map_err(|_| invalid())?;
    }
    Ok(url.as_str().trim_end_matches('/').to_owned())
}

fn read(directory: &Path) -> Result<ServerConfig, String> {
    match fs::read(directory.join("server.json")) {
        Ok(bytes) => serde_json::from_slice::<ServerConfig>(&bytes)
            .map_err(|_| "Sunucu ayarları okunamadı.".to_owned())?
            .validated(),
        Err(error) if error.kind() == io::ErrorKind::NotFound => Ok(ServerConfig::default()),
        Err(_) => Err("Sunucu ayarları okunamadı.".into()),
    }
}

fn write(directory: &Path, config: &ServerConfig) -> Result<(), String> {
    let error = || "Sunucu ayarları kaydedilemedi.".to_owned();
    fs::create_dir_all(directory).map_err(|_| error())?;
    let mut file = tempfile::NamedTempFile::new_in(directory).map_err(|_| error())?;
    serde_json::to_writer(file.as_file_mut(), config).map_err(|_| error())?;
    file.flush().map_err(|_| error())?;
    file.as_file().sync_all().map_err(|_| error())?;
    file.persist(directory.join("server.json")).map_err(|_| error())?;
    Ok(())
}

#[tauri::command]
pub fn get_server_config(app: AppHandle, lock: State<'_, SettingsLock>) -> Result<ServerConfig, String> {
    let _guard = lock.0.lock().map_err(|_| "Sunucu ayarlarına erişilemedi.")?;
    let directory = app.path().app_config_dir().map_err(|_| "Ayar dizini bulunamadı.")?;
    read(&directory)
}

#[tauri::command]
pub fn set_server_config(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
    config: Option<ServerConfig>,
) -> Result<ServerConfig, String> {
    let config = config.unwrap_or_default().validated()?;
    let _guard = lock.0.lock().map_err(|_| "Sunucu ayarlarına erişilemedi.")?;
    let directory = app.path().app_config_dir().map_err(|_| "Ayar dizini bulunamadı.")?;
    write(&directory, &config)?;
    Ok(config)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ServerHealth {
    api_ok: bool,
    vision_ok: bool,
}

#[tauri::command]
pub async fn check_server_health(config: ServerConfig) -> Result<ServerHealth, String> {
    let config = config.validated()?;
    let client = Client::builder()
        .no_proxy()
        .redirect(Policy::none())
        .connect_timeout(Duration::from_secs(3))
        .timeout(Duration::from_secs(5))
        .build()
        .map_err(|_| "Sağlık kontrolü başlatılamadı.".to_owned())?;
    let (api, vision) = tokio::join!(
        read_health(&client, format!("{}/api/parking/lots", config.api_url)),
        read_health(&client, format!("{}/health", config.vision_url))
    );
    Ok(ServerHealth {
        api_ok: api.is_some_and(|value| value.is_array()),
        vision_ok: vision.and_then(|value| value.get("status").cloned()) == Some(Value::String("ok".into())),
    })
}

async fn read_health(client: &Client, address: String) -> Option<Value> {
    let mut response = client.get(address).send().await.ok()?;
    if !response.status().is_success() {
        return None;
    }
    let mut body = Vec::new();
    while let Some(chunk) = response.chunk().await.ok()? {
        if body.len() + chunk.len() > 256 * 1024 {
            return None;
        }
        body.extend_from_slice(&chunk);
    }
    serde_json::from_slice(&body).ok()
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::{
        io::Read,
        net::TcpListener,
        thread::{self, JoinHandle},
    };

    #[test]
    fn server_urls_accept_lan_and_reject_credentials_and_non_http() {
        assert_eq!(server_url("192.168.1.9", 5080).unwrap(), "http://192.168.1.9:5080");
        assert_eq!(server_url("192.168.1.9:80", 5080).unwrap(), "http://192.168.1.9");
        assert_eq!(server_url("fd00::2", 5080).unwrap(), "http://[fd00::2]:5080");
        assert_eq!(server_url("https://Example.test/parking/", 5080).unwrap(), "https://example.test/parking");
        assert!(server_url("https://user:secret@example.test", 5080).is_err());
        assert!(server_url("file:///tmp", 5080).is_err());
    }

    #[test]
    fn settings_survive_a_reload_and_can_be_overwritten() {
        let directory = tempfile::tempdir().unwrap();
        assert_eq!(read(directory.path()).unwrap(), ServerConfig::default());
        let config = ServerConfig { lot_code: "kat-2".into(), ..ServerConfig::default() }.validated().unwrap();
        write(directory.path(), &config).unwrap();
        assert_eq!(read(directory.path()).unwrap().lot_code, "KAT-2");
        write(directory.path(), &ServerConfig::default()).unwrap();
        assert_eq!(read(directory.path()).unwrap(), ServerConfig::default());
    }

    #[tokio::test(flavor = "current_thread")]
    async fn health_requires_the_service_response_instead_of_any_http_success() {
        let (api_url, api) = mock_service("/api/parking/lots", "200 OK", "[]");
        let (vision_url, vision) = mock_service("/health", "200 OK", "<html>wrong service</html>");
        let health = check_server_health(ServerConfig {
            api_url,
            vision_url,
            ..ServerConfig::default()
        }).await.unwrap();
        assert!(health.api_ok);
        assert!(!health.vision_ok);
        api.join().unwrap();
        vision.join().unwrap();
    }

    fn mock_service(path: &'static str, status: &'static str, body: &'static str) -> (String, JoinHandle<()>) {
        let listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let url = format!("http://{}", listener.local_addr().unwrap());
        let task = thread::spawn(move || {
            let (mut connection, _) = listener.accept().unwrap();
            connection.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            let mut request = [0; 512];
            let length = connection.read(&mut request).unwrap();
            assert!(String::from_utf8_lossy(&request[..length]).starts_with(&format!("GET {path} ")));
            write!(connection, "HTTP/1.1 {status}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}", body.len()).unwrap();
        });
        (url, task)
    }
}

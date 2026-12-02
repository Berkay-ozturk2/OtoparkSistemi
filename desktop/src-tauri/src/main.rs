#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod credentials;
mod server;

fn main() {
    tauri::Builder::default()
        .manage(server::SettingsLock::default())
        .invoke_handler(tauri::generate_handler![
            server::get_server_config,
            server::set_server_config,
            server::check_server_health,
            credentials::secure_get_token,
            credentials::secure_set_token,
            credentials::secure_clear_token,
        ])
        .run(tauri::generate_context!())
        .expect("Otopark Sistemi masaüstü kabuğu başlatılamadı");
}

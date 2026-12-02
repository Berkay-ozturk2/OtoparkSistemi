#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod credentials;
mod operator;
mod server;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_autostart::Builder::new().build())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .manage(server::SettingsLock::default())
        .manage(operator::OperatorState::default())
        .setup(|app| {
            operator::setup(app);
            Ok(())
        })
        .on_window_event(operator::handle_window_event)
        .invoke_handler(tauri::generate_handler![
            server::get_server_config,
            server::set_server_config,
            server::check_server_health,
            credentials::secure_get_token,
            credentials::secure_set_token,
            credentials::secure_clear_token,
            operator::show_notification,
            operator::play_alert_sound,
        ])
        .run(tauri::generate_context!())
        .expect("Otopark Sistemi masaüstü kabuğu başlatılamadı");
}

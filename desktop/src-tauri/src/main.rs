#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod credentials;
mod export;
mod hardware;
mod operator;
mod quick_login;
mod server;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_autostart::Builder::new().build())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .manage(server::SettingsLock::default())
        .manage(hardware::MockBarrierController::default())
        .manage(operator::OperatorState::default())
        .setup(|app| {
            if let Some(key) = option_env!("SHARKPARK_UPDATER_PUBKEY").filter(|key| !key.is_empty())
            {
                use tauri::Manager as _;
                app.app_handle()
                    .plugin(tauri_plugin_updater::Builder::new().pubkey(key).build())?;
            }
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
            hardware::open_gate,
            hardware::get_gate_status,
            hardware::print_receipt,
            export::save_export_file,
            quick_login::quick_login_list,
            quick_login::quick_login_sign_in,
            quick_login::quick_login_remember,
            quick_login::quick_login_forget,
        ])
        .run(tauri::generate_context!())
        .expect("Otopark Sistemi masaüstü kabuğu başlatılamadı");
}

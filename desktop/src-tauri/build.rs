fn main() {
    let manifest = tauri_build::AppManifest::new().commands(&[
        "get_server_config",
        "set_server_config",
        "check_server_health",
        "secure_get_token",
        "secure_set_token",
        "secure_clear_token",
        "show_notification",
        "play_alert_sound",
        "open_gate",
        "get_gate_status",
        "print_receipt",
        "save_export_file",
    ]);
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(manifest))
        .expect("Masaüstü komut izinleri hazırlanamadı");
}

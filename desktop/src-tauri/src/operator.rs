use rodio::{source::SineWave, OutputStreamBuilder, Source};
use std::{
    sync::{
        atomic::{AtomicBool, Ordering},
        mpsc::{self, SyncSender, TrySendError},
        Mutex,
    },
    thread,
    time::{Duration, Instant},
};
use tauri::{
    menu::{CheckMenuItem, Menu, MenuItem},
    tray::TrayIconBuilder,
    App, AppHandle, Manager, State, Window, WindowEvent,
};
use tauri_plugin_autostart::ManagerExt as _;
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState};
use tauri_plugin_notification::NotificationExt as _;

#[derive(Default)]
pub struct OperatorState {
    close_to_tray: AtomicBool,
    audio: Mutex<Option<SyncSender<Tone>>>,
}

#[derive(Clone, Copy)]
enum Action {
    Open,
    Live,
    ManualGate,
    PlateSearch,
    Kiosk,
}

impl Action {
    fn event(self) -> Option<&'static str> {
        match self {
            Self::Live => Some("sharkpark:shortcut:live-monitoring"),
            Self::ManualGate => Some("sharkpark:shortcut:manual-gate"),
            Self::PlateSearch => Some("sharkpark:shortcut:plate-search"),
            Self::Open | Self::Kiosk => None,
        }
    }
}

fn run_action(app: &AppHandle, action: Action) -> tauri::Result<()> {
    let Some(window) = app.get_webview_window("main") else {
        return Ok(());
    };
    window.show()?;
    window.unminimize()?;
    let _ = window.set_focus();
    if matches!(action, Action::Kiosk) {
        window.set_fullscreen(!window.is_fullscreen()?)?;
    }
    if let Some(event) = action.event() {
        // Olay adları yalnızca yukarıdaki sabitlerden gelir.
        window.eval(format!("window.dispatchEvent(new CustomEvent('{event}'))"))?;
    }
    Ok(())
}

fn handle_action(app: &AppHandle, action: Action) {
    if let Err(error) = run_action(app, action) {
        eprintln!("Operatör penceresi işlemi tamamlanamadı: {error}");
    }
}

pub fn setup(app: &App) {
    if let Err(error) = build_tray(app) {
        // Tepsi kullanılamıyorsa pencere gizlenmeden normal şekilde kapanır.
        eprintln!("Sistem tepsisi başlatılamadı: {error}");
    }

    let search_modifier = if cfg!(target_os = "macos") {
        Modifiers::SUPER
    } else {
        Modifiers::CONTROL
    };
    for (shortcut, action) in [
        (Shortcut::new(None, Code::F1), Action::ManualGate),
        (
            Shortcut::new(Some(search_modifier), Code::KeyK),
            Action::PlateSearch,
        ),
        (Shortcut::new(None, Code::F11), Action::Kiosk),
    ] {
        if let Err(error) = app
            .global_shortcut()
            .on_shortcut(shortcut, move |app, _, event| {
                if event.state() == ShortcutState::Pressed {
                    handle_action(app, action);
                }
            })
        {
            eprintln!("Global kısayol kaydedilemedi ({shortcut:?}): {error}");
        }
    }
}

fn build_tray(app: &App) -> tauri::Result<()> {
    let open = MenuItem::with_id(app, "open", "Aç", true, None::<&str>)?;
    let live = MenuItem::with_id(app, "live", "Canlı İzleme", true, None::<&str>)?;
    let kiosk = MenuItem::with_id(app, "kiosk", "Kiosk Modu Aç/Kapat", true, None::<&str>)?;
    let tray_close = CheckMenuItem::with_id(
        app,
        "tray-close",
        "Kapatınca tepsiye küçült",
        true,
        true,
        None::<&str>,
    )?;
    let autostart_on = app.autolaunch().is_enabled();
    let autostart_available = autostart_on.is_ok();
    let autostart = CheckMenuItem::with_id(
        app,
        "autostart",
        "Oturum açıldığında başlat",
        autostart_available,
        autostart_on.unwrap_or(false),
        None::<&str>,
    )?;
    let quit = MenuItem::with_id(app, "quit", "Çıkış", true, None::<&str>)?;
    let menu = Menu::with_items(app, &[&open, &live, &kiosk, &tray_close, &autostart, &quit])?;
    let mut tray = TrayIconBuilder::with_id("operator")
        .menu(&menu)
        .tooltip("Otopark Sistemi")
        .show_menu_on_left_click(true)
        .on_menu_event(move |app, event| match event.id().as_ref() {
            "open" => handle_action(app, Action::Open),
            "live" => handle_action(app, Action::Live),
            "kiosk" => handle_action(app, Action::Kiosk),
            "tray-close" => {
                let state = app.state::<OperatorState>();
                let enabled = !state.close_to_tray.load(Ordering::Relaxed);
                if tray_close.set_checked(enabled).is_ok() {
                    state.close_to_tray.store(enabled, Ordering::Relaxed);
                }
            }
            "autostart" => {
                let launcher = app.autolaunch();
                let result = launcher.is_enabled().and_then(|enabled| {
                    if enabled {
                        launcher.disable()?;
                    } else {
                        launcher.enable()?;
                    }
                    launcher.is_enabled()
                });
                match result {
                    Ok(enabled) => {
                        let _ = autostart.set_checked(enabled);
                    }
                    Err(error) => eprintln!("Otomatik başlangıç ayarlanamadı: {error}"),
                }
            }
            "quit" => app.exit(0),
            _ => {}
        });
    if let Some(icon) = app.default_window_icon() {
        tray = tray.icon(icon.clone());
    }
    let _tray = tray.build(app)?;
    app.state::<OperatorState>()
        .close_to_tray
        .store(true, Ordering::Relaxed);
    Ok(())
}

pub fn handle_window_event(window: &Window, event: &WindowEvent) {
    match event {
        WindowEvent::CloseRequested { api, .. }
            if window.label() == "main"
                && window
                    .state::<OperatorState>()
                    .close_to_tray
                    .load(Ordering::Relaxed)
                && window.hide().is_ok() =>
        {
            api.prevent_close();
        }
        _ => {}
    }
}

#[tauri::command]
pub fn show_notification(
    app: AppHandle,
    title: String,
    body: String,
    level: String,
) -> Result<(), String> {
    let title = if title.trim().is_empty() {
        "Otopark Sistemi"
    } else {
        title.trim()
    };
    let title = match level.as_str() {
        "error" | "danger" => format!("Acil · {title}"),
        "warning" => format!("Dikkat · {title}"),
        _ => title.to_owned(),
    };
    app.notification()
        .builder()
        .title(title)
        .body(body)
        .show()
        .map_err(|error| error.to_string())
}

#[derive(Clone, Copy)]
struct Tone {
    frequency: f32,
    duration: Duration,
    urgent: bool,
}

impl Tone {
    fn from_event(event_type: &str) -> Result<Self, String> {
        let (frequency, millis, urgent) = match event_type {
            "Allowed" => (660.0, 100, false),
            "Denied" => (330.0, 190, false),
            "PendingReview" => (780.0, 240, true),
            "Violation" => (990.0, 350, true),
            _ => return Err("Bilinmeyen uyarı sesi.".into()),
        };
        Ok(Self {
            frequency,
            duration: Duration::from_millis(millis),
            urgent,
        })
    }
}

fn start_audio_worker() -> Result<SyncSender<Tone>, String> {
    let (sender, receiver) = mpsc::sync_channel::<Tone>(8);
    thread::Builder::new()
        .name("otopark-alert-audio".into())
        .spawn(move || {
            let mut stream = None;
            let mut last_play = None::<Instant>;
            while let Ok(tone) = receiver.recv() {
                if !tone.urgent
                    && last_play.is_some_and(|last| last.elapsed() < Duration::from_millis(120))
                {
                    continue;
                }
                if stream.is_none() {
                    match OutputStreamBuilder::open_default_stream() {
                        Ok(output) => stream = Some(output),
                        Err(error) => {
                            eprintln!("Uyarı sesi için ses aygıtı açılamadı: {error}");
                            thread::sleep(Duration::from_secs(1));
                        }
                    }
                }
                if let Some(output) = &stream {
                    output.mixer().add(
                        SineWave::new(tone.frequency)
                            .take_duration(tone.duration)
                            .amplify(0.20),
                    );
                    last_play = Some(Instant::now());
                    thread::sleep(tone.duration);
                }
            }
        })
        .map_err(|_| "Ses uyarısı başlatılamadı.".to_owned())?;
    Ok(sender)
}

#[tauri::command]
pub fn play_alert_sound(state: State<'_, OperatorState>, event_type: String) -> Result<(), String> {
    let tone = Tone::from_event(&event_type)?;
    let mut sender = state
        .audio
        .lock()
        .map_err(|_| "Ses uyarısına erişilemedi.")?;
    if sender.is_none() {
        *sender = Some(start_audio_worker()?);
    }
    if let Some(worker) = sender.as_ref() {
        match worker.try_send(tone) {
            Ok(()) | Err(TrySendError::Full(_)) => return Ok(()),
            Err(TrySendError::Disconnected(_)) => *sender = None,
        }
    }
    Err("Ses uyarısı kuyruğuna erişilemedi.".into())
}

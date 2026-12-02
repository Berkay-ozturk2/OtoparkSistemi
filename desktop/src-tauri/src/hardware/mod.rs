mod barrier;
mod receipt;

use serde::{Deserialize, Serialize};
use std::net::SocketAddr;
use tauri::{AppHandle, State};

use crate::server::{get_server_config, SettingsLock};
pub use barrier::MockBarrierController;
use barrier::{BarrierController, GateStatus, TcpRelayBarrierController};
use receipt::{
    EscPosReceiptPrinter, MockReceiptPrinter, PrintResult, ReceiptPayload, ReceiptPrinter,
};

#[derive(Clone, Copy, Debug, Default, Deserialize, Eq, PartialEq, Serialize)]
#[serde(rename_all = "lowercase")]
enum HardwareMode {
    #[default]
    Mock,
    Tcp,
    Serial,
}

#[derive(Clone, Debug, Default, Deserialize, Eq, PartialEq, Serialize)]
#[serde(default, rename_all = "camelCase")]
pub struct HardwareConfig {
    mode: HardwareMode,
    relay_address: Option<SocketAddr>,
}

impl HardwareConfig {
    pub(crate) fn validated(self) -> Result<Self, String> {
        if self.mode == HardwareMode::Tcp && self.relay_address.is_none_or(|addr| addr.port() == 0)
        {
            return Err("TCP rölesi için IP ve port girin.".into());
        }
        Ok(self)
    }
}

#[tauri::command]
pub fn open_gate(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
    mock: State<'_, MockBarrierController>,
    gate_id: String,
    duration_ms: u32,
) -> Result<GateStatus, String> {
    match get_server_config(app, lock)?.hardware {
        HardwareConfig {
            mode: HardwareMode::Mock,
            ..
        } => mock.open_gate(&gate_id, duration_ms),
        HardwareConfig {
            mode: HardwareMode::Tcp,
            relay_address: Some(address),
        } => TcpRelayBarrierController::new(address).open_gate(&gate_id, duration_ms),
        _ => Err("Fiziksel bariyer sürücüsü hazır değil.".into()),
    }
}

#[tauri::command]
pub fn get_gate_status(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
    mock: State<'_, MockBarrierController>,
    gate_id: String,
) -> Result<GateStatus, String> {
    match get_server_config(app, lock)?.hardware {
        HardwareConfig {
            mode: HardwareMode::Mock,
            ..
        } => mock.get_status(&gate_id),
        HardwareConfig {
            mode: HardwareMode::Tcp,
            relay_address: Some(address),
        } => TcpRelayBarrierController::new(address).get_status(&gate_id),
        _ => Err("Fiziksel bariyer sürücüsü hazır değil.".into()),
    }
}

#[tauri::command]
pub fn print_receipt(
    app: AppHandle,
    lock: State<'_, SettingsLock>,
    payload: ReceiptPayload,
) -> Result<PrintResult, String> {
    match get_server_config(app, lock)?.hardware.mode {
        HardwareMode::Mock => MockReceiptPrinter.print_receipt(payload),
        HardwareMode::Tcp | HardwareMode::Serial => EscPosReceiptPrinter.print_receipt(payload),
    }
}

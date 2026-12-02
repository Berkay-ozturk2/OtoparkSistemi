use serde::Serialize;
use std::{
    collections::HashMap,
    net::SocketAddr,
    sync::Mutex,
    time::{Duration, Instant},
};

#[derive(Debug, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum GateStatus {
    MockOpen,
    MockClosed,
    Unknown,
}

pub trait BarrierController {
    fn open_gate(&self, gate_id: &str, duration_ms: u32) -> Result<GateStatus, String>;
    fn get_status(&self, gate_id: &str) -> Result<GateStatus, String>;
}

#[derive(Default)]
pub struct MockBarrierController(Mutex<HashMap<String, Instant>>);

impl BarrierController for MockBarrierController {
    fn open_gate(&self, gate_id: &str, duration_ms: u32) -> Result<GateStatus, String> {
        validate_gate_id(gate_id)?;
        if !(1..=10_000).contains(&duration_ms) {
            return Err("Bariyer süresi 1 ile 10000 ms arasında olmalı.".into());
        }
        let now = Instant::now();
        let mut gates = self.0.lock().map_err(|_| "Mock bariyere erişilemedi.")?;
        gates.retain(|_, until| *until > now);
        gates.insert(
            gate_id.into(),
            now + Duration::from_millis(duration_ms.into()),
        );
        eprintln!("Mock bariyer {gate_id}: {duration_ms} ms");
        Ok(GateStatus::MockOpen)
    }

    fn get_status(&self, gate_id: &str) -> Result<GateStatus, String> {
        validate_gate_id(gate_id)?;
        let gates = self.0.lock().map_err(|_| "Mock bariyere erişilemedi.")?;
        Ok(
            if gates
                .get(gate_id)
                .is_some_and(|until| *until > Instant::now())
            {
                GateStatus::MockOpen
            } else {
                GateStatus::MockClosed
            },
        )
    }
}

pub struct TcpRelayBarrierController {
    address: SocketAddr,
}

impl TcpRelayBarrierController {
    pub fn new(address: SocketAddr) -> Self {
        Self { address }
    }
}

impl BarrierController for TcpRelayBarrierController {
    fn open_gate(&self, gate_id: &str, _duration_ms: u32) -> Result<GateStatus, String> {
        validate_gate_id(gate_id)?;
        Err(format!(
            "{} için röle protokolü tanımlanmadı.",
            self.address
        ))
    }

    fn get_status(&self, gate_id: &str) -> Result<GateStatus, String> {
        validate_gate_id(gate_id)?;
        Ok(GateStatus::Unknown)
    }
}

fn validate_gate_id(gate_id: &str) -> Result<(), String> {
    if gate_id.is_empty()
        || gate_id.len() > 32
        || !gate_id
            .bytes()
            .all(|byte| byte.is_ascii_alphanumeric() || b"-_".contains(&byte))
    {
        return Err("Bariyer kimliği geçersiz.".into());
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn mock_tracks_gates_separately_and_rejects_invalid_inputs() {
        let mock = MockBarrierController::default();
        assert_eq!(mock.get_status("A").unwrap(), GateStatus::MockClosed);
        assert_eq!(mock.open_gate("A", 1000).unwrap(), GateStatus::MockOpen);
        assert_eq!(mock.get_status("A").unwrap(), GateStatus::MockOpen);
        assert_eq!(mock.get_status("B").unwrap(), GateStatus::MockClosed);
        assert!(mock.open_gate("A", 0).is_err());
        assert!(mock.open_gate("A", 10001).is_err());
        assert!(mock.open_gate("A\n", 100).is_err());
    }

    #[test]
    fn tcp_skeleton_never_reports_a_physical_open() {
        let relay = TcpRelayBarrierController::new("127.0.0.1:1234".parse().unwrap());
        assert_eq!(relay.get_status("A").unwrap(), GateStatus::Unknown);
        assert!(relay.open_gate("A", 300).is_err());
    }
}

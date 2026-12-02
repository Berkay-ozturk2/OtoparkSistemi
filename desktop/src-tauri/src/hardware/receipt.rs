use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct ReceiptPayload {
    title: String,
    lines: Vec<String>,
}

impl ReceiptPayload {
    fn validate(&self) -> Result<(), String> {
        if self.title.trim().is_empty()
            || self.lines.len() > 80
            || std::iter::once(&self.title)
                .chain(&self.lines)
                .any(|line| line.len() > 240 || line.chars().any(char::is_control))
        {
            return Err("Fiş içeriği geçersiz.".into());
        }
        Ok(())
    }
}

#[derive(Debug, PartialEq, Eq, Serialize)]
#[serde(tag = "status", rename_all = "camelCase")]
pub enum PrintResult {
    Mock,
    Prepared { bytes: Vec<u8> },
}

pub trait ReceiptPrinter {
    fn print_receipt(&self, payload: ReceiptPayload) -> Result<PrintResult, String>;
}

pub struct MockReceiptPrinter;

impl ReceiptPrinter for MockReceiptPrinter {
    fn print_receipt(&self, payload: ReceiptPayload) -> Result<PrintResult, String> {
        payload.validate()?;
        eprintln!("Mock fiş: {} satır.", payload.lines.len());
        Ok(PrintResult::Mock)
    }
}

pub struct EscPosReceiptPrinter;

impl ReceiptPrinter for EscPosReceiptPrinter {
    fn print_receipt(&self, payload: ReceiptPayload) -> Result<PrintResult, String> {
        payload.validate()?;
        let mut bytes = vec![0x1b, b'@'];
        for line in std::iter::once(payload.title).chain(payload.lines) {
            if !line.is_ascii() {
                return Err(
                    "Fiş için yazıcı karakter tablosu tanımlanmadı. Örnek çıktı ASCII destekler."
                        .into(),
                );
            }
            bytes.extend_from_slice(line.as_bytes());
            bytes.push(b'\n');
        }
        bytes.extend_from_slice(b"\n\n");
        Ok(PrintResult::Prepared { bytes })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn receipt(line: &str) -> ReceiptPayload {
        ReceiptPayload {
            title: "SharkPark".into(),
            lines: vec![line.into()],
        }
    }

    #[test]
    fn mock_validates_input_and_escpos_returns_bytes_without_printing() {
        assert_eq!(
            MockReceiptPrinter.print_receipt(receipt("50 TL")).unwrap(),
            PrintResult::Mock
        );
        assert_eq!(
            EscPosReceiptPrinter
                .print_receipt(receipt("50 TL"))
                .unwrap(),
            PrintResult::Prepared {
                bytes: b"\x1b@SharkPark\n50 TL\n\n\n".to_vec()
            },
        );
        assert!(EscPosReceiptPrinter
            .print_receipt(receipt("\x1b@"))
            .is_err());
    }
}

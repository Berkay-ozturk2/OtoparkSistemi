//! Rapor dışa aktarma: tür, dosya adı ve içerik doğrulaması ile güvenli yazma.
//!
//! Bu dosya yalnızca standart kütüphaneyi kullanır; kaydetme penceresi `export/mod.rs` içindedir.
//! Web arayüzü yalnızca içerik ve önerilen adı gönderir, hedef yolu hiçbir zaman göndermez:
//! yolu kullanıcı yerel kaydetme penceresinde seçer.

use std::{
    fs,
    io::{self, Write},
    path::{Path, PathBuf},
};

/// Tek dosyanın üst sınırı (PDF grafik görselleri dâhil raporlar bunun çok altında kalır).
pub const MAX_EXPORT_BYTES: usize = 25 * 1024 * 1024;
const MAX_STEM_CHARS: usize = 120;
const FORBIDDEN: &str = "<>:\"/\\|?*";

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ExportKind {
    Csv,
    Pdf,
}

impl ExportKind {
    pub fn parse(value: &str) -> Result<Self, String> {
        match value {
            "csv" => Ok(Self::Csv),
            "pdf" => Ok(Self::Pdf),
            _ => Err("Desteklenmeyen dosya türü.".into()),
        }
    }

    pub fn extension(self) -> &'static str {
        match self {
            Self::Csv => "csv",
            Self::Pdf => "pdf",
        }
    }

    pub fn filter_name(self) -> &'static str {
        match self {
            Self::Csv => "CSV dosyası",
            Self::Pdf => "PDF belgesi",
        }
    }
}

/// İçerik boş, çok büyük ya da türüyle uyumsuzsa reddeder.
pub fn validate_payload(kind: ExportKind, bytes: &[u8]) -> Result<(), String> {
    if bytes.is_empty() {
        return Err("Kaydedilecek içerik boş.".into());
    }
    if bytes.len() > MAX_EXPORT_BYTES {
        return Err("Dosya çok büyük.".into());
    }
    let matches = match kind {
        ExportKind::Pdf => bytes.starts_with(b"%PDF-"),
        // CSV düz metindir: geçerli UTF-8 olmalı ve NUL içermemeli
        ExportKind::Csv => !bytes.contains(&0) && std::str::from_utf8(bytes).is_ok(),
    };
    if !matches {
        return Err("Dosya içeriği seçilen türle uyuşmuyor.".into());
    }
    Ok(())
}

/// Kaydetme penceresinde önerilecek adı temizler: yol ayırıcıları, denetim ve Windows'ta yasak
/// karakterler atılır, uzunluk sınırlanır ve uzantı türe göre zorlanır.
pub fn suggested_name(raw: &str, kind: ExportKind) -> String {
    let ext = kind.extension();
    let cleaned: String = raw
        .chars()
        .filter(|c| !c.is_control() && !FORBIDDEN.contains(*c))
        .collect();
    let mut stem = cleaned.trim().trim_matches('.').trim().to_owned();
    let dotted = format!(".{ext}");
    if stem.to_ascii_lowercase().ends_with(&dotted) {
        stem.truncate(stem.len() - dotted.len());
    }
    let stem: String = stem
        .trim()
        .trim_end_matches('.')
        .chars()
        .take(MAX_STEM_CHARS)
        .collect();
    let stem = if stem.trim().is_empty() {
        "rapor".to_owned()
    } else {
        stem.trim().to_owned()
    };
    format!("{stem}.{ext}")
}

/// Kullanıcının seçtiği yol türün uzantısıyla bitmiyorsa uzantı eklenir ("rapor" → "rapor.pdf",
/// "rapor.exe" → "rapor.exe.pdf"). Böylece içerik her zaman kendi türünün uzantısıyla yazılır.
pub fn target_path(chosen: PathBuf, kind: ExportKind) -> PathBuf {
    let ext = kind.extension();
    let has_ext = chosen
        .extension()
        .and_then(|value| value.to_str())
        .is_some_and(|value| value.eq_ignore_ascii_case(ext));
    if has_ext {
        return chosen;
    }
    let mut name = chosen
        .file_name()
        .map_or_else(|| "rapor".into(), std::ffi::OsStr::to_os_string);
    name.push(format!(".{ext}"));
    chosen.with_file_name(name)
}

/// Önce aynı klasörde geçici dosyaya yazar, diske işler ve sonra hedefin üzerine taşır; yarım
/// kalan yazma hedef dosyayı bozmaz.
pub fn write_atomic(path: &Path, bytes: &[u8]) -> Result<(), String> {
    let error = || "Dosya kaydedilemedi. Konumu ve yazma iznini kontrol edin.".to_owned();
    let directory = path
        .parent()
        .filter(|p| !p.as_os_str().is_empty())
        .ok_or_else(error)?;
    let file_name = path
        .file_name()
        .ok_or_else(error)?
        .to_string_lossy()
        .into_owned();
    let temp = (0..16)
        .map(|attempt| directory.join(format!(".{file_name}.{}-{attempt}.tmp", std::process::id())))
        .find_map(|candidate| {
            fs::OpenOptions::new()
                .write(true)
                .create_new(true)
                .open(&candidate)
                .ok()
                .map(|file| (candidate, file))
        });
    let (temp_path, mut file) = temp.ok_or_else(error)?;
    let result = (|| -> io::Result<()> {
        file.write_all(bytes)?;
        file.flush()?;
        file.sync_all()?;
        drop(file);
        fs::rename(&temp_path, path)
    })();
    if result.is_err() {
        let _ = fs::remove_file(&temp_path);
        return Err(error());
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn scratch(name: &str) -> PathBuf {
        let dir =
            std::env::temp_dir().join(format!("sharkpark-export-{}-{name}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn only_csv_and_pdf_are_accepted() {
        assert_eq!(ExportKind::parse("csv").unwrap(), ExportKind::Csv);
        assert_eq!(ExportKind::parse("pdf").unwrap(), ExportKind::Pdf);
        for other in ["exe", "PDF", "", "csv ", "../csv"] {
            assert!(ExportKind::parse(other).is_err(), "{other}");
        }
    }

    #[test]
    fn payload_must_match_its_kind() {
        assert!(validate_payload(ExportKind::Pdf, b"%PDF-1.7\n...").is_ok());
        assert!(validate_payload(ExportKind::Pdf, b"MZ\x90\x00").is_err());
        assert!(validate_payload(
            ExportKind::Csv,
            "\u{feff}Tarih;Giriş\r\n05.12.2026;12".as_bytes()
        )
        .is_ok());
        assert!(validate_payload(ExportKind::Csv, b"a;b\x00c").is_err());
        assert!(validate_payload(ExportKind::Csv, &[0xff, 0xfe, 0x41]).is_err());
        assert!(validate_payload(ExportKind::Csv, b"").is_err());
        assert!(validate_payload(ExportKind::Csv, &vec![b'a'; MAX_EXPORT_BYTES + 1]).is_err());
    }

    #[test]
    fn suggested_names_cannot_escape_or_change_type() {
        assert_eq!(
            suggested_name("gelir-raporu_tum_2026-11-01.pdf", ExportKind::Pdf),
            "gelir-raporu_tum_2026-11-01.pdf"
        );
        assert_eq!(suggested_name("doluluk", ExportKind::Csv), "doluluk.csv");
        assert_eq!(
            suggested_name("..\\..\\Windows\\system32\\x.exe", ExportKind::Pdf),
            "Windowssystem32x.exe.pdf"
        );
        assert_eq!(
            suggested_name("a/b:c*?\"<>|.CSV", ExportKind::Csv),
            "abc.csv"
        );
        assert_eq!(suggested_name("  ...  ", ExportKind::Pdf), "rapor.pdf");
        assert_eq!(
            suggested_name("satır\nsonu\t", ExportKind::Csv),
            "satırsonu.csv"
        );
        let long = "ş".repeat(500);
        assert_eq!(
            suggested_name(&long, ExportKind::Pdf).chars().count(),
            MAX_STEM_CHARS + 4
        );
    }

    #[test]
    fn target_path_forces_the_kind_extension() {
        let dir = PathBuf::from("raporlar");
        assert_eq!(
            target_path(dir.join("a.pdf"), ExportKind::Pdf),
            dir.join("a.pdf")
        );
        assert_eq!(
            target_path(dir.join("a.PDF"), ExportKind::Pdf),
            dir.join("a.PDF")
        );
        assert_eq!(
            target_path(dir.join("a"), ExportKind::Csv),
            dir.join("a.csv")
        );
        assert_eq!(
            target_path(dir.join("a.exe"), ExportKind::Pdf),
            dir.join("a.exe.pdf")
        );
    }

    #[test]
    fn write_atomic_creates_and_overwrites_without_leftovers() {
        let dir = scratch("write");
        let target = dir.join("rapor.csv");
        write_atomic(&target, b"ilk").unwrap();
        assert_eq!(fs::read(&target).unwrap(), b"ilk");
        write_atomic(&target, b"ikinci").unwrap();
        assert_eq!(fs::read(&target).unwrap(), b"ikinci");
        let names: Vec<_> = fs::read_dir(&dir)
            .unwrap()
            .map(|e| e.unwrap().file_name())
            .collect();
        assert_eq!(names, vec![std::ffi::OsString::from("rapor.csv")]);
        fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn write_atomic_reports_a_missing_folder() {
        let dir = scratch("missing");
        let target = dir.join("yok").join("rapor.pdf");
        assert!(write_atomic(&target, b"%PDF-").is_err());
        assert!(write_atomic(Path::new("rapor.pdf"), b"%PDF-").is_err());
        fs::remove_dir_all(&dir).unwrap();
    }
}

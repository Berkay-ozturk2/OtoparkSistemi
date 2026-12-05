//! Kayıtlı hızlı giriş: girdi doğrulama, kayıt dizini ve yanıt sınıflandırması.
//!
//! Yalnızca standart kütüphaneyi kullanır; anahtar deposu ve HTTP isteği `quick_login/mod.rs` içindedir.

/// Bir sunucuda kayıtlı tutulabilecek en çok hesap sayısı.
pub const MAX_SAVED: usize = 10;
/// Dizin kaydının üst sınırı (Windows kimlik bilgisi blob sınırı 2560 bayttır).
pub const MAX_INDEX_BYTES: usize = 2000;
const MAX_EMAIL_CHARS: usize = 254;
const MAX_PASSWORD_BYTES: usize = 1024;

/// E-postayı sunucunun yaptığı gibi küçük harfe çevirir ve doğrular (boşluk, denetim karakteri yok,
/// tek bir "@" ve iki yanında içerik).
pub fn normalize_email(raw: &str) -> Result<String, String> {
    let email = raw.trim().to_lowercase();
    let invalid = || "Geçerli bir e-posta adresi girin.".to_owned();
    if email.is_empty()
        || email.chars().count() > MAX_EMAIL_CHARS
        || email.chars().any(|c| c.is_whitespace() || c.is_control())
    {
        return Err(invalid());
    }
    match email.split_once('@') {
        Some((local, domain))
            if !local.is_empty() && !domain.is_empty() && !domain.contains('@') =>
        {
            Ok(email)
        }
        _ => Err(invalid()),
    }
}

/// Parola boş olamaz ve makul bir uzunluğu aşamaz (içeriğine dokunulmaz).
pub fn validate_password(password: &str) -> Result<(), String> {
    if password.is_empty() {
        return Err("Parola boş olamaz.".into());
    }
    if password.len() > MAX_PASSWORD_BYTES {
        return Err("Parola çok uzun.".into());
    }
    Ok(())
}

/// Dizin: satır başına bir e-posta. Geçersiz satırlar atılır; sonuç sıralı ve tekildir.
pub fn decode_index(raw: &str) -> Vec<String> {
    let mut list: Vec<String> = raw
        .lines()
        .filter_map(|line| normalize_email(line).ok())
        .collect();
    list.sort();
    list.dedup();
    list.truncate(MAX_SAVED);
    list
}

pub fn encode_index(list: &[String]) -> String {
    list.join("\n")
}

/// Dizine e-posta ekler. Sınır aşılırsa hata döner (mevcut kayıtlar korunur).
pub fn with_email(list: &[String], email: &str) -> Result<Vec<String>, String> {
    let mut next = list.to_vec();
    if !next.iter().any(|e| e == email) {
        next.push(email.to_owned());
        next.sort();
    }
    if next.len() > MAX_SAVED || encode_index(&next).len() > MAX_INDEX_BYTES {
        return Err(format!(
            "Bu sunucu için en çok {MAX_SAVED} hesap kaydedilebilir. Önce bir kaydı silin."
        ));
    }
    Ok(next)
}

pub fn without_email(list: &[String], email: &str) -> Vec<String> {
    list.iter()
        .filter(|e| e.as_str() != email)
        .cloned()
        .collect()
}

/// Kayıtlı hızlı giriş yalnızca personel (Görevli, Yönetici) içindir.
pub fn is_staff_role(role: &str) -> bool {
    matches!(role, "Admin" | "Operator")
}

#[derive(Debug, PartialEq, Eq)]
pub enum LoginStatus {
    Success,
    InvalidCredentials,
    Failed(u16),
}

pub fn classify_status(code: u16) -> LoginStatus {
    match code {
        200..=299 => LoginStatus::Success,
        401 => LoginStatus::InvalidCredentials,
        other => LoginStatus::Failed(other),
    }
}

/// Sunucu iletisi yoksa duruma göre Türkçe ileti.
pub fn fallback_message(code: u16) -> &'static str {
    match code {
        403 => "Bu hesapla giriş yapılamıyor.",
        429 => "Çok fazla giriş denemesi. Biraz sonra tekrar deneyin.",
        500..=599 => "Sunucu hatası. Biraz sonra tekrar deneyin.",
        _ => "Giriş yapılamadı.",
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn emails_are_normalized_like_the_server() {
        assert_eq!(
            normalize_email("  Operator@Otopark.LOCAL ").unwrap(),
            "operator@otopark.local"
        );
        assert_eq!(normalize_email("ŞEF@örnek.com").unwrap(), "şef@örnek.com");
        for bad in ["", "   ", "a@", "@b", "a@b@c", "a b@c", "a\n@b", "a@b\u{7}"] {
            assert!(normalize_email(bad).is_err(), "{bad:?}");
        }
        assert!(normalize_email(&format!("{}@x.com", "a".repeat(300))).is_err());
    }

    #[test]
    fn passwords_must_be_present_and_bounded() {
        assert!(validate_password("Gizli-Parola 1!").is_ok());
        assert!(validate_password("").is_err());
        assert!(validate_password(&"x".repeat(1025)).is_err());
    }

    #[test]
    fn index_round_trips_and_drops_invalid_lines() {
        let list = decode_index("b@x.com\nA@x.com\n\nbozuk\na@x.com\n");
        assert_eq!(list, vec!["a@x.com", "b@x.com"]);
        assert_eq!(decode_index(&encode_index(&list)), list);
        assert!(decode_index("").is_empty());
    }

    #[test]
    fn index_add_remove_and_limits() {
        let list = with_email(&[], "b@x.com").unwrap();
        let list = with_email(&list, "a@x.com").unwrap();
        assert_eq!(list, vec!["a@x.com", "b@x.com"]);
        assert_eq!(with_email(&list, "a@x.com").unwrap(), list);
        assert_eq!(without_email(&list, "a@x.com"), vec!["b@x.com"]);
        let full: Vec<String> = (0..MAX_SAVED).map(|i| format!("u{i}@x.com")).collect();
        assert!(with_email(&full, "yeni@x.com").is_err());
        assert_eq!(with_email(&full, "u0@x.com").unwrap(), full);
        let long: Vec<String> = (0..9)
            .map(|i| format!("{}{i}@x.com", "a".repeat(240)))
            .collect();
        assert!(with_email(&long, "son@x.com").is_err());
    }

    #[test]
    fn only_staff_roles_qualify() {
        assert!(is_staff_role("Admin"));
        assert!(is_staff_role("Operator"));
        assert!(!is_staff_role("Driver"));
        assert!(!is_staff_role("admin"));
        assert!(!is_staff_role(""));
    }

    #[test]
    fn statuses_are_classified() {
        assert_eq!(classify_status(200), LoginStatus::Success);
        assert_eq!(classify_status(401), LoginStatus::InvalidCredentials);
        assert_eq!(classify_status(403), LoginStatus::Failed(403));
        assert_eq!(
            fallback_message(429),
            "Çok fazla giriş denemesi. Biraz sonra tekrar deneyin."
        );
        assert_eq!(
            fallback_message(502),
            "Sunucu hatası. Biraz sonra tekrar deneyin."
        );
    }
}

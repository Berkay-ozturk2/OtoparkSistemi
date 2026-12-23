// Personel hesabı için ilk giriş parolası.
// Yöntem: 18 kriptografik rastgele bayt → base64url (24 karakter).

/** Kayıt ve kullanıcı ekleme formlarının ortak kuralı (sunucudaki Passwords.PolicyError ile aynı). Uygunsa null. */
export function passwordError(password) {
  if (String(password || '').length < 8) return 'Parola en az 8 karakter olmalıdır.';
  if (!/\p{Lu}/u.test(password) || !/[0-9]/.test(password)) return 'Parola en az bir büyük harf ve bir rakam içermelidir.';
  return null;
}

function randomBase64Url(byteCount) {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** @returns {string} 24 karakterlik, URL güvenli, parola kuralına uyan rastgele parola */
export function generatePassword(byteCount = 18) {
  // Rastgele dizide büyük harf ya da rakam bulunmaması çok seyrektir; o durumda yeniden üretilir
  for (let i = 0; i < 100; i += 1) {
    const candidate = randomBase64Url(byteCount);
    if (!passwordError(candidate)) return candidate;
  }
  return `${randomBase64Url(byteCount)}A1`;
}

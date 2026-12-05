// Personel hesabı için ilk giriş parolası.
// Masaüstü (WPF) uygulamasıyla aynı yöntem: 18 kriptografik rastgele bayt → base64url (24 karakter).

/** @returns {string} 24 karakterlik, URL güvenli rastgele parola */
export function generatePassword(byteCount = 18) {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

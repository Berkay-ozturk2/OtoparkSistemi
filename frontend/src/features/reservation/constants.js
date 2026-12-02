/** Rezervasyon akışının adım etiketleri (Stepper) */
export const RES_STEPS = ['Seçim', 'Ön ödeme', 'Onay'];

/** RES_STEPS indeksleri */
export const FLOW_STEP = { selection: 0, payment: 1, confirmed: 2 };

export const MIN_DURATION_MIN = 30;
export const MAX_DURATION_MIN = 24 * 60;

/** Form değiştikçe sunucuya gitmeden önceki bekleme (yazarken her tuşta istek atılmasın) */
export const SLOTS_DEBOUNCE_MS = 350;
export const QUOTE_DEBOUNCE_MS = 450;

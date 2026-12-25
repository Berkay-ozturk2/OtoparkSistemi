/** Aynı süreyi kapsayan başka bir aktif dilim (üst sınır dâhil, alt sınır hariç: 0-60 ile 60-120 çakışmaz) */
export function overlappingTariff(t, tariffs) {
  if (!t.isActive) return undefined;
  return tariffs.find((o) => o.isActive && o.id !== t.id && o.minMinutes < t.maxMinutes && o.maxMinutes > t.minMinutes);
}

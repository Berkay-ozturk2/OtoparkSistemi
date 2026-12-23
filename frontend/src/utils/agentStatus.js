// Görüntü ajanı durumunun Türkçe etiketi ve rengi (sunucu durumu İngilizce gönderir: Running, Stopped …)

const AGENT_STATUS = {
  running: { label: 'Çalışıyor', variant: 'success' },
  ok: { label: 'Çalışıyor', variant: 'success' },
  starting: { label: 'Başlıyor', variant: 'warning' },
  stopping: { label: 'Duruyor', variant: 'warning' },
  stopped: { label: 'Durdu', variant: 'secondary' },
  idle: { label: 'Boşta', variant: 'secondary' },
  disabled: { label: 'Kapalı', variant: 'secondary' },
  error: { label: 'Hata', variant: 'danger' },
  failed: { label: 'Hata', variant: 'danger' },
};

/** Kameranın görevi: "Giriş" | "Çıkış" | "Doluluk" | "Kapı". Görev `gate`te (Entry/Exit) gelir; eski servis yalnızca `type` gönderir. */
export function cameraKind(agent) {
  const gate = String(agent?.gate || agent?.type || '').toLowerCase();
  if (gate === 'entry') return 'Giriş';
  if (gate === 'exit') return 'Çıkış';
  if (gate === 'occupancy') return 'Doluluk';
  if (gate !== 'gate') return agent?.type || 'Kamera';
  // Eski servis: kamera adından çıkar (giris-1, cikis-1)
  const id = String(agent?.id || '').toLowerCase();
  if (id.startsWith('giris')) return 'Giriş';
  return id.startsWith('cikis') ? 'Çıkış' : 'Kapı';
}

/** { label, variant } — bilinmeyen durum olduğu gibi gösterilir */
export function agentStatusInfo(status) {
  const key = String(status || '').toLowerCase();
  return AGENT_STATUS[key] || { label: status || 'Bilinmiyor', variant: 'warning' };
}

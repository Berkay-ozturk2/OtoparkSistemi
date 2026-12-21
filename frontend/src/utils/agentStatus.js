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

/** { label, variant } — bilinmeyen durum olduğu gibi gösterilir */
export function agentStatusInfo(status) {
  const key = String(status || '').toLowerCase();
  return AGENT_STATUS[key] || { label: status || 'Bilinmiyor', variant: 'warning' };
}

// Konu 1 — Akıllı Ulaşım sayfası sabitleri

/** Etki özetinde seçilebilen gün aralıkları */
export const IMPACT_DAY_OPTIONS = [7, 30, 90];
export const DEFAULT_IMPACT_DAYS = 30;

/** Tahmin ufukları (dk); backend /outlook 15/30/45/60 döndürür, kartta bu üçü öne çıkar */
export const HIGHLIGHT_HORIZONS = [15, 30, 60];

/** Backend kapalıyken / yanıt gelmeden kullanılacak varsayımlar (appsettings.json "Mobility:Impact" ile aynı) */
export const FALLBACK_ASSUMPTIONS = {
  avoidedSearchMinutes: 3,
  cruisingSpeedKmh: 15,
  emissionGramsPerKm: 107,
  co2KgPerLiter: 2.31,
};

/** Hesaplayıcı kaydırıcıları: alan, etiket, birim, sınırlar */
export const ASSUMPTION_FIELDS = [
  {
    key: 'avoidedSearchMinutes',
    label: 'Önlenen arama süresi',
    unit: 'dk / yönlendirme',
    min: 0.5,
    max: 10,
    step: 0.5,
    help: 'Dolu otoparkta yer ararken dolaşılan süre. Çalışmalarda 1–8 dk arası değerler var; varsayılan tutucu.',
  },
  {
    key: 'cruisingSpeedKmh',
    label: 'Yer arama hızı',
    unit: 'km/sa',
    min: 5,
    max: 30,
    step: 1,
    help: 'Yer ararken yavaş sürüş hızı.',
  },
  {
    key: 'emissionGramsPerKm',
    label: 'Araç emisyonu',
    unit: 'g CO₂/km',
    min: 60,
    max: 220,
    step: 1,
    help: 'Yeni binek araç ortalaması ≈ 107 g/km (laboratuvar). Eski araçlar ve dur-kalk trafikte daha yüksektir.',
  },
];

/** Tahmin yöntemi rozet sınıfları */
export const METHOD_BADGE = {
  model: 'text-bg-primary',
  'gecen-hafta': 'text-bg-info',
  'son-deger': 'text-bg-info',
  anlik: 'text-bg-secondary',
};

/** Akış adımları (nasıl çalışır şeridi) */
export const PIPELINE_STEPS = [
  { icon: 'bi-clock-history', title: 'Gözlem', text: 'Her otoparkın doluluğu 15 dakikada bir kaydedilir.' },
  { icon: 'bi-cpu', title: 'Tahmin', text: 'Gradient boosting modeli 15/30/60 dk sonrasını tahmin eder.' },
  { icon: 'bi-signpost-split', title: 'Öneri', text: 'Yol tarifi; mesafe, varıştaki boş yer ve ücreti puanlar.' },
  { icon: 'bi-arrow-left-right', title: 'Yönlendirme', text: 'Dolu otopark yerine boş olana gidiş anonim kaydedilir.' },
  { icon: 'bi-tree', title: 'Tahmini etki', text: 'Önlenen arama sürüşü varsayımlarla CO₂ ve yakıta çevrilir.' },
];

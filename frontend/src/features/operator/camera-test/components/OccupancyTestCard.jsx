import ErrorAlert from '../../../../components/ErrorAlert';
import { useOccupancyTest } from '../hooks/useOccupancyTest';
import { floorLabel } from '../utils';
import FilePicker from './FilePicker';
import LayoutOptions from './LayoutOptions';
import OccupancyResult from './OccupancyResult';

/** Doluluk analizi testi kartı (kroki seçimi, örnek görüntü, form + sonuç) */
export default function OccupancyTestCard({ layouts, layoutsError }) {
  const t = useOccupancyTest(layouts);
  const { layout, lotName } = t;
  return (
    <div className="card h-100">
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-grid-3x3-gap me-2 text-accent" />
        Doluluk Analizi Testi
      </div>
      <div className="card-body">
        <ErrorAlert error={layoutsError} title="Kroki listesi alınamadı" className="mb-3" />
        <form onSubmit={t.run} className="mb-3">
          <label className="form-label small fw-semibold" htmlFor="occ-layout">
            Kroki / kamera görüş alanı
          </label>
          <select
            id="occ-layout"
            className="form-select"
            value={t.layoutId}
            onChange={(e) => t.changeLayout(e.target.value)}
            disabled={!layouts.length}
          >
            {!layouts.length && <option value="">Yükleniyor…</option>}
            <LayoutOptions layouts={layouts} lotName={lotName} />
          </select>
          {layout && (
            <div className="form-text">
              {lotName(layout.lotCode)} · {floorLabel(layout.floor)} · {layout.slotCount} cep
            </div>
          )}

          <div className="border rounded p-2 mt-3 bg-body-tertiary">
            <div className="d-flex align-items-center justify-content-between gap-2">
              <label className="small mb-0" htmlFor="occ-ratio">
                Örnek doluluk: <strong>%{t.ratio}</strong>
              </label>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                onClick={t.makeSample}
                disabled={!layout || t.sampleBusy}
              >
                {t.sampleBusy ? (
                  <span className="spinner-border spinner-border-sm me-1" />
                ) : (
                  <i aria-hidden="true" className="bi bi-magic me-1" />
                )}
                Örnek görüntü oluştur
              </button>
            </div>
            <input
              id="occ-ratio"
              type="range"
              className="form-range"
              min="0"
              max="100"
              step="10"
              value={t.ratio}
              onChange={(e) => t.setRatio(Number(e.target.value))}
            />
            <div className="small text-secondary">
              Gerçek fotoğraf yoksa seçilen krokinin üstten görünüşlü sentetik görüntüsünü üretir.
            </div>
          </div>

          <div className="small text-secondary mt-3 mb-1">ya da kendi fotoğrafınızı yükleyin:</div>
          <FilePicker key={t.pickerKey} id="occ-file" file={t.file} onChange={t.pickFile} />

          <div className="mt-2">
            <label className="form-label small fw-semibold mb-1" htmlFor="occ-detector">
              Araç tespiti
            </label>
            <select
              id="occ-detector"
              className="form-select form-select-sm"
              value={t.detector}
              onChange={(e) => t.setDetector(e.target.value)}
            >
              <option value="yolo">YOLO — gerçek fotoğraf</option>
              <option value="color">Renk dedektörü — sentetik örnek görüntü</option>
            </select>
          </div>
          <div className="form-check form-switch mt-2">
            <input
              id="occ-fwd"
              type="checkbox"
              className="form-check-input"
              checked={t.forward}
              onChange={(e) => t.setForward(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="occ-fwd">
              Sonucu backend&apos;e gönder ({layout ? `${lotName(layout.lotCode)} krokisi güncellenir` : 'kroki seçin'})
            </label>
          </div>
          <button type="submit" className="btn btn-primary w-100 mt-3" disabled={!t.file || !layout || t.busy}>
            {t.busy ? (
              <span className="spinner-border spinner-border-sm me-2" />
            ) : (
              <i aria-hidden="true" className="bi bi-play-fill me-2" />
            )}
            Analiz Et
          </button>
        </form>

        <ErrorAlert error={t.error} />

        {t.result && <OccupancyResult result={t.result} fallbackLayoutId={layout?.id} lotName={lotName} />}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { analyzeOccupancy, getOccupancySample } from '../../../../api/vision';
import { useLot } from '../../../../lot/LotContext';

/**
 * Doluluk analizi testi: kroki seçimi, sentetik örnek görüntü üretimi ve analiz.
 * @param layouts  useCameraTest().layouts
 */
export function useOccupancyTest(layouts) {
  const { lotCode, lotName } = useLot();
  const [layoutId, setLayoutId] = useState('');
  const [file, setFile] = useState(null);
  const [detector, setDetector] = useState('yolo');
  const [ratio, setRatio] = useState(50);
  const [forward, setForward] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sampleBusy, setSampleBusy] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [pickerKey, setPickerKey] = useState(0);

  // Üst menüden otopark değişince o otoparkın ilk krokisi (en alt kat) seçilir
  useEffect(() => {
    if (!layouts.length) return;
    setLayoutId((cur) => {
      const current = layouts.find((l) => l.id === cur);
      if (current && current.lotCode === lotCode) return cur;
      return (layouts.find((l) => l.lotCode === lotCode) || layouts[0]).id;
    });
  }, [layouts, lotCode]);

  const layout = layouts.find((l) => l.id === layoutId) || null;

  const changeLayout = (id) => {
    setLayoutId(id);
    setResult(null);
    if (detector === 'color') setFile(null); // örnek görüntü eski krokiye aitti
  };

  const pickFile = (f) => {
    setFile(f);
    setDetector('yolo'); // yüklenen gerçek fotoğraf
    setResult(null);
  };

  const makeSample = async () => {
    if (!layout) return;
    setSampleBusy(true);
    setError(null);
    setResult(null);
    try {
      const seed = Math.floor(Math.random() * 100000);
      const f = await getOccupancySample(layout.id, { ratio: ratio / 100, seed });
      setPickerKey((k) => k + 1); // dosya seçicideki eski adı temizle
      setFile(f);
      setDetector('color');
    } catch (err) {
      setError(err);
    } finally {
      setSampleBusy(false);
    }
  };

  const run = async (e) => {
    e.preventDefault();
    if (!file || !layout) return;
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      setResult(await analyzeOccupancy(file, { forward, layout: layout.id, detector }));
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return {
    lotName,
    layoutId,
    layout,
    changeLayout,
    file,
    pickFile,
    pickerKey,
    detector,
    setDetector,
    ratio,
    setRatio,
    forward,
    setForward,
    busy,
    sampleBusy,
    error,
    result,
    makeSample,
    run,
  };
}

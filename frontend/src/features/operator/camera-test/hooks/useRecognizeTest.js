import { useState } from 'react';
import { recognizePlate } from '../../../../api/vision';
import { useLot } from '../../../../lot/LotContext';

/** Tek görselle plaka tanıma testi (isteğe bağlı olarak backend'e gerçek olay gönderir) */
export function useRecognizeTest() {
  const { lotCode, lotName, lots, setLotCode } = useLot();
  const [file, setFile] = useState(null);
  const [gate, setGate] = useState('Entry');
  const [forward, setForward] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const run = async (e) => {
    e.preventDefault();
    if (!file) return;
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      setResult(await recognizePlate(file, { gate, forward, lot: lotCode }));
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return {
    lotCode,
    lotName,
    lots,
    setLotCode,
    file,
    setFile,
    gate,
    setGate,
    forward,
    setForward,
    busy,
    error,
    result,
    run,
  };
}

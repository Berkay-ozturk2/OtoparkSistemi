import { Suspense, lazy, useMemo, useState } from 'react';
import Tanitim from './Tanitim';
import ErrorBoundary from '../../components/ErrorBoundary';
import { SkeletonMap } from '../../components/Skeleton';
import { isLowEndDevice, webglAvailable } from '../../utils/webgl';
import { prefersReducedMotion } from '../../utils/motion';

// three.js sahnesi yalnızca gerektiğinde indirilir
const Tanitim3D = lazy(() => import('./Tanitim3D'));

/**
 * "Nasıl çalışır?" — WebGL varsa kaydırmalı 3D anlatım; yoksa, hareket azaltılmışsa
 * ya da düşük donanımlı cihazda sade (2D) anlatım. 3D çökerse hata sınırı sade anlatıma düşürür.
 */
export default function NasilCalisir() {
  const can3d = useMemo(() => webglAvailable() && !prefersReducedMotion() && !isLowEndDevice(), []);
  const [failed, setFailed] = useState(false);
  if (!can3d || failed) return <Tanitim />;
  return (
    <ErrorBoundary fallback={null} onError={() => setFailed(true)}>
      <Suspense fallback={<SkeletonMap label="3D anlatım yükleniyor…" height="70vh" />}>
        <Tanitim3D onFail={() => setFailed(true)} />
      </Suspense>
    </ErrorBoundary>
  );
}

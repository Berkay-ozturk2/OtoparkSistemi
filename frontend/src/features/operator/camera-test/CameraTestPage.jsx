import PageHeader from '../../../components/PageHeader';
import ErrorAlert from '../../../components/ErrorAlert';
import { useCameraTest } from './hooks/useCameraTest';
import ServiceHealthCard from './components/ServiceHealthCard';
import AgentTable from './components/AgentTable';
import LivePreviewCard from './components/LivePreviewCard';
import RecognizeTestCard from './components/RecognizeTestCard';
import OccupancyTestCard from './components/OccupancyTestCard';

/** Görüntü işleme servisi test ve yönetim ekranı — yalnızca yerleşim; durum useCameraTest'te */
export default function CameraTestPage() {
  const cam = useCameraTest();

  return (
    <div>
      <PageHeader
        icon="bi-camera-video"
        title="Kamera ve Görüntü İşleme Testi"
        subtitle="Görüntü işleme servisinin durumu, kamera ajanlarının yönetimi ve örnek görsellerle test."
        actions={
          <button type="button" className="btn btn-outline-primary" onClick={cam.reload}>
            <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
            Yenile
          </button>
        }
      />

      <ErrorAlert error={cam.error} onRetry={cam.reload} title="Görüntü işleme servisine ulaşılamıyor" className="mb-4" />

      <div className="row g-4 mb-4">
        <div className="col-lg-4">
          <ServiceHealthCard loading={cam.loading} health={cam.health} />
        </div>
        <div className="col-lg-8">
          <AgentTable
            agents={cam.agents}
            loading={cam.loading}
            selected={cam.selected}
            onSelect={cam.select}
            layouts={cam.layouts}
            lots={cam.lots}
            lotName={cam.lotName}
            busyId={cam.busyId}
            onAssign={cam.assign}
            onToggle={cam.toggleAgent}
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-xl-4">
          <LivePreviewCard agentId={cam.selected} running={cam.selectedRunning} />
        </div>
        <div className="col-md-6 col-xl-4">
          <RecognizeTestCard />
        </div>
        <div className="col-md-6 col-xl-4">
          <OccupancyTestCard layouts={cam.layouts} layoutsError={cam.layoutsError} />
        </div>
      </div>
    </div>
  );
}

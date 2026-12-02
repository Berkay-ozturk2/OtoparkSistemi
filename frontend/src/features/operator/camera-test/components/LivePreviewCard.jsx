import SnapshotPreview from './SnapshotPreview';

/** Seçili kameranın canlı karesi */
export default function LivePreviewCard({ agentId, running }) {
  return (
    <div className="card h-100">
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-display me-2 text-accent" />
        Canlı Kare {agentId ? `— ${agentId}` : ''}
      </div>
      <div className="card-body">
        <SnapshotPreview agentId={agentId} running={running} />
      </div>
    </div>
  );
}

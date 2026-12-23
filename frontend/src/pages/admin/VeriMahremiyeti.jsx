import { useCallback, useEffect, useMemo, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { CHART_COLORS } from '../../utils/chartSetup';
import { getOpenHourlyEntries, getPrivacyStatus, migrateLegacyPlates, publishDpReleases } from '../../api/admin';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import DateRangeBar, { presetRange } from '../../components/DateRangeBar';
import LotSelector from '../../components/LotSelector';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import ConfirmModal from '../../components/ConfirmModal';
import { useToast } from '../../components/Toast';
import { formatDateTime, formatNumber } from '../../utils/format';
import { saveFile } from '../../platform/bridge';
import {
  averageNoisyByHour,
  buildOpenDataCsv,
  formatOpenDay,
  openDataFileName,
  peakHourLabel,
  sortOpenDays,
  summarizePrivacyStatus,
  validateOpenRange,
} from '../../utils/privacyData';

const HOURS = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`);

/**
 * Veri mahremiyeti: plaka anonimleştirme durumu ve diferansiyel mahremiyetli açık veri yayını.
 * Web ve masaüstünde (Tauri) aynı sayfa. Ayrıntı: docs/MAHREMIYET.md
 */
export default function VeriMahremiyeti() {
  const toast = useToast();
  const [status, setStatus] = useState(null);
  const [statusError, setStatusError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState(() => presetRange(13)); // son 14 gün
  const [lot, setLot] = useState('');
  const [openData, setOpenData] = useState(null);
  const [openError, setOpenError] = useState(null);
  const [openLoading, setOpenLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(null); // 'publish' | 'migrate'
  const [confirmMigrate, setConfirmMigrate] = useState(false);

  const summary = useMemo(() => summarizePrivacyStatus(status), [status]);
  const days = useMemo(() => sortOpenDays(openData?.items), [openData]);
  const average = useMemo(() => averageNoisyByHour(openData?.items), [openData]);

  const loadStatus = useCallback(async () => {
    setStatusError(null);
    try {
      setStatus(await getPrivacyStatus());
    } catch (err) {
      setStatusError(err);
    }
  }, []);

  const loadOpenData = useCallback(
    async (r = range, lotCode = lot) => {
      const invalid = validateOpenRange(r.from, r.to);
      if (invalid) {
        setOpenError(new Error(invalid));
        return;
      }
      setOpenLoading(true);
      setOpenError(null);
      try {
        const data = await getOpenHourlyEntries({ lot: lotCode || undefined, from: r.from, to: r.to });
        setOpenData(data);
        setSelected(sortOpenDays(data?.items)[0] || null);
      } catch (err) {
        setOpenError(err);
      } finally {
        setOpenLoading(false);
      }
    },
    [range, lot],
  );

  useEffect(() => {
    Promise.all([loadStatus(), loadOpenData()]).finally(() => setLoading(false));
    // yalnızca ilk açılışta
    // eslint-disable-next-line
  }, []);

  const publish = async () => {
    setBusy('publish');
    try {
      const res = await publishDpReleases();
      toast.success(res?.message || 'Yayın tamamlandı.');
      await Promise.all([loadStatus(), loadOpenData()]);
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(null);
    }
  };

  const migrate = async () => {
    setConfirmMigrate(false);
    setBusy('migrate');
    try {
      const res = await migrateLegacyPlates();
      toast.success(res?.message || 'Eski özetler temizlendi.');
      await loadStatus();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(null);
    }
  };

  const exportCsv = async () => {
    const csv = buildOpenDataCsv(openData);
    if (!csv) return;
    try {
      const res = await saveFile(openDataFileName(openData), csv, { kind: 'csv' });
      if (res.status === 'saved') toast.success('Açık veri kaydedildi.');
    } catch (err) {
      toast.error(err);
    }
  };

  if (loading) return <Loading text="Mahremiyet durumu yükleniyor…" />;

  const errorLabel = days[0] ? `±${formatNumber(days[0].expectedAbsoluteErrorPerHour, 2)}` : null;
  const noisyTotal = days.reduce((sum, d) => sum + (Number(d.noisyTotal) || 0), 0);

  const averageChart = {
    labels: HOURS,
    datasets: [
      {
        label: 'Ortalama giriş (gürültülü, yansız)',
        data: average,
        backgroundColor: CHART_COLORS.tealSoft,
        borderColor: CHART_COLORS.teal,
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };
  const dayChart = selected
    ? {
        labels: HOURS,
        datasets: [
          {
            label: 'Yayımlanan giriş',
            data: HOURS.map((_, h) => Number(selected.counts?.[h]) || 0),
            backgroundColor: CHART_COLORS.navySoft,
            borderColor: CHART_COLORS.navy,
            borderWidth: 1,
            borderRadius: 4,
          },
        ],
      }
    : null;
  const chartOptions = { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } };

  return (
    <div>
      <PageHeader
        icon="bi-incognito"
        title="Veri Mahremiyeti"
        subtitle="Plakaların gizlenme (anonimleştirme) durumu ve kişisel veri içermeyen açık veri yayını (diferansiyel mahremiyet)."
        actions={
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => {
              loadStatus();
              loadOpenData();
            }}
          >
            <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
            Yenile
          </button>
        }
      />

      <ErrorAlert error={statusError} onRetry={loadStatus} className="mb-3" />

      {summary && (
        <>
          {summary.warnings.length > 0 && (
            <div className="alert alert-warning small" role="alert">
              <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
              {summary.warnings.map((w) => (
                <div key={w}>{w}</div>
              ))}
            </div>
          )}

          <div className="row g-3 mb-3">
            <div className="col-6 col-xl-3">
              <StatCard icon="bi-shield-lock" label="Anonimleştirme" value={summary.mode} sub={summary.modeDetail} variant="primary" />
            </div>
            <div className="col-6 col-xl-3">
              <StatCard icon="bi-key" label="HMAC anahtarı" value={summary.key} sub={summary.keyDetail} variant={summary.key === 'Tanımlı' ? 'success' : 'warning'} />
            </div>
            <div className="col-6 col-xl-3">
              <StatCard
                icon="bi-hash"
                label="Anahtarsız eski özet"
                value={summary.legacy}
                sub={summary.legacyDetail}
                variant={summary.legacyRecords > 0 ? 'danger' : 'success'}
              />
            </div>
            <div className="col-6 col-xl-3">
              <StatCard icon="bi-fingerprint" label="Takma ad / belirteç" value={`${summary.pseudonyms} / ${summary.tokens}`} sub="HMAC takma adlı / rastgele belirteçli kayıt" variant="info" />
            </div>
            <div className="col-6 col-xl-3">
              <StatCard icon="bi-sliders" label="Diferansiyel mahremiyet" value={summary.dp} sub={summary.dpDetail} variant="teal" />
            </div>
            <div className="col-6 col-xl-3">
              <StatCard icon="bi-plus-slash-minus" label="Beklenen hata / saat" value={summary.error} sub="Laplace gürültüsünün ortalama mutlak sapması" variant="secondary" />
            </div>
            <div className="col-6 col-xl-3">
              <StatCard icon="bi-calendar-check" label="Yayımlanan" value={summary.published} sub={summary.publishedDetail} variant="primary" />
            </div>
            <div className="col-6 col-xl-3 d-flex flex-column gap-2 justify-content-center">
              <button type="button" className="btn btn-primary" onClick={publish} disabled={!!busy || !status?.dpEnabled}>
                {busy === 'publish' ? <span className="spinner-border spinner-border-sm me-2" /> : <i aria-hidden="true" className="bi bi-broadcast me-2" />}
                Tamamlanan günleri yayımla
              </button>
              <button type="button" className="btn btn-outline-danger" onClick={() => setConfirmMigrate(true)} disabled={!!busy}>
                {busy === 'migrate' ? <span className="spinner-border spinner-border-sm me-2" /> : <i aria-hidden="true" className="bi bi-eraser me-2" />}
                Eski özetleri temizle
              </button>
            </div>
          </div>
          {(summary.protectedUnit || summary.mechanism) && (
            <p className="small text-secondary mb-4">
              <strong>Korunan birim:</strong> {summary.protectedUnit || '—'} · <strong>Mekanizma:</strong> {summary.mechanism || '—'}
            </p>
          )}
        </>
      )}

      <h2 className="h5 mt-2 mb-3">
        <i aria-hidden="true" className="bi bi-globe2 me-2 text-accent" />
        Açık veri yayını
      </h2>
      <DateRangeBar from={range.from} to={range.to} onChange={setRange} onSubmit={() => loadOpenData()} busy={openLoading}>
        <div className="col-12 col-md-4 col-xl-3">
          <div className="form-label small fw-semibold mb-1">Otopark</div>
          <LotSelector
            value={lot}
            onChange={(c) => {
              setLot(c);
              loadOpenData(range, c);
            }}
            allowAll
            align="start"
            size=""
            className="w-100"
          />
        </div>
        <div className="col-12 col-md-auto d-flex align-items-end">
          <button type="button" className="btn btn-outline-secondary" onClick={exportCsv} disabled={!days.length}>
            <i aria-hidden="true" className="bi bi-filetype-csv me-1" />
            CSV indir
          </button>
        </div>
      </DateRangeBar>

      <ErrorAlert error={openError} onRetry={() => loadOpenData()} className="mb-3" />

      {openLoading && !openData ? (
        <Loading text="Açık veri yükleniyor…" />
      ) : !days.length ? (
        <div className="card">
          <EmptyState icon="bi-calendar-x" title="Bu aralıkta yayımlanmış gün yok">
            Yalnızca tamamlanmış günler, gün bitiminden sonra bir kez yayımlanır.
          </EmptyState>
        </div>
      ) : (
        <>
          <p className="small text-secondary">
            {formatNumber(days.length, 0)} otopark-günü · gürültülü toplam {formatNumber(noisyTotal, 0)} giriş
            {errorLabel ? ` · saat başına beklenen hata ${errorLabel} araç` : ''}
            {openData?.note ? ` · ${openData.note}` : ''}
          </p>
          <div className="row g-4 mb-4">
            <div className="col-xl-6">
              <div className="card h-100">
                <div className="card-header">
                  <i aria-hidden="true" className="bi bi-bar-chart me-2 text-accent" />
                  Saatlik ortalama giriş (gürültülü, yansız)
                </div>
                <div className="card-body">
                  <div className="chart-box">
                    <Bar data={averageChart} options={chartOptions} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="card h-100">
                <div className="card-header">
                  <i aria-hidden="true" className="bi bi-calendar-day me-2 text-accent" />
                  {selected ? `${formatOpenDay(selected.date)} · ${selected.lotCode} · saatlik giriş (yayımlanan)` : 'Gün seçin'}
                </div>
                <div className="card-body">{dayChart && <div className="chart-box"><Bar data={dayChart} options={chartOptions} /></div>}</div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead>
                    <tr>
                      <th>Tarih</th>
                      <th>Otopark</th>
                      <th className="text-end">Toplam</th>
                      <th className="text-end">Gürültülü toplam</th>
                      <th>Pik saat</th>
                      <th>Yayın</th>
                    </tr>
                  </thead>
                  <tbody>
                    {days.map((d) => {
                      const active = selected && selected.date === d.date && selected.lotCode === d.lotCode;
                      return (
                        <tr
                          key={`${d.date}-${d.lotCode}`}
                          className={active ? 'table-active' : undefined}
                          onClick={() => setSelected(d)}
                          style={{ cursor: 'pointer' }}
                          aria-selected={active}
                        >
                          <td className="text-nowrap">{formatOpenDay(d.date)}</td>
                          <td>{d.lotCode}</td>
                          <td className="text-end">{formatNumber(d.total, 0)}</td>
                          <td className="text-end">{formatNumber(d.noisyTotal, 0)}</td>
                          <td>{peakHourLabel(d.counts)}</td>
                          <td className="small text-secondary text-nowrap">{formatDateTime(d.publishedAt)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      <ConfirmModal
        show={confirmMigrate}
        title="Eski özetleri temizle"
        icon="bi-eraser"
        variant="danger"
        confirmText="Belirtece çevir"
        busy={busy === 'migrate'}
        onConfirm={migrate}
        onCancel={() => setConfirmMigrate(false)}
        message={`${
          summary?.legacyRecords > 0
            ? `${summary.legacy} kayıttaki anahtarsız eski plaka özeti, her kayıt için farklı rastgele belirteçle değiştirilecek.`
            : 'Bekleyen eski özet görünmüyor; işlem yine de tüm tabloları tarar.'
        } Bu işlem geri alınamaz. Devam edilsin mi?`}
      />
    </div>
  );
}

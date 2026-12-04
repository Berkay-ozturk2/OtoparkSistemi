import PageHeader from '../../components/PageHeader';
import ErrorAlert from '../../components/ErrorAlert';
import { Reveal, RevealItem } from '../../components/motion/Reveal';
import useMobility from './hooks/useMobility';
import { IMPACT_DAY_OPTIONS, PIPELINE_STEPS } from './constants';
import PipelineStrip from './components/PipelineStrip';
import ImpactSummary from './components/ImpactSummary';
import ImpactTrendChart from './components/ImpactTrendChart';
import ImpactCalculator from './components/ImpactCalculator';
import RedirectByLotChart from './components/RedirectByLotChart';
import LotOutlookCard from './components/LotOutlookCard';
import TypicalDayChart from './components/TypicalDayChart';
import ForecastNowCard from './components/ForecastNowCard';
import ModelCard from './components/ModelCard';
import OpenDataCard from './components/OpenDataCard';

/** Konu 1 — Akıllı Ulaşım: doluluk tahmini, akıllı yönlendirme ve tahmini CO2 etkisi (yalnız yerleşim). */
export default function MobilityPage() {
  const { impact, calculator, outlook, forecasts, model, openData } = useMobility();
  const summary = impact.summary;
  const selectedLot = outlook.lots.find((l) => l.code === outlook.lot);

  return (
    <div>
      <PageHeader
        icon="bi-stoplights"
        title="Akıllı Ulaşım"
        subtitle="Otoparkların doluluğunu tahmin eder, sürücüyü varışta boş yer bulacağı otoparka yönlendirir ve bunun tahmini çevresel etkisini gösterir."
        badge={summary?.hasSampleData ? <span className="badge text-bg-warning fs-6">örnek veri</span> : null}
        actions={
          <div className="btn-group btn-group-sm" role="group" aria-label="Gün aralığı">
            {IMPACT_DAY_OPTIONS.map((d) => (
              <button
                key={d}
                type="button"
                className={`btn ${impact.days === d ? 'btn-primary' : 'btn-outline-secondary'}`}
                aria-pressed={impact.days === d}
                onClick={() => impact.setDays(d)}
              >
                Son {d} gün
              </button>
            ))}
          </div>
        }
      />

      <Reveal as="section" className="mb-4" aria-label="Nasıl çalışır">
        <RevealItem>
          <PipelineStrip steps={PIPELINE_STEPS} />
        </RevealItem>
      </Reveal>

      <section className="mb-4" aria-labelledby="impact-title">
        <h2 id="impact-title" className="h5 mb-3">
          Tahmini çevresel etki
          {summary && (
            <span className="small text-secondary fw-normal ms-2">
              {new Date(summary.from).toLocaleDateString('tr-TR')} – {new Date(summary.to).toLocaleDateString('tr-TR')}
            </span>
          )}
        </h2>
        <ErrorAlert error={impact.error} onRetry={impact.refetch} className="mb-3" />
        <ImpactSummary totals={impact.totals} summary={summary} loading={impact.loading} isCustom={calculator.isCustom} />
        {summary?.hasSampleData && (
          <div className="alert alert-warning small py-2 mt-3 mb-0">
            <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
            Bu aralıktaki yönlendirmelerin bir kısmı ya da tamamı <strong>örnek veri</strong>dir (demo verisi). Gerçek sonuç
            için Yol Tarifi kullanıldıkça biriken kayıtlar esas alınmalıdır.
          </div>
        )}
        <div className="row g-3 mt-0">
          <div className="col-xl-8">
            <ImpactTrendChart series={impact.daily} />
          </div>
          <div className="col-xl-4">
            <RedirectByLotChart flows={impact.flows} />
          </div>
        </div>
      </section>

      <section className="mb-4" aria-labelledby="forecast-title">
        <h2 id="forecast-title" className="h5 mb-3">Doluluk tahmini</h2>
        <div className="row g-3">
          <div className="col-xl-8">
            <LotOutlookCard
              outlook={outlook.data}
              lots={outlook.lots}
              lot={outlook.lot}
              onSelect={outlook.select}
              loading={outlook.loading}
              error={outlook.error}
            />
          </div>
          <div className="col-xl-4">
            <ForecastNowCard list={forecasts.list} loading={forecasts.loading} />
          </div>
          <div className="col-lg-6">
            <TypicalDayChart
              profile={outlook.data?.typicalProfile}
              lotName={selectedLot?.name}
              isSample={outlook.data?.isSampleData}
            />
          </div>
          <div className="col-lg-6">
            <ModelCard info={model.info} loading={model.loading} />
          </div>
        </div>
      </section>

      <section className="mb-2" aria-labelledby="method-title">
        <h2 id="method-title" className="h5 mb-3">Hesap yöntemi ve açık veri</h2>
        <div className="row g-3">
          <div className="col-lg-7">
            <ImpactCalculator
              assumptions={calculator.assumptions}
              serverAssumptions={calculator.serverAssumptions}
              isCustom={calculator.isCustom}
              onChange={calculator.setAssumption}
              onReset={calculator.reset}
              sources={calculator.sources}
              totals={impact.totals}
            />
          </div>
          <div className="col-lg-5">
            <OpenDataCard apiUrl={openData.apiUrl} />
          </div>
        </div>
      </section>
    </div>
  );
}

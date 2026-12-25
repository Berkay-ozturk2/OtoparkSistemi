import { Link } from 'react-router-dom';
import { useLot } from '../../../lot/LotContext';
import LotSelector from '../../../components/LotSelector';
import Stepper from '../../../components/flow/Stepper';
import { formatPlate } from '../../../utils/plate';
import { RES_STEPS } from '../constants';
import VehicleSelect from './VehicleSelect';
import DisabledSlotToggle from './DisabledSlotToggle';
import ZonePicker from './ZonePicker';
import TimeRangeFields from './TimeRangeFields';
import SlotModePicker from './SlotModePicker';
import SlotGrid from './SlotGrid';
import QuoteSummary from './QuoteSummary';

/**
 * Adım 1 — Seçim: otopark, araç, engelli yeri, bölge, zaman, park yeri ve fiyat teklifi.
 * @param selection  useReservationFlow().selection
 * @param flowStep   Stepper'da gösterilecek adım
 */
export default function SelectionStep({ selection: s, flowStep }) {
  const noVehicle = s.vehicles.length === 0;
  const { lots } = useLot();
  return (
    <div className="card">
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-calendar-plus me-2 text-accent" />
        Yeni Rezervasyon
      </div>
      <div className="card-body">
        <Stepper steps={RES_STEPS} current={flowStep} label="Rezervasyon adımları" />
        {noVehicle && (
          <div className="alert alert-warning small">
            <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
            Rezervasyon için önce <Link to="/surucu">panelinizden</Link> bir araç eklemelisiniz.
          </div>
        )}
        <form onSubmit={s.onCreate} noValidate>
          <div className="mb-3">
            <label className="form-label fw-semibold d-block">Otopark</label>
            <LotSelector value={s.lotCode} onChange={s.onLotChange} size="" align="start" className="w-100" />
          </div>

          <VehicleSelect vehicles={s.vehicles} plate={s.plate} onChange={s.setPlate} />

          <DisabledSlotToggle
            slotType={s.slotType}
            hasPermit={s.hasPermit}
            pendingPermit={s.pendingPermit}
            onChange={s.setSlotType}
          />

          <ZonePicker
            zones={s.zones}
            floors={lots.find((l) => l.code === s.lotCode)?.floors}
            loading={s.zonesLoading}
            zoneCode={s.zoneCode}
            slotType={s.slotType}
            onChange={s.setZoneCode}
          />

          <TimeRangeFields
            start={s.start}
            end={s.end}
            onStartChange={s.setStart}
            onEndChange={s.setEnd}
            durationMin={s.durationMin}
            showDuration={!s.baseFormError}
          />

          <SlotModePicker slotMode={s.slotMode} selectionFee={s.selectionFee} onChange={s.setSlotMode}>
            <SlotGrid
              options={s.slotOptions}
              loading={s.slotsLoading}
              error={s.slotsError}
              slotCode={s.slotCode}
              slotType={s.slotType}
              blockedReason={s.baseFormError}
              onSelect={s.setSlotCode}
            />
          </SlotModePicker>

          <QuoteSummary formError={s.formError} quoting={s.quoting} quoteError={s.quoteError} quote={s.quote} />

          {s.unpaid && (
            <div className="alert alert-warning d-flex flex-wrap align-items-center gap-2 py-2">
              <span className="me-auto small">
                {formatPlate(s.unpaid.plate)} için ödemesi bekleyen rezervasyonunuz var. Yenisi için önce onu ödeyin ya da iptal edin.
              </span>
              <button type="button" className="btn btn-sm btn-warning" onClick={() => s.onPayUnpaid(s.unpaid)}>
                Öde
              </button>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-accent btn-lg w-100"
            disabled={!!s.formError || !s.quote?.available || s.creating || noVehicle}
          >
            {s.creating ? (
              <span className="spinner-border spinner-border-sm me-2" />
            ) : (
              <i aria-hidden="true" className="bi bi-arrow-right-circle me-2" />
            )}
            Rezervasyon Oluştur ve Öde
          </button>
          <div className="small text-secondary mt-2">
            <i aria-hidden="true" className="bi bi-info-circle me-1" />
            Ön ödenen rezervasyon tutarı, çıkışta park ücretinizden düşülür (yer seçim ücreti düşülmez).
          </div>
        </form>
      </div>
    </div>
  );
}

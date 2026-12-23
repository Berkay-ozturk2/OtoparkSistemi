import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { addVehicle, applyPermit, deleteVehicle, getMyPermits, getMyReservations, getMySessions, getMyVehicles } from '../../api/driver';
import { getMySubscriptions } from '../../api/subscriptions';
import { useAuth } from '../../auth/AuthContext';
import useParkingHub from '../../realtime/useParkingHub';
import LiveBadge from '../../components/LiveBadge';
import PageHeader from '../../components/PageHeader';
import PlateBadge from '../../components/PlateBadge';
import StatCard from '../../components/StatCard';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import ConfirmModal from '../../components/ConfirmModal';
import { useToast } from '../../components/Toast';
import ActiveParkingCard from '../../components/driver/ActiveParkingCard';
import ParkingHistoryCard from '../../components/driver/ParkingHistoryCard';
import PermitCard from '../../components/driver/PermitCard';
import VehiclesCard from '../../components/driver/VehiclesCard';
import { normalizePlate, plateError } from '../../utils/plate';
import { formatCurrency, isPermitValid } from '../../utils/format';
import { totalPaid } from '../../utils/driverTotals';

/** Canlı olaydan sonra panel en çok bu aralıkta bir tazelenir (yoğun otoparkta istek yağmuru olmasın) */
const LIVE_RELOAD_MS = 2000;

export default function SurucuPanel() {
  const { user } = useAuth();
  const toast = useToast();
  const [vehicles, setVehicles] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [plate, setPlate] = useState('');
  const [nickname, setNickname] = useState('');
  const [plateErr, setPlateErr] = useState(null);
  const [adding, setAdding] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [, setTick] = useState(0);

  // Engelli izni başvurusu
  const [permits, setPermits] = useState([]);
  const [permitForm, setPermitForm] = useState({ plate: '', holderName: '', documentNo: '' });
  const [permitErr, setPermitErr] = useState(null);
  const [applying, setApplying] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [v, s, r, p, subs] = await Promise.all([
        getMyVehicles(),
        getMySessions(),
        getMyReservations(),
        getMyPermits().catch(() => []),
        getMySubscriptions().catch(() => []),
      ]);
      setVehicles(Array.isArray(v) ? v : []);
      setSessions(Array.isArray(s) ? s : []);
      setReservations(Array.isArray(r) ? r : []);
      setPermits(Array.isArray(p) ? p : []);
      setSubscriptions(Array.isArray(subs) ? subs : []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(() => setTick((x) => x + 1), 60000); // süreleri dakikada bir tazele
    return () => clearInterval(t);
  }, [load]);

  // Canlı güncelleme: otoparkta giriş/çıkış olunca sunucu doluluk özetini yayınlar (SummaryUpdated);
  // panel kendi verisini yeniden çeker. Plaka içeren olaylar sürücüye gelmez, yalnızca toplu doluluk gelir.
  const liveTimer = useRef(null);
  const scheduleReload = useCallback(() => {
    if (liveTimer.current) return;
    liveTimer.current = setTimeout(() => {
      liveTimer.current = null;
      load();
    }, LIVE_RELOAD_MS);
  }, [load]);
  useEffect(
    () => () => {
      if (liveTimer.current) clearTimeout(liveTimer.current);
    },
    [],
  );
  const { status: hubStatus } = useParkingHub({ onSummaryUpdated: scheduleReload, onReconnected: load });

  const active = sessions.filter((s) => s.status === 'Active');
  const history = sessions
    .filter((s) => s.status !== 'Active')
    .sort((a, b) => new Date(b.entryTime) - new Date(a.entryTime));
  const upcoming = reservations.filter((r) => ['PendingPayment', 'Confirmed', 'CheckedIn'].includes(r.status));
  const totalSpent = totalPaid({ sessions, reservations, subscriptions });

  const onAdd = async (e) => {
    e.preventDefault();
    const n = normalizePlate(plate);
    const v = plateError(n);
    setPlateErr(v);
    if (v) return;
    if (vehicles.some((x) => normalizePlate(x.plate) === n)) {
      setPlateErr('Bu plaka zaten listenizde.');
      return;
    }
    setAdding(true);
    try {
      await addVehicle({ plate: n, nickname: nickname.trim() });
      setPlate('');
      setNickname('');
      toast.success('Araç eklendi.');
      const v2 = await getMyVehicles();
      setVehicles(Array.isArray(v2) ? v2 : []);
    } catch (err) {
      toast.error(err);
    } finally {
      setAdding(false);
    }
  };

  // Araç başına izin durumu: önce /api/vehicles/my içindeki disabledPermitStatus, yoksa başvurulardan en günceli
  const permitFor = (plateValue) => {
    const n = normalizePlate(plateValue);
    return [...permits]
      .filter((p) => normalizePlate(p.plate) === n)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
  };
  const vehiclePermitStatus = (v) => v.disabledPermitStatus ?? permitFor(v.plate)?.status ?? null;

  const onApplyPermit = async (e) => {
    e.preventDefault();
    const plateN = normalizePlate(permitForm.plate);
    const fail = (msg) => {
      setPermitErr(msg);
      return false;
    };
    if (!plateN) return fail('Başvuru için bir aracınızı seçin.');
    if (permitForm.holderName.trim().length < 3) return fail('İzin sahibinin adını ve soyadını yazın.');
    if (permitForm.documentNo.trim().length < 3) return fail('Engelli kartı / rapor belge numarasını yazın.');
    const existing = permitFor(plateN);
    if (existing && (existing.status === 'Pending' || isPermitValid(existing))) {
      return fail('Bu plaka için bekleyen veya onaylı bir başvuru zaten var.');
    }
    setPermitErr(null);
    setApplying(true);
    try {
      const created = await applyPermit({
        plate: plateN,
        holderName: permitForm.holderName.trim(),
        documentNo: permitForm.documentNo.trim(),
      });
      toast.success('Engelli izni başvurunuz alındı. Yönetici onayından sonra engelli park yerlerini kullanabilirsiniz.');
      setPermitForm((f) => ({ ...f, plate: '', documentNo: '' }));
      if (created && created.id) setPermits((list) => [created, ...list.filter((x) => x.id !== created.id)]);
      const [p2, v2] = await Promise.all([getMyPermits().catch(() => null), getMyVehicles().catch(() => null)]);
      if (Array.isArray(p2)) setPermits(p2);
      if (Array.isArray(v2)) setVehicles(v2);
      return true;
    } catch (err) {
      setPermitErr(err.message);
      return false;
    } finally {
      setApplying(false);
    }
  };

  const onDelete = async () => {
    setDeleting(true);
    try {
      await deleteVehicle(toDelete.id);
      setVehicles((list) => list.filter((v) => v.id !== toDelete.id));
      toast.success('Araç silindi.');
      setToDelete(null);
    } catch (err) {
      toast.error(err);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loading text="Paneliniz hazırlanıyor…" />;

  return (
    <div>
      <PageHeader
        icon="bi-speedometer2"
        title={`Merhaba, ${user?.fullName?.split(' ')[0] || 'Sürücü'}`}
        subtitle="İçerideki aracınız, ücretiniz, araçlarınız ve park geçmişiniz."
        actions={
          <>
            <Link to="/surucu/rezervasyon" className="btn btn-accent">
              <i aria-hidden="true" className="bi bi-calendar-plus me-2" />
              Yeni Rezervasyon
            </Link>
            <LiveBadge status={hubStatus} />
            <button type="button" className="btn btn-outline-primary" onClick={load} aria-label="Yenile" title="Yenile">
              <i aria-hidden="true" className="bi bi-arrow-clockwise" />
            </button>
          </>
        }
      />

      <ErrorAlert error={error} onRetry={load} className="mb-4" />

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <StatCard icon="bi-car-front" label="Araçlarım" value={vehicles.length} variant="primary" />
        </div>
        <div className="col-6 col-lg-3">
          <StatCard icon="bi-p-circle" label="Şu an içeride" value={active.length} variant="teal" />
        </div>
        <div className="col-6 col-lg-3">
          <StatCard icon="bi-calendar-check" label="Aktif rezervasyon" value={upcoming.length} variant="warning" />
        </div>
        <div className="col-6 col-lg-3">
          <StatCard icon="bi-wallet2" label="Toplam ödeme" value={formatCurrency(totalSpent)} variant="success" />
        </div>
      </div>

      <div className="row g-4">
        {/* Önce içerideki araç ve ücret (en sık bakılan), yanında araç listesi */}
        <div className="col-lg-7">
          <ActiveParkingCard active={active} upcoming={upcoming} />
        </div>
        <div className="col-lg-5">
          <VehiclesCard
            vehicles={vehicles}
            active={active}
            permitStatusOf={vehiclePermitStatus}
            plate={plate}
            onPlateChange={setPlate}
            nickname={nickname}
            onNicknameChange={setNickname}
            plateErr={plateErr}
            adding={adding}
            onSubmit={onAdd}
            onDelete={setToDelete}
          />
        </div>

        <div className="col-12">
          <ParkingHistoryCard history={history} />
        </div>

        <div className="col-12">
          <PermitCard
            vehicles={vehicles}
            permits={permits}
            permitStatusOf={vehiclePermitStatus}
            form={permitForm}
            onFormChange={setPermitForm}
            error={permitErr}
            applying={applying}
            onSubmit={onApplyPermit}
            holderPlaceholder={user?.fullName}
          />
        </div>
      </div>

      <ConfirmModal
        show={!!toDelete}
        title="Aracı sil"
        icon="bi-trash"
        variant="danger"
        confirmText="Aracı sil"
        busy={deleting}
        onConfirm={onDelete}
        onCancel={() => setToDelete(null)}
      >
        {toDelete && (
          <p className="mb-0">
            <PlateBadge plate={toDelete.plate} size="sm" /> plakalı araç listenizden kaldırılacak.
          </p>
        )}
      </ConfirmModal>
    </div>
  );
}

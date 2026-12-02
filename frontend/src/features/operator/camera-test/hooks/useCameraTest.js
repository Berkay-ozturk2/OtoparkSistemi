import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  assignAgent,
  getOccupancyLayouts,
  getVisionAgents,
  getVisionHealth,
  startAgent,
  stopAgent,
} from '../../../../api/vision';
import { useToast } from '../../../../components/Toast';
import { useLot } from '../../../../lot/LotContext';
import { AGENT_POLL_MS } from '../constants';
import { floorLabel, isRunning, toAgentList } from '../utils';

/**
 * Kamera ve Görüntü İşleme Testi sayfasının servis/ajan durumu:
 * sağlık bilgisi, ajan listesi (5 sn'de bir yoklanır), krokiler, seçili kamera,
 * ajan başlat/durdur ve otopark/kroki ataması.
 */
export function useCameraTest() {
  const toast = useToast();
  const { lots, lotName } = useLot();
  const [layouts, setLayouts] = useState([]);
  const [layoutsError, setLayoutsError] = useState(null);
  const [health, setHealth] = useState(null);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [h, a] = await Promise.all([getVisionHealth(), getVisionAgents()]);
      setHealth(h);
      const list = toAgentList(a);
      setAgents(list);
      setSelected((cur) => cur || list[0]?.id || null);
    } catch (err) {
      setError(err);
      setHealth(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(() => {
      getVisionAgents()
        .then((a) => setAgents(toAgentList(a)))
        .catch(() => {});
    }, AGENT_POLL_MS);
    return () => clearInterval(t);
  }, [load]);

  useEffect(() => {
    let alive = true;
    getOccupancyLayouts()
      .then((list) => {
        if (!alive) return;
        setLayouts(Array.isArray(list) ? list : []);
        setLayoutsError(null);
      })
      .catch((err) => alive && setLayoutsError(err));
    return () => {
      alive = false;
    };
  }, []);

  const layoutName = useMemo(() => {
    const map = Object.fromEntries(layouts.map((l) => [l.id, l]));
    return (id) => {
      const l = map[id];
      return l ? `${lotName(l.lotCode)} · ${floorLabel(l.floor)}` : id;
    };
  }, [layouts, lotName]);

  const refreshAgents = async () => setAgents(toAgentList(await getVisionAgents()));

  const assign = async (agent, target) => {
    setBusyId(agent.id);
    try {
      const info = await assignAgent(agent.id, target);
      const restarted = isRunning(agent) ? ' (kamera yeniden başlatıldı)' : '';
      toast.success(
        agent.type === 'Occupancy'
          ? `${agent.id} izlediği kroki: ${layoutName(info.layout)}${restarted}.`
          : `${agent.id} bağlandığı otopark: ${lotName(info.lotCode)}${restarted}.`,
      );
      await refreshAgents();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusyId(null);
    }
  };

  const toggleAgent = async (agent) => {
    setBusyId(agent.id);
    try {
      if (isRunning(agent)) {
        await stopAgent(agent.id);
        toast.info(`${agent.id} durduruldu.`);
      } else {
        // Aynı webcam'i kullanan diğer giriş/çıkış ajanı servis tarafından durdurulur (tek kamerayla test)
        const stopped =
          String(agent.type) === 'Gate'
            ? agents.filter(
                (o) => o.id !== agent.id && String(o.type) === 'Gate' && o.source === agent.source && isRunning(o),
              )
            : [];
        await startAgent(agent.id);
        setSelected(agent.id); // önizlemeyi başlatılan kameraya geçir
        toast.success(
          stopped.length
            ? `${agent.id} başlatıldı. Aynı kamerayı kullanan ${stopped.map((o) => o.id).join(', ')} durduruldu.`
            : `${agent.id} başlatıldı.`,
        );
      }
      await refreshAgents();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusyId(null);
    }
  };

  const selectedAgent = agents.find((a) => a.id === selected) || null;

  return {
    loading,
    error,
    reload: load,
    health,
    agents,
    lots,
    lotName,
    layouts,
    layoutsError,
    selected,
    selectedRunning: isRunning(selectedAgent),
    select: setSelected,
    busyId,
    assign,
    toggleAgent,
  };
}

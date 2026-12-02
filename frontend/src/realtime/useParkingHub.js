import { useEffect, useRef, useState } from 'react';
import { HubConnectionBuilder, HubConnectionState, LogLevel } from '@microsoft/signalr';
import { useQueryClient } from '@tanstack/react-query';
import { CONNECTION_RESTORED_EVENT, getToken } from '../api/client';
import { getServerConfig, subscribeServerConfig } from '../platform/bridge';
import { BACKOFF_BASE_MS, backoffDelay } from '../utils/backoff';
import { refreshAfterOutage } from '../queryClient';
import { applyHubEvent } from './hubQuerySync';

const hubUrlFor = (apiUrl) => `${apiUrl}/hubs/parking`;

/** Etkin hub adresi (canlı bağlama: sunucu adresi değişince güncellenir) */
export let HUB_URL = hubUrlFor(getServerConfig().apiUrl);

// Sözleşme bölüm 8 ve 11.5'teki olay adları
export const HUB_EVENTS = {
  SlotsUpdated: 'SlotsUpdated',
  SummaryUpdated: 'SummaryUpdated',
  GateEvent: 'GateEvent',
  ReviewQueueChanged: 'ReviewQueueChanged',
  AgentsUpdated: 'AgentsUpdated',
  ViolationDetected: 'ViolationDetected',
  ViolationResolved: 'ViolationResolved',
  PermitsChanged: 'PermitsChanged',
};

const HANDLER_KEYS = {
  SlotsUpdated: 'onSlotsUpdated',
  SummaryUpdated: 'onSummaryUpdated',
  GateEvent: 'onGateEvent',
  ReviewQueueChanged: 'onReviewQueueChanged',
  AgentsUpdated: 'onAgentsUpdated',
  ViolationDetected: 'onViolationDetected',
  ViolationResolved: 'onViolationResolved',
  PermitsChanged: 'onPermitsChanged',
};

// Bağlantıdan hiçbir zaman vazgeçilmez; bekleme üstel artar (bkz. utils/backoff.js).

/**
 * /hubs/parking SignalR bağlantısı.
 *
 * Ağ kopmalarına dayanıklıdır: SignalR'ın otomatik yeniden bağlanması ve o da düşerse kendi
 * döngümüz üstel geri çekilmeyle sürekli dener. Tarayıcı yeniden çevrimiçi olduğunda ya da REST
 * istekleri sunucuya yeniden ulaştığında bekleme kısaltılıp hemen denenir. Yeniden bağlanınca
 * onReconnected çağrılır ve ekrandaki tüm React Query sorguları tazelenir.
 *
 * Her olay önce React Query önbelleğine işlenir (realtime/hubQuerySync.js), sonra sayfanın
 * işleyicisi çağrılır; sayfa yalnızca yan etkilerle (ses, toast, bariyer) ilgilenir.
 *
 * @param {object} handlers  { onSlotsUpdated, onSummaryUpdated, onGateEvent, onReviewQueueChanged, onAgentsUpdated,
 *                            onViolationDetected, onViolationResolved, onPermitsChanged, onReconnected }
 * @param {object} options   { withAuth: bool } — true ise JWT ile bağlanır (operators grubu: plaka içeren olaylar)
 * @returns {{ status: 'connecting'|'connected'|'reconnecting'|'disconnected' }}
 */
export default function useParkingHub(handlers = {}, { withAuth = false, enabled = true } = {}) {
  const [status, setStatus] = useState('connecting');
  const [apiUrl, setApiUrl] = useState(() => getServerConfig().apiUrl);
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;
  const queryClient = useQueryClient();
  const queryClientRef = useRef(queryClient);
  queryClientRef.current = queryClient;

  const token = withAuth ? getToken() : null;

  // Sunucu adresi değişirse (masaüstü ayarları) bağlantı yeni adrese kurulur
  useEffect(
    () =>
      subscribeServerConfig((cfg) => {
        const next = (cfg || getServerConfig()).apiUrl;
        HUB_URL = hubUrlFor(next);
        setApiUrl(next);
      }),
    [],
  );

  useEffect(() => {
    if (!enabled) {
      setStatus('disconnected');
      return undefined;
    }

    let disposed = false;
    let retryTimer = null;
    let attempt = 0;

    const options = {};
    if (token) {
      // WebSocket bağlantısında ?access_token=<JWT> olarak eklenir
      options.accessTokenFactory = () => getToken() || '';
    }

    const connection = new HubConnectionBuilder()
      .withUrl(hubUrlFor(apiUrl), options)
      .withAutomaticReconnect({
        // İlk yeniden deneme hemen; sonra üstel. null dönülmediği için otomatik deneme bırakılmaz.
        nextRetryDelayInMilliseconds: (ctx) => backoffDelay(ctx.previousRetryCount),
      })
      .configureLogging(import.meta.env.DEV ? LogLevel.Warning : LogLevel.Error)
      .build();

    Object.entries(HANDLER_KEYS).forEach(([eventName, key]) => {
      connection.on(eventName, (payload) => {
        applyHubEvent(queryClientRef.current, eventName, payload);
        const fn = handlersRef.current?.[key];
        if (typeof fn === 'function') {
          try {
            fn(payload);
          } catch (err) {
            console.error(`[SignalR] ${eventName} işleyicisinde hata`, err);
          }
        }
      });
    });

    connection.onreconnecting(() => {
      if (!disposed) setStatus('reconnecting');
    });

    connection.onreconnected(() => {
      if (disposed) return;
      attempt = 0;
      setStatus('connected');
      refreshAfterOutage();
      handlersRef.current?.onReconnected?.();
    });

    const scheduleStart = () => {
      if (disposed) return;
      if (retryTimer) clearTimeout(retryTimer);
      attempt += 1;
      retryTimer = setTimeout(start, backoffDelay(attempt) || BACKOFF_BASE_MS);
    };

    // Otomatik yeniden bağlanma da kapanırsa (ör. sunucu yeniden başlatıldı) kendimiz yeniden başlatırız
    connection.onclose(() => {
      if (disposed) return;
      setStatus('disconnected');
      scheduleStart();
    });

    async function start() {
      retryTimer = null;
      if (disposed) return;
      if (connection.state !== HubConnectionState.Disconnected) return;
      setStatus(attempt === 0 ? 'connecting' : 'reconnecting');
      try {
        await connection.start();
        if (disposed) {
          connection.stop().catch(() => {});
          return;
        }
        const wasRetry = attempt > 0;
        attempt = 0;
        setStatus('connected');
        if (wasRetry) {
          refreshAfterOutage();
          handlersRef.current?.onReconnected?.();
        }
      } catch {
        if (disposed) return;
        setStatus('disconnected');
        scheduleStart();
      }
    }

    // Ağ geri geldi / REST sunucuya yeniden ulaştı: bekleyen geri çekilmeyi kısaltıp hemen dene
    const kick = () => {
      if (disposed || connection.state !== HubConnectionState.Disconnected || !retryTimer) return;
      clearTimeout(retryTimer);
      retryTimer = setTimeout(start, 0);
    };
    const onRestored = (e) => {
      if (!e.detail || e.detail.source === 'api') kick();
    };
    window.addEventListener('online', kick);
    window.addEventListener(CONNECTION_RESTORED_EVENT, onRestored);

    // Başlatmayı bir sonraki tura erteler: React StrictMode (geliştirme) efekti hemen kapatıp yeniden
    // açtığında ilk bağlantı hiç başlamaz; konsolda "stopped during negotiation" hatası oluşmaz.
    retryTimer = setTimeout(start, 0);

    return () => {
      disposed = true;
      if (retryTimer) clearTimeout(retryTimer);
      window.removeEventListener('online', kick);
      window.removeEventListener(CONNECTION_RESTORED_EVENT, onRestored);
      connection.stop().catch(() => {});
    };
  }, [token, enabled, apiUrl]);

  return { status };
}

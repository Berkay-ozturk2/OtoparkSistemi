import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getActiveSessions,
  getBackendAgents,
  getGateEvents,
  getReservations,
  getReviewQueue,
  getSlotDetail,
  getViolations,
  overrideSlot,
  resolveReview,
} from '../../api/operator';
import { applySlotsUpdated } from '../../realtime/hubQuerySync';
import { queryKeys } from './keys';
import { asArray } from './util';

/** UC-07 onay kuyruğu (lot verilmezse tüm otoparklar). ReviewQueueChanged ile tazelenir. */
export function useOperatorQueue(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.operator.reviewQueue(lot),
    queryFn: async () => asArray(await getReviewQueue(lot)),
    ...options,
  });
}

/** Son geçiş olayları (yeniden eskiye). GateEvent ile listenin başına eklenir. */
export function useGateEvents({ limit = 50, lot } = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.operator.gateEvents({ limit, lot }),
    queryFn: async () => asArray(await getGateEvents(limit, lot)),
    ...options,
  });
}

/** İçerideki araçlar; GateEvent sonrası tazelenir */
export function useActiveSessions(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.operator.activeSessions(lot),
    queryFn: async () => asArray(await getActiveSessions(lot)),
    ...options,
  });
}

/** Görevli rezervasyon listesi. Araç girişinde (GateEvent) durum değiştiği için tazelenir. */
export function useStaffReservations({ lot, when, plate } = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.operator.reservations({ lot, when, plate }),
    queryFn: async () => asArray(await getReservations({ lot, when, plate })),
    ...options,
  });
}

/** Görüntü ajanları; yanıt dizi ya da { agents } olabilir → her zaman dizi döner. AgentsUpdated ile güncellenir. */
export function useBackendAgents(options = {}) {
  return useQuery({
    queryKey: queryKeys.operator.agents(),
    queryFn: getBackendAgents,
    select: (x) => (Array.isArray(x) ? x : asArray(x?.agents)),
    ...options,
  });
}

/** Engelli yeri ihlalleri. 'Open' listesi ViolationDetected / ViolationResolved ile anında güncellenir. */
export function useViolations({ lot, status } = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.operator.violations({ lot, status }),
    queryFn: async () => asArray(await getViolations({ lot, status })),
    ...options,
  });
}

export function useSlotDetail(slotId, options = {}) {
  return useQuery({
    queryKey: queryKeys.operator.slotDetail(slotId),
    queryFn: () => getSlotDetail(slotId),
    ...options,
    enabled: slotId != null && options.enabled !== false,
  });
}

/**
 * El ile cep durumu düzeltme; başarıda kroki önbelleği SlotsUpdated gelmiş gibi güncellenir.
 * Yanıttaki durum istenenden farklı olabilir: rezervasyon saati gelen cep boş işaretlense de dolu kalır.
 */
export function useOverrideSlot() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ code, occupied, lot }) => overrideSlot(code, occupied, lot),
    onSuccess: (slot, { code, occupied, lot }) => {
      applySlotsUpdated(queryClient, [{ code, lotCode: lot, isOccupied: occupied, ...slot }]);
    },
  });
}

/** Onay kuyruğundaki okumayı onayla / reddet */
export function useResolveReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, correctedPlate, approve }) => resolveReview(id, { correctedPlate, approve }),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.operator.reviewQueueAll });
      queryClient.invalidateQueries({ queryKey: queryKeys.operator.gateEventsAll });
    },
  });
}

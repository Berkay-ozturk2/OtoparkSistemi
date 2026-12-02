import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  generateDemoData,
  getAbandoned,
  getAdminLots,
  getAuditLogs,
  getOccupancyReport,
  getPermits,
  getPrivacyRequests,
  getRevenueReport,
  getSettings,
  getTariffs,
  getUsers,
} from '../../api/admin';
import { getActiveSessions, getReviewQueue, getViolations } from '../../api/operator';
import { addDays, toDateInput } from '../../utils/format';
import { queryKeys } from './keys';
import { asArray } from './util';

const countOf = (r) => (r.status === 'fulfilled' && Array.isArray(r.value) ? r.value.length : null);
const valueOf = (r) => (r.status === 'fulfilled' ? r.value : null);

/**
 * Yönetim paneli özeti: bugünkü gelir, 7 günlük gelir/doluluk, bekleyen işler.
 * Uç noktalar bağımsız yüklenir; biri düşse de diğerleri gösterilir (hatalar `errors` listesinde).
 * GateEvent, ihlal, onay kuyruğu ve izin olaylarında (birleştirilerek) tazelenir.
 *
 * @param {string} [lot]  '' / undefined = tüm otoparklar
 * @returns data: { stats, weekRevenue, weekOccupancy, errors }
 */
export function useAdminDashboard(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.dashboard(lot),
    queryFn: async () => {
      const today = toDateInput(new Date());
      const weekAgo = toDateInput(addDays(new Date(), -6));
      const l = lot || undefined;
      const [todayRev, weekRev, weekOcc, abandoned, active, queue, viol, permits] = await Promise.allSettled([
        getRevenueReport({ from: today, to: today, groupBy: 'day', lot: l }),
        getRevenueReport({ from: weekAgo, to: today, groupBy: 'day', lot: l }),
        getOccupancyReport({ from: weekAgo, to: today, lot: l }),
        getAbandoned(l),
        getActiveSessions(l),
        getReviewQueue(l),
        getViolations({ lot: l, status: 'Open' }),
        getPermits('Pending'),
      ]);
      return {
        stats: {
          todayRevenue: valueOf(todayRev)?.total ?? null,
          todayCount: valueOf(todayRev)?.count ?? null,
          abandoned: countOf(abandoned),
          active: countOf(active),
          pending: countOf(queue),
          violations: countOf(viol),
          permits: countOf(permits),
        },
        weekRevenue: valueOf(weekRev),
        weekOccupancy: valueOf(weekOcc),
        errors: [todayRev, weekRev, weekOcc, abandoned, active, queue]
          .filter((r) => r.status === 'rejected')
          .map((r) => r.reason),
      };
    },
    ...options,
  });
}

export function useTariffs(options = {}) {
  return useQuery({ queryKey: queryKeys.admin.tariffs(), queryFn: async () => asArray(await getTariffs()), ...options });
}

export function useSettings(options = {}) {
  return useQuery({ queryKey: queryKeys.admin.settings(), queryFn: getSettings, ...options });
}

export function useUsers(options = {}) {
  return useQuery({ queryKey: queryKeys.admin.users(), queryFn: async () => asArray(await getUsers()), ...options });
}

export function useAbandoned(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.abandoned(lot),
    queryFn: async () => asArray(await getAbandoned(lot)),
    ...options,
  });
}

export function useOccupancyReport({ from, to, lot } = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.occupancyReport({ from, to, lot }),
    queryFn: () => getOccupancyReport({ from, to, lot }),
    ...options,
    enabled: !!from && !!to && options.enabled !== false,
  });
}

export function useRevenueReport({ from, to, groupBy = 'day', lot } = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.revenueReport({ from, to, groupBy, lot }),
    queryFn: () => getRevenueReport({ from, to, groupBy, lot }),
    ...options,
    enabled: !!from && !!to && options.enabled !== false,
  });
}

export function useAuditLogs(limit = 100, options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.auditLogs(limit),
    queryFn: async () => asArray(await getAuditLogs(limit)),
    ...options,
  });
}

export function usePrivacyRequests(options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.privacyRequests(),
    queryFn: async () => asArray(await getPrivacyRequests()),
    ...options,
  });
}

/** Engelli izinleri; PermitsChanged ile tazelenir */
export function usePermits(status, options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.permits(status),
    queryFn: async () => asArray(await getPermits(status)),
    ...options,
  });
}

/** Yönetim otopark listesi (pasifler dâhil) */
export function useAdminLots(options = {}) {
  return useQuery({ queryKey: queryKeys.admin.lots(), queryFn: async () => asArray(await getAdminLots()), ...options });
}

/** Demo verisi üretir; ardından yönetim, operatör ve otopark sorguları tazelenir */
export function useGenerateDemoData() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: generateDemoData,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.parking.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.operator.all });
    },
  });
}

import { useQuery } from '@tanstack/react-query';
import { getMyPermits, getMyReservations, getMySessions, getMyVehicles } from '../../api/driver';
import { queryKeys } from './keys';
import { asArray } from './util';

export function useMyVehicles(options = {}) {
  return useQuery({
    queryKey: queryKeys.driver.vehicles(),
    queryFn: async () => asArray(await getMyVehicles()),
    ...options,
  });
}

export function useMyReservations(options = {}) {
  return useQuery({
    queryKey: queryKeys.driver.reservations(),
    queryFn: async () => asArray(await getMyReservations()),
    ...options,
  });
}

export function useMySessions(options = {}) {
  return useQuery({
    queryKey: queryKeys.driver.sessions(),
    queryFn: async () => asArray(await getMySessions()),
    ...options,
  });
}

/** Sürücünün engelli izni başvuruları; PermitsChanged ile tazelenir */
export function useMyPermits(options = {}) {
  return useQuery({
    queryKey: queryKeys.driver.permits(),
    queryFn: async () => asArray(await getMyPermits()),
    ...options,
  });
}

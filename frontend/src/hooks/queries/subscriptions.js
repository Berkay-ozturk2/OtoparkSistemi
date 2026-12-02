import { useQuery } from '@tanstack/react-query';
import { getSubscriptionReport, getSubscriptions } from '../../api/subscriptions';
import { queryKeys } from './keys';
import { asArray } from './util';

export function useSubscriptions({ status, lot } = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.subscriptions.list({ status, lot }),
    queryFn: async () => asArray(await getSubscriptions({ status, lot })),
    ...options,
  });
}

export function useSubscriptionReport({ year, lot } = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.subscriptions.report({ year, lot }),
    queryFn: () => getSubscriptionReport({ year, lot }),
    ...options,
  });
}

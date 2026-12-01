// useQuittanceTrancheCumul.ts
import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { quittanceTrancheApi } from './quittance-tranche.api'

export const CUMUL_QUERY_KEY = 'quittanceTranchesCumul'

export function useQuittanceTrancheCumul(quittanceId: MaybeRefOrGetter<number | undefined>) {
  const quittanceTrancheCumul = useQuery({
    queryKey: computed(() => [CUMUL_QUERY_KEY, toValue(quittanceId)] as const),
    queryFn: () => quittanceTrancheApi.getCumul(toValue(quittanceId)!),
    enabled: computed(() => !!toValue(quittanceId)),
  })

  return {
    quittanceTrancheCumul,
  }
}
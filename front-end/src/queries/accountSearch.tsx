import type AccountSummary from '@src/types/AccountSummary'
import { annotateM2FieldValue } from '@src/utils/annotations'
import fetchData from '@src/utils/fetchData'
import { stringifySearchParams } from '@src/utils/stringifySearchParams'
import { queryOptions, useQuery } from '@tanstack/react-query'

export const fetchAccounts = async (
  eventId: string,
  accountIds?: string | string[] | null
): Promise<AccountSummary[] | []> => {
  const searchParam = stringifySearchParams({ cons_acct_num: accountIds })
  const url = `/api/events/${eventId}/account/${searchParam}`
  const data = await fetchData<AccountSummary[] | []>(url, 'accounts')
  // Add annotations for portfolio and account type fields
  for (const acct of data) {
    acct.port_type = annotateM2FieldValue('port_type', acct.port_type) as string
    acct.acct_type = annotateM2FieldValue('acct_type', acct.acct_type) as string
  }
  return data
}

export const accountsQueryOptions = (
  eventId: string,
  accountIds?: string | string[] | null
) =>
  queryOptions({
    queryKey: ['events', eventId, 'accounts', accountIds],
    queryFn: async () => fetchAccounts(eventId, accountIds)
  })

export const useAccounts = (eventId: string, accountIds: string | string[]) =>
  useQuery(accountsQueryOptions(eventId, accountIds))

import type { EvaluatorSearch } from '@src/pages/Evaluator/utils/evaluatorSearchSchema'
import type EvaluatorHits from '@src/types/EvaluatorHits'
import { annotateAccountRecords } from '@src/utils/annotations'
import fetchData from '@src/utils/fetchData'
import { stringifySearchParams } from '@src/utils/stringifySearchParams'
import { keepPreviousData, queryOptions, useQuery } from '@tanstack/react-query'

export const fetchEvaluatorHits = async (
  eventId: string,
  evaluatorId: string,
  searchParams: object
): Promise<EvaluatorHits> => {
  const queryString = stringifySearchParams(searchParams)
  const url = `/api/events/${eventId}/evaluator/${evaluatorId}/${queryString}`
  const data: EvaluatorHits = await fetchData(url, 'hits')
  return { count: data.count, hits: annotateAccountRecords(data.hits) }
}

export const evaluatorHitsQueryOptions = (
  eventId: string,
  evaluatorId: string,
  query: EvaluatorSearch,
  additionalParams: object = {}
) => {
  const queryObj: Partial<EvaluatorSearch> =
    query.view === 'all' ? { ...query } : { view: 'sample' }
  if (query.view === 'all') {
    // Remove dofd / date_closed param if === 'any' because it is
    // functionally the same as having no filter
    if (queryObj.dofd === 'any') delete queryObj.dofd
    if (queryObj.date_closed === 'any') delete queryObj.date_closed
  }
  const key = ['event', eventId, 'evaluator', evaluatorId, 'query', queryObj]

  return queryOptions({
    queryKey: key,
    queryFn: async () => fetchEvaluatorHits(eventId, evaluatorId, queryObj),
    staleTime: 60 * 1000,
    placeholderData: keepPreviousData,
    retry: 1,
    ...additionalParams
  })
}

export const useEvaluatorResults = (
  eventId: number | string,
  evaluatorId: number | string,
  query: EvaluatorSearch,
  additionalParams?: object
) =>
  useQuery(
    evaluatorHitsQueryOptions(
      String(eventId),
      String(evaluatorId),
      query,
      additionalParams
    )
  )

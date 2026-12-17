import Loader from '@src/components/Loader/Loader'
import { Toggle } from '@src/components/Toggle/Toggle'
import { EvaluatorSearch } from '@src/pages/Evaluator/utils/evaluatorSearchSchema'
import { useEvaluatorFacets } from '@src/queries/evaluatorFacets'
import { useUIStore } from '@src/store'
import { useSearch } from '@tanstack/react-router'
import { type ReactElement } from 'react'

export const getAccountDetailsFilterMessage = (
  initialCountsError = false,
  dynamicCountsError = false
) => {
  if (initialCountsError) {
    return 'Filter counts are not currently available. Try refreshing the page or contact an admin if the problem persists.'
  }
  return dynamicCountsError
    ? 'Updated filter counts are not currently available. Try refreshing the page or contact an admin if the problem persists.'
    : 'Filter counts may be slow to update for evaluators with more than 1 million results.'
}

interface FilterToggleProps {
  evaluatorId: string
  eventId: string | number
}

export default function FilterToggle({
  evaluatorId,
  eventId
}: FilterToggleProps): ReactElement {
  // Get the query params for current evaluator view
  const query: EvaluatorSearch = useSearch({ strict: false })

  // Set state for showing filter counts
  const {
    initialDynamicFilterState,
    showDynamicFilterCounts,
    setShowDynamicFilterCounts,
    setInitialDynamicFilterState
  } = useUIStore()

  if (!initialDynamicFilterState) {
    setShowDynamicFilterCounts(true)
    setInitialDynamicFilterState()
  }

  const onClick = () => {
    setShowDynamicFilterCounts(!showDynamicFilterCounts)
  }

  // Fetch initial counts to determine which filters / groups should be shown as inactive.
  const { isLoading: isLoadingInitialFacets, isError: isInitialFacetsError } =
    useEvaluatorFacets(eventId, evaluatorId, undefined)

  // Start fetching filtered counts if we're showing them.
  const { isError: isFilteredFacetsError } = useEvaluatorFacets(
    eventId,
    evaluatorId,
    query,
    {
      enabled: showDynamicFilterCounts
    }
  )

  if (isLoadingInitialFacets) {
    return (
      <div className='loader__wrapper'>
        <Loader message='' hasBackground={false} isOverlay={false}>
          <div data-testid='filter-loader'>
            <p>Loading initial filter counts.</p>
          </div>
        </Loader>
      </div>
    )
  }

  const message = getAccountDetailsFilterMessage(
    isInitialFacetsError,
    isFilteredFacetsError
  )

  return (
    <>
      <Toggle
        label='Update counts as you filter'
        id='show-dynamic-counts'
        checked={showDynamicFilterCounts && !isInitialFacetsError && !isFilteredFacetsError}
        onChange={onClick}
        disabled={isFilteredFacetsError || isInitialFacetsError}
      />
      <p data-testid='counts-message' className='u-mb20'>
        {message}
      </p>
    </>
  )
}

import Loader from '@src/components/Loader/Loader'
import { Toggle } from '@src/components/Toggle/Toggle'
import { FILTER_VALUES } from '@src/constants/annotationLookups'
import CheckboxFilterSection from '@src/pages/Evaluator/filters/components/Checkbox/CheckboxFilterSection'
import { EvaluatorSearch } from '@src/pages/Evaluator/utils/evaluatorSearchSchema'
import { useEvaluatorFacets } from '@src/queries/evaluatorFacets'
import { useUIStore } from '@src/store'
import { useSearch } from '@tanstack/react-router'
import { type ReactElement } from 'react'

const hitsLimit = 999_999

export const getAccountDetailsFilterMessage = (
  showingDynamicCounts = true,
  dynamicCountsUnavailable = false,
  initialCountsError = false,
  dynamicCountsError = false
) => {
  if (dynamicCountsUnavailable) {
    return 'Dynamic filter counts may not load for evaluators with over a million results.'
  }
  if (initialCountsError) {
    return 'Filter counts are not currently available. Try refreshing the page or contact an admin if the problem persists.'
  }
  if (dynamicCountsError) {
    return 'Dynamic filter counts are not currently available. Try refreshing the page or contact an admin if the problem persists.'
  }
  return showingDynamicCounts
    ? 'Uncheck to show initial filter counts if dynamic counts are taking too long to load.'
    : 'Showing initial filter counts. Check box to update counts when filters are applied.'
}

export const checkboxFilters = Object.keys(
  FILTER_VALUES
) as (keyof typeof FILTER_VALUES)[]

interface FilterCountsData {
  evaluatorId: string
  eventId: string | number
  hitsCount: number
}

export default function AccountDetailFilters({
  evaluatorId,
  eventId,
  hitsCount = 0
}: FilterCountsData): ReactElement {
  const overHitsLimit = hitsCount > hitsLimit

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
    setShowDynamicFilterCounts(!overHitsLimit)
    setInitialDynamicFilterState()
  }

  const onClick = () => {
    setShowDynamicFilterCounts(!showDynamicFilterCounts)
  }

  // Fetch initial counts to determine which filters / groups should be shown as inactive.
  const {
    data: initialFacets,
    isLoading: isLoadingInitialFacets,
    isError: isInitialFacetsError
  } = useEvaluatorFacets(eventId, evaluatorId, undefined)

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

  const counts = initialFacets?.facets

  const message = getAccountDetailsFilterMessage(
    showDynamicFilterCounts,
    overHitsLimit,
    isInitialFacetsError,
    isFilteredFacetsError
  )

  return (
    <div className='filter-toggle-section'>
      <div className='u-mb5 u-mt15'>
        <Toggle
          label='Show dynamic filter counts'
          id='show-dynamic-counts'
          checked={
            !isInitialFacetsError &&
            !isFilteredFacetsError &&
            showDynamicFilterCounts
          }
          onChange={onClick}
          disabled={isFilteredFacetsError || isInitialFacetsError} // || overHitsLimit
        />
      </div>
      <p data-testid='counts-message' className='u-mb20'>
        {message}
      </p>
      {checkboxFilters.map(field => {
        return (
          <CheckboxFilterSection
            key={field}
            field={field}
            showCounts={!isInitialFacetsError}
            initialCounts={counts ? counts[field] : {}}
            isRequired={field == 'acct_stat'}
          />
        )
      })}
    </div>
  )
}

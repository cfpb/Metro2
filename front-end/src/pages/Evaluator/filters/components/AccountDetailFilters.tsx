import Loader from '@src/components/Loader/Loader'
import { FILTER_VALUES } from '@src/constants/annotationLookups'
import CheckboxFilterSection from '@src/pages/Evaluator/filters/components/Checkbox/CheckboxFilterSection'
import { useEvaluatorFacets } from '@src/queries/evaluatorFacets'
import { type ReactElement } from 'react'

export const checkboxFilters = Object.keys(
  FILTER_VALUES
) as (keyof typeof FILTER_VALUES)[]

interface FilterCountsData {
  evaluatorId: string
  eventId: string | number
}

export default function AccountDetailFilters({
  evaluatorId,
  eventId
}: FilterCountsData): ReactElement {
  // Fetch initial counts to determine which filters / groups should be shown as inactive.
  const {
    data: initialFacets,
    isLoading: isLoadingInitialFacets,
    isError: isInitialFacetsError
  } = useEvaluatorFacets(eventId, evaluatorId, undefined)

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

  return (
    <div className=''>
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

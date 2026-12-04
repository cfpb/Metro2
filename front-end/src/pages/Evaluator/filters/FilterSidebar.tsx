import type { ReactElement } from 'react'
import AccountDetailFilters from './components/AccountDetailFilters'
import EvaluatorBooleanFilter from './components/BooleanFilter'
import type { currencyRangeField } from './components/RangeFilter'
import EvaluatorRangeFilter from './components/RangeFilter'
import './FilterSidebar.scss'

interface FilterSidebarData {
  evaluatorId: string
  eventId: string | number
  hitsCount: number
}

export default function FilterSidebar({
  hitsCount,
  eventId,
  evaluatorId
}: FilterSidebarData): ReactElement {
  return (
    <div className='results__sidebar sidebar'>
      <div className='sidebar-background'>
        <fieldset
          className='o-form__fieldset filter-sidebar'
          data-testid='evaluator-filter-container'>
          <div className='block block--sub block--flush-top'>
            <h2 className='h3'>Account details</h2>
            <AccountDetailFilters
              eventId={eventId}
              evaluatorId={evaluatorId}
              hitsCount={hitsCount}
            />
            <div className='block block--sub'>
              <h2 className='h3'>Dates</h2>
              <EvaluatorBooleanFilter
                field='dofd'
                header='Date of first delinquency (DOFD)'
                checkboxLabel='DOFD'
              />
              <EvaluatorBooleanFilter
                field='date_closed'
                header='Date closed'
                checkboxLabel='date closed'
              />
            </div>
            <div className='block block--sub'>
              <h2 className='h3'>Amounts</h2>
              {['amt_past_due', 'current_bal'].map(field => (
                <EvaluatorRangeFilter
                  key={field}
                  field={field as currencyRangeField}
                />
              ))}
            </div>
          </div>
        </fieldset>
      </div>
    </div>
  )
}

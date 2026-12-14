import { Icon } from '@cfpb/design-system-react'
import FilterToggle from '@src/pages/Evaluator/filters/components/FilterToggle'
import { useUIStore } from '@src/store'
import type { ReactElement } from 'react'
import AccountDetailFilters from './components/AccountDetailFilters'
import EvaluatorBooleanFilter from './components/BooleanFilter'
import type { currencyRangeField } from './components/RangeFilter'
import EvaluatorRangeFilter from './components/RangeFilter'
import './FilterSidebar.scss'

interface FilterSidebarData {
  evaluatorId: string
  eventId: string | number
}

export default function FilterSidebar({
  eventId,
  evaluatorId
}: FilterSidebarData): ReactElement {
  const { showFilters, setShowFilters } = useUIStore()
  const openClass = showFilters ? ' filter-panel-toggle--open' : ''

  return (
    <aside
      className={`results__sidebar sidebar ${showFilters ? '' : 'results__sidebar--closed'}`}>
      <div className='sidebar-container'>
        <fieldset
          className='o-form__fieldset filter-sidebar'
          data-testid='evaluator-filter-container'>
          <div className='block block--sub block--flush-top'>
            <section
              className={`refine-panel__toggle filter-panel-toggle${openClass}`}>
              <button
                type='button'
                className='refine-panel__toggle-button filter-panel-toggle__header'
                onClick={() => setShowFilters(!showFilters)}
                title={showFilters ? 'Hide filter panel' : 'Show filter panel'}
                aria-label={showFilters ? 'Hide filter panel' : 'Show filter panel'}
                aria-expanded={showFilters}>
                <span className='refine-panel__toggle-icon refine-panel__toggle-icon--desktop'>
                  <Icon name={showFilters ? 'left' : 'right'} isPresentational />
                </span>
              </button>
            </section>
            <section className='filter-content'>
              <h2>Filter results</h2>
              <section className='filter-toggle-section'>
                <FilterToggle eventId={eventId} evaluatorId={evaluatorId} />
              </section>
              <h2 className='h3'>Account details</h2>
              <AccountDetailFilters eventId={eventId} evaluatorId={evaluatorId} />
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
            </section>
          </div>
        </fieldset>
      </div>
    </aside>
  )
}

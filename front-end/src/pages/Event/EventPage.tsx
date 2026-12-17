import { WellContainer } from '@cfpb/design-system-react'
import LocatorBar from '@src/components/LocatorBar/LocatorBar'
import Table from '@src/components/Table/Table'
import { useEventSuspense } from '@src/queries/event'
import { formatDateRange } from '@src/utils/formatDates'
import { formatNumber, isNumeric } from '@src/utils/formatNumbers'
import { getRouteApi, Link } from '@tanstack/react-router'
import type { ReactElement } from 'react'
import EventDownloader from './components/EventDownloader'
import getColumnDefinitions from './utils/getColDefs'

export default function EventPage(): ReactElement {
  const { eventId } = getRouteApi('/events/$eventId').useParams()
  const data = useEventSuspense(eventId)
  const dateRange = formatDateRange(
    data.date_range_start,
    data.date_range_end,
    'text'
  )
  const evaluators = data.evaluators.toSorted((a, b) => b.hits - a.hits)

  return (
    <>
      <LocatorBar heading={data.name} icon='bank-round'>
        <>
          {dateRange ? <div>Data from {dateRange}</div> : null}
          {isNumeric(data.total_tradelines) ?  (
            <div>
              Total tradelines evaluated: {formatNumber(data.total_tradelines)}
            </div>
          ) : null}
          {isNumeric(data.total_accounts) ? (
            <div>
              Total consumer accounts: {formatNumber(data.total_accounts)}
            </div>
          ) : null}
        </>
      </LocatorBar>
      <div className='block block--sub'>
        <div className='row'>
          <WellContainer
            data-testid='account-search-container'
            className='account-search-container'>
            <h3>Find an account</h3>
            <p>
              {`Our new account search lets you enter the account number of the account, or accounts, that you're looking for. Then, you can either view the account data or download the results.`}{' '}
            </p>
            <Link
              to='/events/$eventId/accounts'
              params={{ eventId }}
              data-testid='account-search-link'>
              Try the new account search
            </Link>
          </WellContainer>
        </div>
        <div className='row row--action u-mt45'>
          <h2 className='u-mb0'>Evaluator results</h2>
          <EventDownloader rows={evaluators} eventName={data.name} />
        </div>
        <div className='row row--content'>
          <Table
            defaultSort={['-hits']}
            rows={evaluators}
            columnDefinitions={getColumnDefinitions(eventId)}
            height='full'
            resizableColumns={false}
            // sizeColumnsToFit
            // autosizeCols={['id']}
            columnProps={{wrapHeaderText: true, minWidth: 150, initialWidth: null}}
          />
        </div>
      </div>
    </>
  )
}

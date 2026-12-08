import LocatorBar from '@src/components/LocatorBar/LocatorBar'
import AccountSearchBar from '@src/pages/Account/AccountSearchPage/components/AccountSearchBar'
import AccountSearchResults from '@src/pages/Account/AccountSearchPage/components/AccountSearchResults'
import { AccountSearchSchema } from '@src/pages/Account/AccountSearchPage/utils/accountSearchSchema'
import { useEventSuspense } from '@src/queries/event'
import { formatDateRange } from '@src/utils/formatDates'
import { getRouteApi, useSearch } from '@tanstack/react-router'
import { type ReactElement } from 'react'

export default function AccountSearchPage(): ReactElement {
  const { cons_acct_num }: AccountSearchSchema = useSearch({ strict: false })

  // Get event data
  const { eventId } = getRouteApi('/events/$eventId/accounts').useParams()
  const eventData = useEventSuspense(eventId)

  const dateRange = formatDateRange(
    eventData.date_range_start,
    eventData.date_range_end,
    'text'
  )

  return (
    <div className='account-search'>
      <LocatorBar
        heading='Account search'
        breadcrumbs={[
          {
            to: `/events/${String(eventData.id)}`,
            label: 'Event results'
          }
        ]}>
        <div>
          Data from {eventData.name} {dateRange ? `from ${dateRange}` : undefined}
        </div>
      </LocatorBar>
      <div className='loader__wrapper'>
        <div className='row row--content row--summary u-mt0'>
          <div className='u-mt30'>
            <AccountSearchBar accountIds={cons_acct_num} eventId={eventData.id} />
          </div>
        </div>

        {Array.isArray(cons_acct_num) && cons_acct_num.length > 0 ? (
          <AccountSearchResults accountIds={cons_acct_num} eventId={eventData.id} />
        ) : null}
      </div>
    </div>
  )
}

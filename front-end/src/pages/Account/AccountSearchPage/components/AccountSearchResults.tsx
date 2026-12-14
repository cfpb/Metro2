import { Alert } from '@cfpb/design-system-react'
import CopyUrl from '@src/components/CopyUrl'
import Loader from '@src/components/Loader/Loader'
import Table from '@src/components/Table/Table'
import { Link } from '@tanstack/react-router'

import ErrorMessage from '@src/components/Error/ErrorMessage'
import { useAccounts } from '@src/queries/accountSearch'
import { type ReactElement } from 'react'
import './AccountSearchResults.scss'

interface AccountSearchProperties {
  accountIds: string[]
  eventId: string | number
}

export default function AccountSearchResults({
  accountIds,
  eventId
}: AccountSearchProperties): ReactElement | null {
  // Fetch the data for these accounts
  const { data, isError, isFetching } = useAccounts(String(eventId), accountIds)

  // Show loader if data is being fetched
  if (isFetching) {
    return <Loader message='Searching for accounts' />
  }

  if (isError) {
    return (
      <ErrorMessage
        title="We couldn't load your search results"
        description='Reload the page to try again. If the problem continues, try a simpler search or save the URL for later and contact an administrator.'
        primaryAction={<CopyUrl />}
        emailSubject='Account search error'
        isEmailLinkButton={false}
      />
    )
  }

  // Generate colDefs
  const colDefs = [
    {
      field: 'cons_acct_num',
      headerName: 'Account number',
      cellRenderer: ({ value }: { value: string }): ReactElement => (
        <Link
          to='/events/$eventId/accounts/$accountId'
          params={{ accountId: value, eventId: String(eventId) }}
          className='a-link'
          target='_blank'>
          {value}
        </Link>
      )
    },
    { field: 'port_type', headerName: 'Portfolio type' },
    { field: 'acct_type', headerName: 'Account type' }, //tooltipField: 'acct_type'
    {
      field: 'total_records',
      headerName: 'Number of records',
      type: 'formattedNumberRight'
    },
    {
      field: 'total_hits',
      headerName: 'Total number of hits',
      type: 'formattedNumberRight'
    }
  ]

  // Check if any searched-for accounts are missing in the data from the API
  const notFoundAccounts = new Set()
  let foundAccounts = new Set()

  if (data) {
    foundAccounts = new Set(data.map(acct => acct.cons_acct_num))
    for (const acct of accountIds) {
      if (!foundAccounts.has(acct)) {
        notFoundAccounts.add(acct)
      }
    }
  }

  // Only show results when data has been returned
  const showResults = data && data.length > 0

  // Not found accounts messaging
  const showNotFoundMessage = notFoundAccounts.size > 0
  const pluralized = notFoundAccounts.size === 1 ? '' : 's'

  // Found accounts messaging
  const foundCount = foundAccounts.size
  const resultsMessage =
    foundCount > 1
      ? `Showing 1 - ${foundCount} of ${foundCount} results`
      : `Showing 1 result`

  return (
    <>
      {showNotFoundMessage ? (
        <div className='row row--content u-mt30'>
          <Alert
            message={`At least one account couldn't be found`}
            status='warning'
            data-testid='account-not-found-message'>
            <p>
              {`If you believe you are seeing this in error, please double check the
              account number${pluralized}. If you need additional assistance, please contact an
              admin for help.`}
            </p>
            <p>
              {`We can't find account${pluralized}: ${[...notFoundAccounts].toSorted().join(', ')} `}
            </p>
          </Alert>
        </div>
      ) : null}

      {showResults ? (
        <div data-testid='account-search-results'>
          <div className='row row--action u-mt30 u-mb0'>
            <h2 className='u-mb0'>Matching account results</h2>
          </div>
          <div
            className='row row--background u-mb0'
            data-testid='account-search-results-message'>
            {resultsMessage}
          </div>
          <div className='row row--content u-mt0'>
            <Table
              rows={data}
              columnDefinitions={colDefs}
              height='full'
              isLoading={isFetching}
              resizableColumns={false}
              sizeColumnsToFit
              columnProps={{wrapHeaderText: true, minWidth: 150, initialWidth: null}}
            />
          </div>
        </div>
      ) : null}
    </>
  )
}

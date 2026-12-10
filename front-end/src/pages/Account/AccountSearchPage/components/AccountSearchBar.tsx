import { Button, Icon, TextArea, WellContainer } from '@cfpb/design-system-react'
import { useAccounts } from '@src/queries/accountSearch'
import { getSanitizedArrayFromString } from '@src/utils/getSanitizedArrayFromString'
import { useNavigate } from '@tanstack/react-router'
import { useRef, type ReactElement } from 'react'
import './AccountSearchBar.scss'
interface AccountSearchBarProperties {
  accountIds?: string[] | null
  eventId: string | number
}

export default function AccountSearchBar({
  accountIds = [],
  eventId
}: AccountSearchBarProperties): ReactElement {
  const inputReference = useRef<HTMLTextAreaElement>(null)
  const hasSearchTerms = !!accountIds?.length
  const initialValue = hasSearchTerms ? accountIds.join(', ') : ''

  // If there are account ids in the query params, access the request for account data
  // and see if it has errored. If it has, we want to refresh the query cache if
  // the user tries to resubmit their search. (For now we do that by reloading
  // the page, but we could also directly clear the cache.)
  const { isError } = useAccounts(String(eventId), accountIds, {
    enabled: hasSearchTerms
  })

  const navigate = useNavigate()

  const submitSearch = () => {
    if (!inputReference.current) return

    // Get the value from the search input
    const searchString = inputReference.current.value

    // Sanitize the search input value and convert to array
    const searchIds = getSanitizedArrayFromString(searchString)

    // If the API request for the data failed and the search value hasn't changed,
    // reload the page
    if (isError && JSON.stringify(searchIds) === JSON.stringify(accountIds)) {
      location.reload()
    }

    // Navigate to account search page with account ids in querystring
    void navigate({
      resetScroll: false,
      to: '/events/$eventId/accounts',
      params: { eventId: String(eventId) },
      search: () => {
        return searchIds.length === 0
          ? {}
          : {
              cons_acct_num: [...new Set(searchIds)]
            }
      }
    })
  }

  const handleReset = (event: React.BaseSyntheticEvent) => {
    event.preventDefault()
    if (inputReference.current) inputReference.current.value = ''
  }

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    submitSearch()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter') {
      return
    }

    event.preventDefault()
    submitSearch()
  }

  return (
    <WellContainer className='account-search-container'>
      <form
        onSubmit={handleSubmit}
        onReset={handleReset}
        data-testid='account-search-bar'>
        <h3 data-testid='account-search-heading'>Find an account</h3>
        <p>
          {`Enter the account number, or numbers, you're looking for. To search for
        multiple accounts, ensure all account numbers are separated by commas.`}
        </p>
        <div className='o-search-input o-search-input--expandable-textarea'>
          <div className='o-search-input__input' key={initialValue ?? ''}>
            <label className='o-search-input__input-label' htmlFor='SearchInput'>
              <Icon name='search' />
            </label>
            <TextArea
              id='SearchInput'
              name='SearchInput'
              ref={inputReference}
              placeholder=''
              defaultValue={initialValue ?? ''}
              data-testid='account-search-input'
              onKeyDown={handleKeyDown}
            />
            <button
              aria-label='Clear search'
              title='Clear search'
              type='reset'
              data-testid='account-search-reset-button'>
              <Icon name='error' />
            </button>
          </div>
          <Button
            aria-label='Search for accounts'
            label='Search'
            type='submit'
            data-testid='account-search-submit-button'
          />
        </div>
      </form>
    </WellContainer>
  )
}

import { Button, Icon, TextArea, WellContainer } from '@cfpb/design-system-react'
import { sanitizeAccountString } from '@src/pages/Account/AccountSearchPage/utils/sanitizeAccountString'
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
  const initialValue = accountIds?.length ? accountIds.join(', ') : ''

  const navigate = useNavigate()

  const submitSearch = () => {
    if (!inputReference.current) return

    // Get the value from the search input
    const searchString = inputReference.current.value

    // Sanitize the search string
    const sanitizedSearchString = sanitizeAccountString(searchString)

    // Break string into individual account numbers
    const accountIds = [...new Set(sanitizedSearchString.split(','))]

    // Navigate to account search page with account ids in querystring
    void navigate({
      resetScroll: false,
      to: '/events/$eventId/accounts',
      params: { eventId: String(eventId) },
      search: () => {
        return accountIds.length === 0
          ? {}
          : {
              cons_acct_num: accountIds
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

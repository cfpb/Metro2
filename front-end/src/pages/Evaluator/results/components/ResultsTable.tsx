import Table from '@src/components/Table/Table'
import type AccountRecord from '@src/types/AccountRecord'
import type Event from '@src/types/Event'
import { useMemo, type ReactElement } from 'react'
import getEvaluatorColDefs from '../utils/getColDefs'
import NoResultsMessage from './NoResultsMessage/NoResultsMessage'

interface EvaluatorTableData {
  eventData: Event
  data: AccountRecord[]
  fields: string[]
  isLoading?: boolean
  isLoadingError?: boolean
  fieldsUsed: string[]
}

export default function EvaluatorResultsTable({
  eventData,
  data,
  fieldsUsed,
  isLoading,
  isLoadingError
}: EvaluatorTableData): ReactElement {
  console.log('hi')
  const eventId = String(eventData.id)
  const colDefs = useMemo(() => {
    console.log('coldefs')
    return getEvaluatorColDefs(fieldsUsed, eventId)
  }, [fieldsUsed, eventId])
  return (
    <Table
      defaultSort={['activity_date']}
      rows={data}
      columnDefinitions={colDefs}
      NoResultsMessage={NoResultsMessage}
      isLoading={isLoading}
      isLoadingError={isLoadingError}
      isSortedOnServer={true}
      showNoResultsMessage={!isLoading && data.length === 0}
    />
  )
}

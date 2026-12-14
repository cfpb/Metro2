import { ITEMS_PER_PAGE } from '@src/constants/settings'
import type EvaluatorMetadata from '@src/types/EvaluatorMetadata'
import { Link } from '@tanstack/react-router'
import type { ColDef, ValueFormatterParams } from 'ag-grid-community'
import type { ReactElement } from 'react'

const getColumnDefinitions = (eventId: string): ColDef<EvaluatorMetadata>[] => [
  {
    field: 'id',
    wrapText: false,
    autoHeight: true,
    cellStyle: { wordBreak: 'normal' },
    cellDataType: 'text',
    headerName: 'Evaluator',
    valueFormatter: ({ value }: ValueFormatterParams): string =>
      typeof value === 'string' ? value.toUpperCase() : '',
    cellRenderer: ({
      data,
      value
    }: {
      data: EvaluatorMetadata
      value: string
    }): ReactElement => (
      <Link
        to='/events/$eventId/evaluators/$evaluatorId'
        params={{ evaluatorId: data.id, eventId }}
        search={{ page: 1, view: 'sample', page_size: ITEMS_PER_PAGE }}>
        {value}
      </Link>
    )
  },
  {
    field: 'description',
    headerName: 'Description',
    type: 'wrappableText',
    flex: 3
  },
  {
    field: 'category',
    headerName: 'Category',
    type: 'wrappableText',
    flex: 1
  },
  {
    field: 'hits',
    headerName: 'Total instances',
    flex: 1,
    sortingOrder: ['desc', 'asc', null],
    type: 'formattedNumberRight',
  },
  {
    field: 'accounts_affected',
    headerName: 'Total accounts',
    type: 'formattedNumberRight',
    flex: 1,
    sortingOrder: ['desc', 'asc', null]
  }
]
export default getColumnDefinitions

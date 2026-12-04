import {
  generateColumnStateFromSortArray,
  generateSortArrayFromColumnState
} from '@src/utils/sortState'
import { useNavigate, useSearch } from '@tanstack/react-router'

import type { ColDef, SortChangedEvent } from 'ag-grid-community'
import { AllCommunityModule, ModuleRegistry, themeAlpine } from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import type { ComponentType, ReactElement } from 'react'
import { useRef } from 'react'
import './Table.scss'
import { columnDefaults, columnTypes, gridOptionDefaults } from './tableUtils'
// Register all Community features
// eslint-disable-next-line unicorn/no-top-level-side-effects
ModuleRegistry.registerModules([AllCommunityModule])

/* Table props
 * height: defaults to 'fixed'
 *   'fixed'
 *      - grid has a set height and is scrollable vertically
 *      - container class sets height to 90% of the viewport's vertical space
 *      - grid's domLayout property is set to 'normal', meaning 'the grid fits the
 *        width and height of the div you provide and scrolls in both directions'
 *   'full'
 *      - grid is the height of its contents
 *      - grid's domLayout property is set to 'autoHeight', meaning 'the grid's height is
 *        set to fit the number of rows so no vertical scrollbar is provided'
 * resizableColumns: defaults to true
 *   true
 *     - all columns get default setting of 'resizable: true', so they can be resized by user
 *     - grid's autoSizeStrategy option is set to 'fitCellContents', which sizes
 *       the columns to fit their content when the first data is rendered in the grid
 *     - grid may scroll horizontally on desktop to accommodate contents
 *   false
 *      - columns get default setting of 'resizable: false', so they can't be resized by user
 *      - no autoSizeStrategy is set on grid -- it fills 100% of available screen width and
 *        columns take width defined in their columnDef
 *      - grid is not horizontally scrollable at desktop screen widths
 * rows: array of generic data objects
 * columnDefinitions: array of AgGrid ColDef objects
 */

interface TableProperties<T> {
  rows: T[]
  columnDefinitions: ColDef[]
  height?: 'fixed' | 'full'
  resizableColumns?: boolean
  NoResultsMessage?: ComponentType
  isLoading?: boolean
  isLoadingError?: boolean
  defaultSort?: string[]
  isSortedOnServer?: boolean
  sizeColumnsToFit?: boolean
  showNoResultsMessage?: boolean
  columnProps?: object
}

export default function Table<T extends object>({
  height = 'fixed',
  resizableColumns = true,
  rows,
  columnDefinitions,
  NoResultsMessage,
  isLoading = false,
  isLoadingError,
  defaultSort,
  isSortedOnServer = false,
  sizeColumnsToFit = false,
  showNoResultsMessage = false,
  columnProps = {}
}: TableProperties<T>): ReactElement {
  const gridReference = useRef<AgGridReact<T>>(null)

  const tableHeight = rows.length <= 20 ? 'full' : height

  const navigate = useNavigate()

  const sort = useSearch({
    strict: false,
    select: search => search.sort ?? defaultSort
  })

  const updateTableSortState = (): void => {
    setTimeout(() => {
      gridReference.current?.api.applyColumnState({
        state: generateColumnStateFromSortArray(sort),
        defaultState: { sort: null } // clear any other sort state in the table
      })
    }, 0)
  }

  const defaultColDef = {
    resizable: resizableColumns,
    ...columnDefaults,
    ...columnProps
  }

  /* onDataChanged
   *
   * When new data is loaded in the table,
   * apply sort params from the URL.
   *
   */
  const onDataChanged = (): void => {
    if (isSortedOnServer) updateTableSortState()
  }

  const onFirstDataRendered = (): void => {
    if (defaultSort) {
      updateTableSortState()
    }
    if (sizeColumnsToFit) gridReference.current?.api.sizeColumnsToFit()
  }

  /* onSortChanged
   *
   * Handle updates to column sort state.
   * 1. If sort has been removed, restore default sort.
   * 2. If sort has changed, navigate with new sort params.
   *
   */
  const onSortChanged = (event: SortChangedEvent): void => {
    // Only handle if triggered by a user's interaction with the table
    if (event.source !== 'uiColumnSorted') {
      return
    }

    // Generate a list of the currently sorted columns.
    const columnState = gridReference.current?.api.getColumnState()
    let currentSort = generateSortArrayFromColumnState(columnState)

    // If no columns are sorted, apply default sort.
    if (currentSort === undefined) {
      gridReference.current?.api.applyColumnState({
        state: generateColumnStateFromSortArray(defaultSort)
      })
      currentSort = defaultSort
    }

    // Navigate to the current page with the new sort params.
    void navigate({
      to: '.',
      resetScroll: false,
      search: (previous: Record<string, unknown>) => {
        const newSearch = { ...previous, sort: currentSort }
        // If data is paginated, request the first page of new set of results.
        if ('page' in newSearch) newSearch.page = 1
        return newSearch
      }
    })
  }

  return (
    <div
      className={`ag-theme-alpine data-grid-container data-grid-container--${tableHeight}-height ${
        showNoResultsMessage ? 'data-grid-container--message' : ''
      }`}
      data-testid='data-grid-container'>
      <AgGridReact
        ref={gridReference}
        rowData={rows}
        onSortChanged={onSortChanged}
        onRowDataUpdated={onDataChanged}
        onFirstDataRendered={onFirstDataRendered}
        columnDefs={columnDefinitions}
        defaultColDef={defaultColDef}
        domLayout={tableHeight === 'fixed' ? 'normal' : 'autoHeight'}
        autoSizeStrategy={resizableColumns ? { type: 'fitCellContents' } : undefined}
        columnTypes={columnTypes}
        noRowsOverlayComponent={NoResultsMessage}
        noRowsOverlayComponentParams={{ isError: isLoadingError }}
        theme={themeAlpine}
        loading={isLoading}
        {...gridOptionDefaults}
      />
    </div>
  )
}

//{ type: 'fitCellContents', skipHeader: false }

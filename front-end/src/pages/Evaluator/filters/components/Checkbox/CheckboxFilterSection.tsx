import { useNavigate, useSearch } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { Checkbox } from '@cfpb/design-system-react'
import Accordion from '@src/components/Accordion/Accordion'
import { FILTER_VALUES } from '@src/constants/annotationLookups'
import fieldGroups from '@src/constants/filterFieldGroups'
import CheckboxFilterGroup from '@src/pages/Evaluator/filters/components/Checkbox/CheckboxFilterGroup'
import CheckboxFilterItem from '@src/pages/Evaluator/filters/components/Checkbox/CheckboxFilterItem'
import type { EvaluatorFacets } from '@src/types/EvaluatorFacets'
import getHeaderName from '@src/utils/getHeaderName'

interface CheckboxFieldFilterProperties {
  // name of the M2 field this filter is for
  field: keyof typeof FILTER_VALUES
  isRequired?: boolean
  showCounts?: boolean
  initialCounts?: EvaluatorFacets[keyof EvaluatorFacets]
}

const CheckboxFilterSection = function CheckboxFilterParent({
  field,
  isRequired = false,
  showCounts = false,
  initialCounts = {}
}: CheckboxFieldFilterProperties): ReactElement {
  const navigate = useNavigate()

  // useSearch to get the selected filters for this field
  const currentFilterValues = useSearch({
    strict: false,
    select: search => {
      const searchField = search[field]
      return Array.isArray(searchField) ? searchField : []
    }
  })

  // we may not need this
  // const { openEvaluatorFilters, toggleOpenEvaluatorFilter } = useUIStore()

  const onChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { checked } = event.currentTarget
    const vals = checked ? Object.keys(initialCounts) : []
    void navigate({
      resetScroll: false,
      to: '.',
      search: (previous: Record<string, unknown>) => {
        const parameters = { ...previous }
        if (vals.length > 0) {
          parameters[field] = vals.toSorted()
        } else {
          delete parameters[field]
        }
        // reset page to 1
        parameters.page = 1

        return parameters
      }
    })
  }

  // Get display name for field
  const fieldName = getHeaderName(field)

  // Determine if this field's values can be grouped
  const hasGroups = field in fieldGroups

  // Create an id for the field's accordion
  const accordionId = `${field}_filter`

  // If we're showing initial counts and the only initial value for this filter is 'blank',
  // return an inactive expandable
  if (showCounts && Object.keys(initialCounts).every(value => value === 'blank')) {
    return (
      <Accordion
        className='nested nested--level-1'
        disabled={true}
        hasBackground={false}
        header={
          <Checkbox id={field} label={fieldName} disabled={true} />
        }></Accordion>
    )
  }

  // Get all possible values for this field
  const possibleValues = [
    ...FILTER_VALUES[field]
  ] as (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]

  // Get all the currently valid values for this field
  // If we're not showing filter counts, this is all the values
  // If we are showing filter counts, this is all the values that appear in the evaluator's results
  // BEFORE filters are applied
  const validValues = showCounts
    ? (Object.keys(
        initialCounts
      ) as (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][])
    : possibleValues

  // The field-level checkbox should be checked if all valid values are selected
  const allSelected = validValues.every(value => currentFilterValues.includes(value))

  // The field-level checkbox should be indeterminate if any valid values are selected
  const someSelected =
    !allSelected && validValues.some(value => currentFilterValues.includes(value))

  return (
    <Accordion
      className='nested nested--level-1'
      hasBackground={false}
      key={field}
      openOnLoad={
        allSelected || someSelected //|| openEvaluatorFilters?.includes(accordionId)
      }
      id={accordionId}
      // onClick={toggleOpenEvaluatorFilter}
      header={
        <Checkbox
          id={field}
          label={fieldName}
          checked={allSelected}
          isIndeterminate={someSelected}
          onChange={onChange}
        />
      }>
      <>
        {hasGroups ? (
          <>
            {isRequired ? null : (
              <CheckboxFilterItem
                item={'blank'}
                count={
                  initialCounts[
                    'blank' as keyof EvaluatorFacets[keyof EvaluatorFacets]
                  ]
                }
                selected={
                  currentFilterValues as (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]
                }
                field={field}
                padRight={hasGroups}
                showCounts={showCounts}
              />
            )}
            {[...fieldGroups[field as keyof typeof fieldGroups]].map(group => {
              const groupName = group[0]
              const groupItems = group[1]
              const groupValuesInData = groupItems.filter(item =>
                validValues.includes(item)
              )
              return (
                <CheckboxFilterGroup
                  showCounts={showCounts}
                  field={field}
                  key={groupName}
                  groupName={groupName}
                  groupItems={groupItems}
                  counts={initialCounts}
                  // the keys of counts that are in this group
                  validValues={groupValuesInData}
                  // all the currently selected values for this field that are in the valid value list
                  selectedValues={
                    currentFilterValues as (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]
                  }
                />
              )
            })}
          </>
        ) : (
          possibleValues.map(item => {
            return (
              <CheckboxFilterItem
                field={field}
                key={item}
                item={item}
                // filteredCount={filteredCounts[item]}
                count={initialCounts[item]}
                selected={
                  currentFilterValues as (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]
                }
                showCounts={showCounts}
                padRight={true}
              />
            )
          })
        )}
      </>
    </Accordion>
  )
}

export default CheckboxFilterSection

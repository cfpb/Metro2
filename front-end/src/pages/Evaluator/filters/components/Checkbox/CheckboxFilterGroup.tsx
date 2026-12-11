import { Checkbox } from '@cfpb/design-system-react'
import Accordion from '@src/components/Accordion/Accordion'
import CheckboxFilterItem from '@src/pages/Evaluator/filters/components/Checkbox/CheckboxFilterItem'
import Count from '@src/pages/Evaluator/filters/components/Checkbox/Count'
import type { EvaluatorFacets } from '@src/types/EvaluatorFacets'
import { useNavigate } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { FILTER_VALUES } from '@src/constants/annotationLookups'

interface CheckboxGroupProperties {
  field: keyof typeof FILTER_VALUES
  groupName: string
  groupItems: (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]
  validValues: (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]
  selectedValues: (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]
  counts?: EvaluatorFacets[keyof EvaluatorFacets]
  showCounts?: boolean
}

export default function CheckboxFilterGroup({
  field,
  groupName,
  groupItems,
  counts = {},
  // all the values in the data from this group
  validValues,
  // all the currently selected values (that are valid) for this group's parent field
  selectedValues,
  showCounts = false
}: CheckboxGroupProperties): ReactElement {
  const navigate = useNavigate()

  const allSelected = validValues.every(item => selectedValues.includes(item))

  const someSelected = validValues.some(item => selectedValues.includes(item))

  const onChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { checked } = event.currentTarget
    const vals = checked
      ? [...selectedValues, ...validValues]
      : selectedValues.filter(value => !groupItems.includes(value))

    void navigate({
      resetScroll: false,
      to: '.',
      search: (previous: Record<string, unknown>) => {
        const parameters = { ...previous }
        if (vals.length > 0) {
          parameters[field] = [...new Set(vals)].toSorted()
        } else {
          delete parameters[field]
        }
        // reset page to 1
        parameters.page = 1
        return parameters
      }
    })
  }
  const accordionId = `${field}_filter_${groupName}_group`

  return (
    <>
      {validValues.length > 0 ? (
        <Accordion
          className='nested nested--level-2'
          hasBackground={false}
          openOnLoad={
            allSelected || someSelected //|| openEvaluatorFilters.includes(accordionId)
          }
          id={accordionId}
          // onClick={toggleOpenEvaluatorFilter}
          header={
            <div className='label-with-count'>
              <Checkbox
                id={`${field}_${groupName.replaceAll(' ', '_')}`}
                label={groupName}
                checked={allSelected}
                isIndeterminate={!allSelected && someSelected}
                onChange={onChange}
              />
              <Count field={field} value={validValues} />
            </div>
          }>
          <>
            {groupItems.map(item => (
              <CheckboxFilterItem
                item={item}
                key={`${field}_${item}`}
                field={field}
                count={counts[item as keyof EvaluatorFacets[keyof EvaluatorFacets]]}
                selected={selectedValues}
                showCounts={showCounts}
              />
            ))}
          </>
        </Accordion>
      ) : (
        <Accordion
          className='nested nested--level-2'
          hasBackground={false}
          key={groupName}
          disabled={true}
          header={
            <Checkbox
              id={`${field}_${groupName.replaceAll(' ', '_')}`}
              label={groupName}
              disabled={true}
            />
          }>
          {null}
        </Accordion>
      )}
    </>
  )
}

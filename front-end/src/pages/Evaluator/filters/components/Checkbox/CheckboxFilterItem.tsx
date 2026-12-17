import { Checkbox } from '@cfpb/design-system-react'
import { FILTER_VALUES } from '@src/constants/annotationLookups'
import Count from '@src/pages/Evaluator/filters/components/Checkbox/Count'
import { annotateM2FieldValue } from '@src/utils/annotations'
import getHeaderName from '@src/utils/getHeaderName'
import { useNavigate } from '@tanstack/react-router'
import type { ReactElement } from 'react'
interface CheckboxFieldFilterProperties {
  // an M2 field with predetermined list of values
  field: keyof typeof FILTER_VALUES
  // the value from the predetermined list for this checkbox
  item: (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES]
  // the total number of times this value appears in all the data
  count?: number
  // values that are selected
  selected?: (typeof FILTER_VALUES)[keyof typeof FILTER_VALUES][]
  // whether to add right padding to line up the count with
  // the counts in adjacent accordion headers
  padRight?: boolean
  showCounts?: boolean
}

export default function CheckboxFilterItem({
  field,
  count = 0,
  item,
  selected = [],
  padRight = false,
  showCounts = false
}: CheckboxFieldFilterProperties): ReactElement {
  const navigate = useNavigate()
  const itemName = item

  // const annotated =

  const label =
    itemName === 'blank'
      ? `Blank (no ${getHeaderName(field).toLowerCase()})`
      : annotateM2FieldValue(field, itemName)

  const onChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { checked } = event.currentTarget

    const vals = checked
      ? [...selected, itemName]
      : selected.filter(item => item !== itemName)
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
  const isDisabled = showCounts && count === 0
  const isSelected = selected.includes(item)
  const containerClass = ['checkbox-row', 'nested']
  if (!isDisabled) containerClass.push('label-with-count')
  return (
    <div className={containerClass.join(' ')}>
      <Checkbox
        id={`${field}_${itemName}`}
        label={label}
        checked={selected ? selected.includes(item) : false}
        onChange={onChange}
        disabled={isDisabled}
      />
      {isDisabled ? null : (
        <Count
          field={field}
          value={item}
          padRight={padRight}
          selected={isSelected}
        />
      )}
    </div>
  )
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import { Icon } from '@cfpb/design-system-react'
import { FILTER_VALUES } from '@src/constants/annotationLookups'
import type { EvaluatorPageData } from '@src/pages/Evaluator/EvaluatorPage'
import { EvaluatorSearch } from '@src/pages/Evaluator/utils/evaluatorSearchSchema'
import { useEvaluatorFacets } from '@src/queries/evaluatorFacets'
import { useUIStore } from '@src/store'
import { formatNumber, isNumeric } from '@src/utils/formatNumbers'
import { useLoaderData, useSearch } from '@tanstack/react-router'
import type { ReactElement } from 'react'

interface CountProperties {
  field: keyof typeof FILTER_VALUES
  value: string | number | (string | number)[]
  padRight?: boolean
  selected: boolean
}

export default function Count({
  field,
  value,
  padRight = false,
  selected = false
}: CountProperties): ReactElement {
  const { showDynamicFilterCounts } = useUIStore()

  const { evaluatorMetadata, eventData }: EvaluatorPageData = useLoaderData({
    from: '/events/$eventId/evaluators/$evaluatorId'
  })

  const query: EvaluatorSearch = useSearch({ strict: false })

  const { data, isFetching } = useEvaluatorFacets(
    eventData.id,
    evaluatorMetadata.id,
    showDynamicFilterCounts ? query : undefined
  )

  let countValue
  if (data) {
    const fieldCounts = data.facets?.[field]

    if (fieldCounts) {
      countValue = Array.isArray(value)
        ? // eslint-disable-next-line @typescript-eslint/no-unsafe-return
          value.reduce((acc, curr) => acc + (fieldCounts?.[curr] ?? 0), 0)
        : fieldCounts?.[value]
    }
  }

  let content
  if (isFetching && (countValue || selected)) {
    content = <Icon name='updating' />
  }
  if (!isFetching && isNumeric(countValue) && Number(countValue) > 0) {
    content = formatNumber(countValue)
  }
  return (
    <span className={`count ${padRight ? 'count--pad-right' : ''}`}>{content}</span>
  )
}

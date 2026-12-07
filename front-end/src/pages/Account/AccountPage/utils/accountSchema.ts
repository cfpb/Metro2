/* eslint-disable unicorn/max-nested-calls */

import { validateSortQueryParams } from '@src/utils/sortState'
import { z } from 'zod'

export const accountPageSchema = z.object({
  sort: z.preprocess(
    val => validateSortQueryParams(val, ['activity_date']),
    z.array(z.string()).catch(['activity_date']).default(['activity_date'])
  )
})

export type AccountSchema = z.infer<typeof accountPageSchema>

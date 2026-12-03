import { validateSortQueryParams } from '@src/utils/sortState'
import { z } from 'zod'

export const accountPageSchema = z.object({
  sort: z
    .any()
    .transform(val => validateSortQueryParams(val, ['activity_date']))
    .catch(['activity_date'])
    .default(['activity_date'])
})

export type AccountSchema = z.infer<typeof accountPageSchema>

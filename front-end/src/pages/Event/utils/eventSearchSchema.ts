/* eslint-disable unicorn/max-nested-calls */
import { validateSortQueryParams } from '@src/utils/sortState'
import { z } from 'zod'
import { EVENT_COLUMN_MAP } from './eventColumns'

export const eventSchema = z.object({
  sort: z.preprocess(
    val => validateSortQueryParams(val, [...EVENT_COLUMN_MAP.keys()]),
    z.array(z.string()).catch(['-hits']).default(['-hits'])
  )
})

export type EventSearch = z.infer<typeof eventSchema>

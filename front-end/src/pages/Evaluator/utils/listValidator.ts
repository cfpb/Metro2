import { M2_FIELD_LOOKUPS } from '@src/constants/annotationLookups'
import { z } from 'zod'

/**

Validates a list of one or more values for an M2 field from query string.

If the query string value is a string, converts it to an array and 
filters out items that are not in a lookup of  valid values for this M2 field.

Returns either filtered array or undefined.

*/
export const listValueValidator = (field: keyof typeof M2_FIELD_LOOKUPS) =>
  z.preprocess(
    val =>
      typeof val === 'string'
        ? val
            .split(',')
            .filter(item => item in M2_FIELD_LOOKUPS[field] || item === 'blank')
            .toSorted()
        : val,
    z.array(z.string()).optional().catch(undefined)
  )

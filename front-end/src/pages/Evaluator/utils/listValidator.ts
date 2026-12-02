import { M2_FIELD_LOOKUPS } from '@src/constants/annotationLookups'
import { z } from 'zod'

export const listValueValidator = (field: keyof typeof M2_FIELD_LOOKUPS) =>
  z.preprocess(val => {
    // Convert strings to arrays and screen out invalid values for this field
    if (typeof val === 'string') {
      const arr = val.split(',').filter(Boolean)
      const lookup = M2_FIELD_LOOKUPS[field]
      return arr.filter(item => (item || Number(item)) in lookup || item === 'blank')
    }
    return val
  }, z.array(z.string()).optional().catch(undefined))

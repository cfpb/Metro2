/* eslint-disable unicorn/max-nested-calls */
import { sanitizeAccountString } from '@src/pages/Account/AccountSearchPage/utils/sanitizeAccountString'
import { z } from 'zod'

/**
cons_acct_num param in account search can be:
  - a string (numbers are handled as strings to prevent loss of precision)
  - an array of strings
  - an empty string
  - undefined

We apply preprocessing and transformations to sanitize the cons_acct_num values
and ensure that they are formatted as arrays for consistency.

*/
export const accountSearchSchema = z.object({
  cons_acct_num: z.preprocess(
    val => {
      return typeof val === 'string' ? [val] : val
    },
    z
      .array(z.string().transform(val => sanitizeAccountString(val)))
      .transform(val => val.filter(Boolean))
      .optional()
  )
})

export type AccountSearchSchema = z.infer<typeof accountSearchSchema>

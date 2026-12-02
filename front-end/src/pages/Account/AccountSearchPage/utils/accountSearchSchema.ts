/* eslint-disable unicorn/max-nested-calls */
import { sanitizeAccountString } from '@src/pages/Account/AccountSearchPage/utils/sanitizeAccountString'
import { z } from 'zod'

/**
cons_acct_num param in account search can be:
  - a string or number
  - an array of strings or numbers
  - an empty string
  - undefined

Consumer account ids can be numbers of unknown length.
We want to handle them as strings so longer numbers don't lose precision.
Before the querystring is validated using the schema, Tanstack router 
runs an initial processing step that converts short numeric values to numbers 
and leaves longer ones as strings to maintain precision. 
To ensure cons_acct_num values are always strings, 
we use zod preprocess to convert short numbers *back* to strings.

We also apply transformations to cons_acct_num string values, 
sanitizing them and converting them to arrays if needed.

*/
export const accountSearchSchema = z.object({
  cons_acct_num: z.preprocess(
    // convert numbers to strings
    val => (typeof val === 'number' ? String(val) : val),
    z
      .union([
        // sanitize values, convert to array if needed, and prune empty strings
        z.string().transform(val => [sanitizeAccountString(val)].filter(Boolean)),
        z
          .array(z.string().transform(val => sanitizeAccountString(val)))
          .transform(val => val.filter(Boolean))
      ])
      .optional()
      .catch(undefined)
  )
})

export type AccountSearchSchema = z.infer<typeof accountSearchSchema>

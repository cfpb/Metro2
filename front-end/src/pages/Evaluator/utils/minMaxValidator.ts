import { isNumeric } from '@src/utils/formatNumbers'
import { z } from 'zod'

/**

Validates a numeric value from querystring.

Converts value to number and replaces non-numeric values with undefined.
Values here represent currency so they should be under the digit range
where numbers lose precision.

*/

const minMaxValidator = z.preprocess(
  val => (isNumeric(val) ? Number(val) : undefined),
  z.number().optional()
)

export default minMaxValidator

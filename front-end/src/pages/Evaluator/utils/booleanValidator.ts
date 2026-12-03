import { z } from 'zod'

/**

Validates a Boolean-like string value from the query string.

Valid values are 'true', 'false', or 'any' (either 'true' or 'false').

*/

const BooleanStringValidator = z
  .enum(['any', 'true', 'false'])
  .optional()
  .catch(undefined)

export default BooleanStringValidator

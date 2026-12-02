import { z } from 'zod'

const BooleanStringValidator = z
  .enum(['any', 'true', 'false'])
  .optional()
  .catch(undefined)

export default BooleanStringValidator

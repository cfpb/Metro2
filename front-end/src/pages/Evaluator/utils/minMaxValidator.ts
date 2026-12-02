import { z } from 'zod'

/**
Validation for an optional number in search params.
*/
const minMaxValidator = z.coerce.number().optional().catch(undefined)

export default minMaxValidator

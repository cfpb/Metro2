import BooleanStringValidator from '@src/pages/Evaluator/utils/booleanValidator'
import { evaluatorSchema } from '@src/pages/Evaluator/utils/evaluatorSearchSchema'
import { listValueValidator } from '@src/pages/Evaluator/utils/listValidator'
import minMaxValidator from '@src/pages/Evaluator/utils/minMaxValidator'
import sortValidator from '@src/pages/Evaluator/utils/sortValidator'

describe('minMaxValidator', () => {
  it('transforms numeric strings to numbers', () => {
    const result = minMaxValidator.safeParse('1')
    expect(result.success).toBe(true)
    expect(result.data).toBe(1)
  })
  it('validates numbers', () => {
    const result = minMaxValidator.safeParse(1)
    expect(result.success).toBe(true)
    expect(result.data).toBe(1)
  })
  it('replaces empty strings with undefined', () => {
    const result = minMaxValidator.safeParse('  ')
    expect(result.success).toBe(true)
    expect(result.data).toBe(undefined)
  })
  it('replaces non-numeric strings with undefined', () => {
    const result = minMaxValidator.safeParse('abc123')
    expect(result.success).toBe(true)
    expect(result.data).toBe(undefined)
  })
  it('is optional', () => {
    const result = minMaxValidator.safeParse(undefined)
    expect(result.success).toBe(true)
    expect(result.data).toBe(undefined)
  })
})

describe('booleanValidator', () => {
  it('accepts valid values', () => {
    const validValues = ['any', 'true', 'false']
    for (const val of validValues) {
      const result = BooleanStringValidator.safeParse(val)
      expect(result.success).toBe(true)
      expect(result.data).toBe(val)
    }
  })
  it('replaces invalid values', () => {
    const invalidValues = [true, false, 'random value', '', '  ']
    for (const val of invalidValues) {
      const result = BooleanStringValidator.safeParse(val)
      expect(result.success).toBe(true)
      expect(result.data).toBe(undefined)
    }
  })
  it('is optional', () => {
    const result = BooleanStringValidator.safeParse(undefined)
    expect(result.success).toBe(true)
    expect(result.data).toBe(undefined)
  })
})

describe('listValueValidator', () => {
  it('accepts single valid values', () => {
    const validString = '11'
    const result = listValueValidator('acct_stat').safeParse(validString)
    expect(result.success).toBe(true)
    expect(result.data).toStrictEqual(['11'])
  })
  it('accepts multiple valid values', () => {
    const validString = '11,71,78'
    const result = listValueValidator('acct_stat').safeParse(validString)
    expect(result.success).toBe(true)
    expect(result.data).toStrictEqual(['11', '71', '78'])
  })
  it('removes partially invalid values', () => {
    const partiallyValid = '11,invalid,78'
    const result = listValueValidator('acct_stat').safeParse(partiallyValid)
    expect(result.success).toBe(true)
    expect(result.data).toStrictEqual(['11', '78'])
  })
  it('removes fully invalid values', () => {
    const invalidString = 'not,valid'
    const result = listValueValidator('acct_stat').safeParse(invalidString)
    expect(result.success).toBe(true)
    expect(result.data).toStrictEqual([])
  })
  it('is optional', () => {
    const result = listValueValidator('acct_stat').safeParse(undefined)
    expect(result.success).toBe(true)
    expect(result.data).toStrictEqual(undefined)
  })
})

describe('sortValidator', () => {
  describe('it handles valid values', () => {
    const validValues = {
      acct_stat: ['acct_stat'],
      '  acct_stat  ': ['acct_stat'],
      'acct_stat,-spc_com_cd': ['acct_stat', '-spc_com_cd'],
      'acct_stat,invalid,-spc_com_cd': ['acct_stat', '-spc_com_cd']
    }
    for (const [key, val] of Object.entries(validValues)) {
      it(`returns ${String(val)} for ${key}`, () => {
        const result = sortValidator.safeParse(key)
        expect(result.success).toBe(true)
        expect(result.data).toStrictEqual(val)
      })
    }
  })

  describe('it replaces invalid values', () => {
    const invalidValues = ['not,valid', '', '  ']

    for (const val of invalidValues) {
      it(`replaces ${val} with default ['activity_date']`, () => {
        const result = sortValidator.safeParse(val)
        expect(result.success).toBe(true)
        expect(result.data).toStrictEqual(['activity_date'])
      })
    }
  })

  it('has default value', () => {
    const result = sortValidator.safeParse(undefined)
    expect(result.success).toBe(true)
    expect(result.data).toStrictEqual(['activity_date'])
  })
})

describe('view validator', () => {
  describe('it accepts valid values', () => {
    const validValues = ['all', 'sample']
    for (const val of validValues) {
      it(`accepts ${val}`, () => {
        const result = evaluatorSchema.shape.view.safeParse(val)
        expect(result.success).toBe(true)
        expect(result.data).toBe(val)
      })
    }
  })

  describe('it replaces invalid or empty values with default', () => {
    const invalidValues = ['invalid', '0', '1.5', '', '  ', undefined]

    for (const val of invalidValues) {
      it(`replaces ${val} with default 'sample'`, () => {
        const result = evaluatorSchema.shape.view.safeParse(val)
        expect(result.success).toBe(true)
        expect(result.data).toBe('sample')
      })
    }
  })
})

describe('page number validator', () => {
  it('accepts numerical strings and converts to numbers', () => {
    const result = evaluatorSchema.shape.page.safeParse('22')
    expect(result.success).toBe(true)
    expect(result.data).toBe(22)
  })

  describe('it replaces invalid or empty values with default', () => {
    const invalidValues = ['invalid', '0', '1.5', '', '  ', undefined]

    for (const val of invalidValues) {
      it(`replaces ${val} with default 1`, () => {
        const result = evaluatorSchema.shape.page.safeParse(val)
        expect(result.success).toBe(true)
        expect(result.data).toBe(1)
      })
    }
  })
})

describe('page size validator', () => {
  it('accepts numerical strings and converts to numbers', () => {
    const result = evaluatorSchema.shape.page_size.safeParse('200')
    expect(result.success).toBe(true)
    expect(result.data).toBe(200)
  })

  describe('it replaces invalid or empty values with default', () => {
    const invalidValues = ['invalid', '', '  ', undefined]

    for (const val of invalidValues) {
      it(`replaces ${val} with default 20`, () => {
        const result = evaluatorSchema.shape.page_size.safeParse(val)
        expect(result.success).toBe(true)
        expect(result.data).toBe(20)
      })
    }
  })
})

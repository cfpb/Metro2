import { getSanitizedArrayFromString } from '@src/utils/getSanitizedArrayFromString'

describe('sanitize string and convert to array', () => {
  it('should remove html from a string', () => {
    const sanitized = getSanitizedArrayFromString('<p>1234</p>')
    expect(sanitized).toEqual(['1234'])
  })

  it('should trim string and replace spaces with commas', () => {
    const sanitized = getSanitizedArrayFromString('  1234   5678   ')
    expect(sanitized).toEqual(['1234', '5678'])
  })

  it('should remove extra commas', () => {
    const sanitized = getSanitizedArrayFromString('1234,,5678,')
    expect(sanitized).toEqual(['1234', '5678'])
  })

  it('should remove extra new lines and tabs', () => {
    const sanitized = getSanitizedArrayFromString('\t1234,\n\t5678\n')
    expect(sanitized).toEqual(['1234', '5678'])
  })

  it('should replace new lines and tabs with commas', () => {
    const sanitized = getSanitizedArrayFromString('1234,\n5678\t9999')
    expect(sanitized).toEqual(['1234', '5678', '9999'])
  })
})

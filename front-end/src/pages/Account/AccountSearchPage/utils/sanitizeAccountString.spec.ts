import { sanitizeAccountString } from '@src/pages/Account/AccountSearchPage/utils/sanitizeAccountString'

describe('sanitize account string', () => {
  it('should remove html from a string', () => {
    const sanitized = sanitizeAccountString('<p>1234</p>')
    expect(sanitized).toEqual('1234')
  })

  it('should trim string and replace spaces with commas', () => {
    const sanitized = sanitizeAccountString('  1234   5678   ')
    expect(sanitized).toEqual('1234,5678')
  })

  it('should remove extra commas', () => {
    const sanitized = sanitizeAccountString('1234,,5678,')
    expect(sanitized).toEqual('1234,5678')
  })

  it('should remove extra new lines and tabs', () => {
    const sanitized = sanitizeAccountString('\t1234,\n\t5678\n')
    expect(sanitized).toEqual('1234,5678')
  })

  it('should replace new lines and tabs with commas', () => {
    const sanitized = sanitizeAccountString('1234,\n5678\t9999')
    expect(sanitized).toEqual('1234,5678,9999')
  })
})

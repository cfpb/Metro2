import { stringifySearchParams } from './stringifySearchParams'

const UNDEFINED = undefined

describe('stringifySearchParams', () => {
  it('returns empty string for empty or null objects', () => {
    expect(stringifySearchParams({})).toEqual('')
    expect(stringifySearchParams(null)).toEqual('')
    expect(stringifySearchParams(UNDEFINED)).toEqual('')
  })

  it('stringifies search params containing numbers and strings', () => {
    const params = {
      first: 'one',
      second: 2
    }
    expect(stringifySearchParams(params)).toEqual('?first=one&second=2')
  })

  it('comma-separates arrays', () => {
    const params = {
      selected: [2, 1, 3]
    }
    expect(stringifySearchParams(params)).toEqual('?selected=2,1,3')
  })
})

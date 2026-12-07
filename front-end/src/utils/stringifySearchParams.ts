import queryString from 'query-string'

/**
stringifySearchParams()

Generates a human-readable query string from a search object
without encoding

@param {object} search - Search object
@returns {string} A query string or empty string
*/

export function stringifySearchParams(search: object | null | undefined): string {
  if (typeof search !== 'object' || search === null) return ''
  const qs = queryString.stringify(search, { arrayFormat: 'comma', encode: false })
  return qs.length > 0 ? `?${qs}` : ''
}

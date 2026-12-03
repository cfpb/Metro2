import { isNumeric } from '@src/utils/formatNumbers'

/**
customParser()

Implements a custom parser to be used by tanstack router
for parsing string values in query strings instead of 
its default JSON.parse.

Custom handling added in this parser:
   - Comma-separated lists of values are split into arrays.
     This allows us to serialize arrays with comma separation when
     generating query strings (eg, "acct_stat=11,13,61") and then
     turn them back into arrays when the query string is parsed.
   - Numeric strings are kept as strings to avoid rounding of large
     numbers by JSON.parse

@param {string} value - The value of a query string key / value pair.
@returns {unknown} If the value is a numeric string, returns value
                   If the value contains commas, returns an array
                   Otherwise, returns output of JSON.parse(value)

@example
Example input: '55555555555555527369'
Expected output: '55555555555555527369' 
                 (not 55555555555555525000, the output of JSON.parse())
Example input: '1,2,3'
Expected output: ['1', '2', '3']
Example input, valid JSON: {"key":"value"}
Expected output: {key: value}

*/

const customParser = (value: string): unknown => {
  if (isNumeric(value)) return value
  return value.includes(',') ? value.split(',') : JSON.parse(value)
}

export default customParser

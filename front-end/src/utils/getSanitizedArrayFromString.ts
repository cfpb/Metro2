import DOMPurify from 'dompurify'

/**
getSanitizedArrayFromString

Cleans and generates an array from a possibly comma-separated string.
  - Use DOMPurify to remove any html tags.
  - Split the string by groups of separators (spaces, tabs, new lines, commas),
  - filter out any empty values
*/

export const getSanitizedArrayFromString = (val: string): string[] => {
  return DOMPurify.sanitize(val, { ALLOWED_TAGS: [] })
    .split(/[\s,]+/)
    .filter(Boolean)
}

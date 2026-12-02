import DOMPurify from 'dompurify'

/**
sanitizeAccountString

Cleans a string containing account ids.
  - Use DOMPurify to remove any html tags.
  - Split the string by groups of separators (spaces, tabs, new lines, commas),
  - filter out any empty values, and convert back to string separated by commas.
  
*/

export const sanitizeAccountString = (val: string | number): string => {
  return DOMPurify.sanitize(String(val), { ALLOWED_TAGS: [] })
    .split(/[\s,]+/)
    .filter(Boolean)
    .join(',')
}

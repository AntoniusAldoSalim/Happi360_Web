/**
 * Extract the subdomain from a hostname.
 * e.g. "students.happi360.com" → "students"
 *      "localhost" → ""
 *      "students.localhost" → "students"
 */
export function getSubdomain(hostname) {
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'happi360.com'
  if (hostname === 'localhost' || hostname === '127.0.0.1') return ''
  if (hostname.endsWith(`.${rootDomain}`)) {
    return hostname.slice(0, -(rootDomain.length + 1))
  }
  // Handle *.localhost for local dev
  if (hostname.endsWith('.localhost')) {
    return hostname.slice(0, -('.localhost'.length))
  }
  return ''
}

/**
 * Format an ISO date string to a human-readable form.
 * e.g. "2026-03-24" → "Monday, 24 March 2026"
 */
export function formatDate(isoDate) {
  const date = new Date(isoDate + 'T00:00:00')
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

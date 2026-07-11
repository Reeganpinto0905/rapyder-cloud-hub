// Strips HTML tags and decodes entities from a string, so raw markup
// embedded in RSS summary/description fields never leaks into the UI
// as visible tag text (e.g. "<div class=...><p>...").
export function stripHtml(html) {
  if (!html) return ''

  if (typeof document !== 'undefined') {
    const container = document.createElement('div')
    container.innerHTML = html
    return (container.textContent || container.innerText || '')
      .replace(/\s+/g, ' ')
      .trim()
  }

  // Fallback for non-browser environments (e.g. SSR/tests): plain regex strip.
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
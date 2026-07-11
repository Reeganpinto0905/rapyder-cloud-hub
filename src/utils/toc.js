export function extractHeadings(html) {
  if (!html) return []
  // crude heading extraction: match <h2> and <h3>
  const regex = /<(h[23])[^>]*>(.*?)<\/\1>/gi
  const headings = []
  let match
  while ((match = regex.exec(html)) !== null) {
    const level = match[1]
    const text = match[2].replace(/<[^>]+>/g, '').trim()
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    headings.push({ id, level, text })
  }
  return headings
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function injectAnchors(html) {
  if (!html) return html
  return html.replace(/<(h[23])([^>]*)>(.*?)<\/\1>/gi, (m, tag, attrs, inner) => {
    // if id already present, leave unchanged
    if (/\sid\s*=\s*["'][^"']+["']/i.test(attrs)) {
      return `<${tag}${attrs}>${inner}</${tag}>`
    }
    const text = inner.replace(/<[^>]+>/g, '').trim()
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    return `<${tag} id="${id}"${attrs}>${inner}</${tag}>`
  })
}

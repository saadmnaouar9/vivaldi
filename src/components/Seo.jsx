import { useEffect } from 'react'
import { school } from '../data/school'

function setMeta(sel, attr, key, value) {
  let el = document.head.querySelector(sel)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', value)
}
/** Sets per-page title and description (SPA-friendly SEO). */
export default function Seo({ title, description }) {
  useEffect(() => {
    const full = title ? `${title} | ${school.short}` : `${school.name} – ${school.tagline}`
    document.title = full
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', full)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
  }, [title, description])
  return null
}

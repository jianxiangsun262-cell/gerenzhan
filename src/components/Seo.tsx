import { useEffect } from 'react'
import { site } from '../data/site'
import { withBase } from '../lib/assets'

type SeoProps = {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function Seo({ title, description, image, type = 'website', noindex }: SeoProps) {
  useEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')

    const absoluteImage = new URL(
      withBase(image || '/og.jpg'),
      site.siteUrl || window.location.origin,
    ).href
    setMeta('property', 'og:image', absoluteImage)
    setMeta('name', 'twitter:image', absoluteImage)

    document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]').forEach((el) => el.remove())
    if (site.siteUrl) {
      setLink('canonical', `${site.siteUrl}${window.location.pathname === '/' ? '/' : window.location.pathname}`)
      setMeta('property', 'og:url', `${site.siteUrl}${window.location.pathname === '/' ? '/' : window.location.pathname}`)
    }
  }, [title, description, image, type, noindex])

  return null
}

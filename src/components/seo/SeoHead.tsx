import { useEffect } from 'react'
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
  type RouteSeoMeta,
} from '@/data/seo'

interface SeoHeadProps {
  meta: RouteSeoMeta
  schemas?: Record<string, unknown>[]
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const ROUTE_JSONLD_ID = 'bhairam-route-jsonld'

export function SeoHead({ meta, schemas = [] }: SeoHeadProps) {
  const canonicalUrl = `${SITE_URL}${meta.path}`
  const imageUrl = meta.image ?? DEFAULT_OG_IMAGE
  const imageAlt = meta.imageAlt ?? DEFAULT_OG_IMAGE_ALT
  const robots = meta.robots ?? 'index, follow'
  const ogType = meta.ogType ?? 'website'
  const serializedSchemas = JSON.stringify(schemas)

  useEffect(() => {
    document.title = meta.title
    upsertCanonical(canonicalUrl)

    upsertMeta('name', 'description', meta.description)
    upsertMeta('name', 'robots', robots)

    upsertMeta('property', 'og:type', ogType)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:title', meta.title)
    upsertMeta('property', 'og:description', meta.description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:locale', 'en_IN')
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:alt', imageAlt)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', meta.title)
    upsertMeta('name', 'twitter:description', meta.description)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertMeta('name', 'twitter:image:alt', imageAlt)

    let script = document.getElementById(ROUTE_JSONLD_ID) as HTMLScriptElement | null
    const parsed = JSON.parse(serializedSchemas) as Record<string, unknown>[]
    if (parsed.length > 0) {
      if (!script) {
        script = document.createElement('script')
        script.id = ROUTE_JSONLD_ID
        script.type = 'application/ld+json'
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': parsed,
      })
    } else if (script) {
      script.remove()
    }

    return () => {
      document.getElementById(ROUTE_JSONLD_ID)?.remove()
    }
  }, [
    meta.title,
    meta.description,
    canonicalUrl,
    robots,
    ogType,
    imageUrl,
    imageAlt,
    serializedSchemas,
  ])

  return null
}

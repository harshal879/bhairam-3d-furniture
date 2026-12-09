import { FOUNDER_NAME, SITE_NAME, SITE_URL } from '@/data/seo'
import type { FaqItem } from '@/data/faqs'
import type { Product } from '@/types/product'
import { formatDimensions } from '@/utils/dimensions'

export interface BreadcrumbCrumb {
  name: string
  path: string
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.svg`,
    },
    founder: {
      '@type': 'Person',
      name: FOUNDER_NAME,
    },
    description:
      'Early-stage technology startup building interactive 3D furniture visualization, material configuration, and digital showroom tools for furniture businesses.',
    areaServed: 'IN',
  }
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: 'Bhairam — 3D Furniture Configurator',
    url: `${SITE_URL}/`,
    description:
      'Interactive 3D furniture visualization, customization, and room planning platform for furniture brands, retailers, and buyers.',
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/shop?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function buildWebPageSchema({
  path,
  title,
  description,
  breadcrumbId,
}: {
  path: string
  title: string
  description: string
  breadcrumbId?: string
}) {
  const url = `${SITE_URL}${path}`
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    ...(breadcrumbId ? { breadcrumb: { '@id': breadcrumbId } } : {}),
  }
}

export function buildBreadcrumbSchema(crumbs: BreadcrumbCrumb[], path: string) {
  const id = `${SITE_URL}${path}#breadcrumb`
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  }
}

export function buildFaqSchema(items: FaqItem[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    url: `${SITE_URL}${path}`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildSoftwareAppSchema() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: 'Bhairam 3D Furniture Configurator & Room Planner',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web Browser (Desktop & Mobile)',
    url: `${SITE_URL}/configurator`,
    description:
      'Browser-based interactive 3D furniture configurator and room planner supporting real-time material, colour, handle, and millimetre dimension customization.',
    creator: { '@id': `${SITE_URL}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      availability: 'https://schema.org/OnlineOnly',
    },
  }
}

export function buildCollectionPageSchema({
  path,
  name,
  description,
  items,
}: {
  path: string
  name: string
  description: string
  items: { name: string; path: string; image?: string }[]
}) {
  const url = `${SITE_URL}${path}`
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}${item.path}`,
        name: item.name,
        ...(item.image ? { image: `${SITE_URL}${item.image}` } : {}),
      })),
    },
  }
}

export function buildProductSchema(product: Product) {
  const url = `${SITE_URL}/product/${product.id}`
  const categoryLabel = product.category.replace('-', ' ')
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    sku: product.id,
    description: product.longDescription || product.description,
    category: categoryLabel,
    image: product.images.map((img) => `${SITE_URL}${img}`),
    url,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'INR',
      price: product.price,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Default Dimensions',
        value: formatDimensions(product.dimensions),
      },
      {
        '@type': 'PropertyValue',
        name: '3D Interactive Viewer',
        value: product.is3DEnabled ? 'Enabled' : 'Not enabled',
      },
      ...Object.entries(product.specs).map(([key, value]) => ({
        '@type': 'PropertyValue',
        name: key,
        value,
      })),
    ],
  }
}

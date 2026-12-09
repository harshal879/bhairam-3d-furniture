import type { Product } from '@/types/product'
import { formatDimensions } from '@/utils/dimensions'
import { formatINR } from '@/utils/pricing'

export const SITE_URL = 'https://bhairam.in'
export const SITE_NAME = 'Bhairam'
export const FOUNDER_NAME = 'Harshal Bhairam'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`
export const DEFAULT_OG_IMAGE_ALT =
  'Bhairam interactive 3D furniture configurator and room planner showcase'

export interface RouteSeoMeta {
  title: string
  description: string
  path: string
  robots?: string
  ogType?: 'website' | 'product' | 'article'
  image?: string
  imageAlt?: string
}

export const routeSeo: Record<
  'home' | 'shop' | 'configurator' | 'rooms' | 'inspiration' | 'enquiry' | 'cart' | 'notFound',
  RouteSeoMeta
> = {
  home: {
    title: 'Bhairam — Interactive 3D Furniture Configurator & Room Planner',
    description:
      'Explore Bhairam: a browser-based 3D furniture configurator and room planner for furniture brands, retailers, and buyers in India. Customize finishes and sizes live.',
    path: '/',
    ogType: 'website',
  },
  shop: {
    title: '3D Furniture Catalogue — Shop Configurable Pieces | Bhairam',
    description:
      'Browse 14 configurable 3D furniture pieces across wardrobes, sofas, beds, dining tables, TV units, and desks with millimetre sizing and live INR pricing.',
    path: '/shop',
    ogType: 'website',
  },
  configurator: {
    title: '3D Room Planner & Furniture Layout Tool | Bhairam',
    description:
      'Arrange 3D furniture inside custom room layouts at true millimetre-to-metre scale. Move, rotate, swap materials, load presets, and estimate room pricing live.',
    path: '/configurator',
    ogType: 'website',
  },
  rooms: {
    title: '3D Room Ideas & Pre-Built Furniture Layouts | Bhairam',
    description:
      'Explore pre-built 3D living room, bedroom, and studio furniture layouts. Open any room preset in Bhairam 3D Room Planner to rearrange and customize pieces.',
    path: '/rooms',
    ogType: 'website',
  },
  inspiration: {
    title: 'Furniture Mood Boards & Interior Inspiration | Bhairam',
    description:
      'Discover curated interior mood boards for living rooms, bedrooms, dining areas, and offices, then launch matching layouts inside Bhairam 3D Room Planner.',
    path: '/inspiration',
    ogType: 'website',
  },
  enquiry: {
    title: 'Request a Furniture or 3D Platform Quote | Bhairam',
    description:
      'Request an estimate for configured 3D furniture pieces, room plans, or early-access B2B 3D showroom integration with Bhairam in India.',
    path: '/enquiry',
    ogType: 'website',
  },
  cart: {
    title: 'Your Configured Furniture Cart | Bhairam',
    description: 'Review your configured furniture pieces, finishes, dimensions, and estimated INR subtotal before requesting a quote.',
    path: '/cart',
    robots: 'noindex, follow',
    ogType: 'website',
  },
  notFound: {
    title: 'Page Not Found | Bhairam',
    description: 'The requested page could not be found on Bhairam. Explore the 3D furniture configurator, room planner, or product catalogue.',
    path: '/',
    robots: 'noindex, nofollow',
    ogType: 'website',
  },
}

export function buildProductSeo(product: Product): RouteSeoMeta {
  const dims = formatDimensions(product.dimensions)
  const price = formatINR(product.price)
  const categoryLabel = product.category.replace('-', ' ')
  return {
    title: `${product.name} — 3D Configurator & Specs | Bhairam`,
    description: `Configure ${product.name} (${categoryLabel}) in interactive 3D. ${product.description} Default size ${dims}, starting at ${price}.`,
    path: `/product/${product.id}`,
    ogType: 'product',
    image: `${SITE_URL}${product.images[0]}`,
    imageAlt: `${product.name} ${categoryLabel} preview (${dims})`,
  }
}

export function buildViewInRoomSeo(product?: Product): RouteSeoMeta {
  if (!product) {
    return {
      title: 'View Furniture in Your Room | Bhairam',
      description: 'Preview configured 3D furniture pieces over your live mobile camera view.',
      path: '/shop',
      robots: 'noindex, nofollow',
    }
  }
  return {
    title: `View ${product.name} in Your Room | Bhairam`,
    description: `Preview ${product.name} over your live mobile camera view using Bhairam's interactive 3D overlay.`,
    path: `/view-in-room/${product.id}`,
    robots: 'noindex, follow',
    image: `${SITE_URL}${product.images[0]}`,
    imageAlt: `${product.name} 3D camera overlay preview`,
  }
}

import type { Product } from '@/types/product'
import { getMaterial } from '@/data/materials'
import { formatDimensions } from '@/utils/dimensions'

interface ProductImageProps {
  product: Product
  className?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  alt?: string
}

export function ProductImage({
  product,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  alt,
}: ProductImageProps) {
  const categoryLabel = product.category.replace('-', ' ')
  const primaryMat = getMaterial(product.materials[0]).name
  const dims = formatDimensions(product.dimensions)
  const resolvedAlt = alt ?? `${product.name} — ${categoryLabel} in ${primaryMat} finish (${dims})`

  return (
    <div className={`relative bg-gradient-to-br from-stone-100 to-stone-200 ${className}`}>
      <img
        src={product.images[0]}
        alt={resolvedAlt}
        width={400}
        height={500}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className="w-full h-full object-cover"
      />
    </div>
  )
}

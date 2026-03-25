'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface ProductCardProps {
  product: Product
  onAddToCart?: (productId: string) => void
  onAddToWishlist?: (productId: string) => void
}

export function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const imageUrl = product.images?.[0]?.image_url || '/placeholder.png'

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="card h-full overflow-hidden hover:shadow-lg transition-all">
        <div className="relative w-full aspect-square overflow-hidden bg-gray-100">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition-transform"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {product.featured && (
            <Badge variant="success" className="absolute top-2 right-2">
              Featured
            </Badge>
          )}
          {product.compare_at_price && (
            <Badge variant="warning" className="absolute top-2 left-2">
              {Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)}% OFF
            </Badge>
          )}
        </div>

        <div className="p-4 flex flex-col h-full">
          <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.name}</h3>

          {product.short_description && (
            <p className="text-xs text-gray-600 line-clamp-2 mb-3">{product.short_description}</p>
          )}

          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg font-bold text-primary-600">{formatPrice(product.price)}</span>
            {product.compare_at_price && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>

          {product.rating > 0 && (
            <div className="flex items-center gap-1 mb-4 text-xs">
              <div className="flex text-accent-500">
                {[...Array(Math.round(product.rating))].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <span className="text-gray-600">({product.review_count})</span>
            </div>
          )}

          <div className="mt-auto flex gap-2">
            <Button
              onClick={(e) => {
                e.preventDefault()
                onAddToCart?.(product.id)
              }}
              variant="primary"
              size="sm"
              className="flex-1"
            >
              Add to Cart
            </Button>
            <button
              onClick={(e) => {
                e.preventDefault()
                setIsWishlisted(!isWishlisted)
                onAddToWishlist?.(product.id)
              }}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              <Heart
                className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
              />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
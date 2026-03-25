'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Star, Heart, Share2, Truck, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card, CardBody } from '@/components/ui/Card'
import { formatPrice } from '@/lib/utils'

// Mock product data
const mockProduct = {
  id: '1',
  name: 'Premium Wireless Earbuds Pro Max',
  slug: 'premium-wireless-earbuds-pro-max',
  price: 15000,
  compare_at_price: 25000,
  rating: 4.6,
  review_count: 234,
  stock_quantity: 45,
  short_description: 'Crystal clear sound with active noise cancellation',
  full_description: 'Experience premium audio quality with our professional-grade wireless earbuds. Featuring advanced noise cancellation, 30-hour battery life, and premium comfort fit.',
  images: [
    { image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop', alt_text: 'Front view' },
    { image_url: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop', alt_text: 'Side view' },
  ],
  sku: 'WEB-EARBUDS-001',
  brand: 'AudioTech Pro',
  tags: ['Electronics', 'Audio', 'Wireless', 'Featured'],
}

const reviews = [
  { id: '1', author: 'John Doe', rating: 5, title: 'Excellent quality', comment: 'Best earbuds I\'ve ever owned!' },
  { id: '2', author: 'Jane Smith', rating: 4, title: 'Great sound', comment: 'Very good audio quality and comfort' },
]

export default function ProductDetailsPage() {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const discount = mockProduct.compare_at_price
    ? Math.round(((mockProduct.compare_at_price - mockProduct.price) / mockProduct.compare_at_price) * 100)
    : 0

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-max">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            <div className="mb-4">
              <div className="bg-white rounded-xl overflow-hidden relative aspect-square">
                <Image
                  src={mockProduct.images[selectedImage].image_url}
                  alt={mockProduct.images[selectedImage].alt_text}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {mockProduct.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`rounded-lg overflow-hidden border-2 ${
                    selectedImage === i ? 'border-primary-600' : 'border-gray-300'
                  }`}
                >
                  <Image
                    src={img.image_url}
                    alt=""
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{mockProduct.name}</h1>
                  <p className="text-gray-600 mb-4">{mockProduct.short_description}</p>
                </div>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'
                    }`}
                  />
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex text-accent-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.round(mockProduct.rating) ? 'fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  ({mockProduct.review_count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-primary-600">
                  {formatPrice(mockProduct.price)}
                </span>
                {mockProduct.compare_at_price && (
                  <>
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(mockProduct.compare_at_price)}
                    </span>
                    <Badge variant="warning">{discount}% OFF</Badge>
                  </>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {mockProduct.stock_quantity > 10 ? (
                  <Badge variant="success">In Stock ({mockProduct.stock_quantity})</Badge>
                ) : mockProduct.stock_quantity > 0 ? (
                  <Badge variant="warning">Low Stock ({mockProduct.stock_quantity})</Badge>
                ) : (
                  <Badge variant="error">Out of Stock</Badge>
                )}
              </div>
            </div>

            {/* Add to Cart */}
            <Card className="mb-6">
              <CardBody className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium">Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-gray-100"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <Button variant="primary" size="lg" className="w-full">
                  Add to Cart
                </Button>
              </CardBody>
            </Card>

            {/* Benefits */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-sm">Free Delivery</p>
                  <p className="text-xs text-gray-600">On orders over ₦25,000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-sm">Secure Payment</p>
                  <p className="text-xs text-gray-600">100% protected transactions</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Reviews Tabs */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardBody>
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed">{mockProduct.full_description}</p>

                <h3 className="text-lg font-semibold mt-6 mb-3">Specifications</h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">SKU</dt>
                    <dd className="font-medium">{mockProduct.sku}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Brand</dt>
                    <dd className="font-medium">{mockProduct.brand}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Rating</dt>
                    <dd className="font-medium">{mockProduct.rating}/5</dd>
                  </div>
                </dl>
              </CardBody>
            </Card>
          </div>

          {/* Reviews Sidebar */}
          <div>
            <Card>
              <CardBody>
                <h2 className="text-lg font-bold mb-4">Customer Reviews</h2>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="pb-4 border-b border-gray-200 last:border-0">
                      <div className="flex gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'fill-accent-500 text-accent-500' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="font-semibold text-sm">{review.title}</p>
                      <p className="text-xs text-gray-600 mb-2">{review.author}</p>
                      <p className="text-sm text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
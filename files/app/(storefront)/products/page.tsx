'use client'

import { useState, useEffect } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { Card, CardBody } from '@/components/ui/Card'
import { Select } from '@/components/ui/Select'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { ChevronDown } from 'lucide-react'

// Mock data - replace with real API calls
const mockProducts = Array(12).fill(null).map((_, i) => ({
  id: `${i + 1}`,
  name: `Product ${i + 1}`,
  slug: `product-${i + 1}`,
  price: 5000 + i * 1000,
  compare_at_price: i % 2 === 0 ? 10000 + i * 1000 : undefined,
  rating: 3.5 + Math.random() * 1.5,
  review_count: Math.floor(Math.random() * 300),
  featured: i < 3,
  images: [{ image_url: `https://images.unsplash.com/photo-${1500000000 + i}?w=400&h=400&fit=crop` }],
}))

export default function ProductsPage() {
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredProducts, setFilteredProducts] = useState(mockProducts)

  useEffect(() => {
    let filtered = mockProducts.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number)
      filtered = filtered.filter((p) => p.price >= min && p.price <= max)
    }

    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    }

    setFilteredProducts(filtered)
  }, [sortBy, priceRange, searchQuery])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-max py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Products</h1>
          <Input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
          />
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <Card>
              <CardBody className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Price Range</h3>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full input-field text-sm"
                  >
                    <option value="all">All Prices</option>
                    <option value="0-5000">Under ₦5,000</option>
                    <option value="5000-10000">₦5,000 - ₦10,000</option>
                    <option value="10000-25000">₦10,000 - ₦25,000</option>
                    <option value="25000-50000">₦25,000 - ₦50,000</option>
                    <option value="50000-1000000">Over ₦50,000</option>
                  </select>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Category</h3>
                  <div className="space-y-2">
                    {['Electronics', 'Fashion', 'Home', 'Beauty'].map((cat) => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded" />
                        <span className="text-sm">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button variant="primary" className="w-full">
                  Apply Filters
                </Button>
              </CardBody>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort Controls */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-gray-600">
                Showing {filteredProducts.length} products
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field text-sm"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product as any} />
                ))}
              </div>
            ) : (
              <Card>
                <CardBody className="text-center py-12">
                  <p className="text-gray-600">No products found matching your criteria.</p>
                  <Button variant="outline" className="mt-4" onClick={() => setSearchQuery('')}>
                    Clear Filters
                  </Button>
                </CardBody>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
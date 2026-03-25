import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ProductCard } from '@/components/ProductCard'
import { Card, CardBody } from '@/components/ui/Card'
import { ShieldCheck, Truck, Award, HeadphonesIcon } from 'lucide-react'

// Mock featured products - replace with real data fetch
const featuredProducts = [
  {
    id: '1',
    name: 'Wireless Earbuds Pro',
    slug: 'wireless-earbuds-pro',
    price: 12500,
    compare_at_price: 18000,
    rating: 4.5,
    review_count: 128,
    featured: true,
    images: [{ image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop' }],
  },
  {
    id: '2',
    name: 'Smart Watch Ultra',
    slug: 'smart-watch-ultra',
    price: 25000,
    rating: 4.8,
    review_count: 256,
    featured: true,
    images: [{ image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop' }],
  },
  {
    id: '3',
    name: 'Premium Phone Case',
    slug: 'premium-phone-case',
    price: 3500,
    compare_at_price: 6000,
    rating: 4.3,
    review_count: 89,
    images: [{ image_url: 'https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=400&h=400&fit=crop' }],
  },
]

const categories = [
  { name: 'Electronics', icon: '📱', slug: 'electronics' },
  { name: 'Fashion', icon: '👗', slug: 'fashion' },
  { name: 'Home & Kitchen', icon: '🏠', slug: 'home-kitchen' },
  { name: 'Beauty', icon: '💄', slug: 'beauty' },
  { name: 'Groceries', icon: '🛒', slug: 'groceries' },
  { name: 'Sports', icon: '⚽', slug: 'sports' },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 md:py-24">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Shop Quality Products at the Best Prices
              </h1>
              <p className="text-lg text-primary-100 mb-6">
                Fast delivery. Secure payment. Trusted shopping across Nigeria.
              </p>
              <Link href="/products">
                <Button variant="secondary" size="lg">
                  Shop Now
                </Button>
              </Link>
            </div>
            <div className="hidden md:block text-6xl">
              🛍️
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container-max">
          <h2 className="text-2xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/category/${cat.slug}`}>
                <Card className="p-4 text-center hover:bg-primary-50 cursor-pointer">
                  <div className="text-4xl mb-2">{cat.icon}</div>
                  <p className="font-semibold text-sm">{cat.name}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-gray-50">
        <div className="container-max">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <Link href="/products">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12">
        <div className="container-max">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <ShieldCheck className="w-12 h-12 text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Secure Payments</h3>
              <p className="text-sm text-gray-600">Bank-level encryption on all transactions</p>
            </Card>
            <Card className="p-6 text-center">
              <Truck className="w-12 h-12 text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Same-day delivery in Lagos, Abuja & nearby areas</p>
            </Card>
            <Card className="p-6 text-center">
              <Award className="w-12 h-12 text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-sm text-gray-600">100% authentic products from trusted sellers</p>
            </Card>
            <Card className="p-6 text-center">
              <HeadphonesIcon className="w-12 h-12 text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600">Chat, call, or email our support team anytime</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 bg-primary-600 text-white">
        <div className="container-max">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-2xl font-bold mb-3">Subscribe to Our Newsletter</h2>
            <p className="mb-6">Get exclusive deals and new product launches delivered to your inbox.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg text-gray-900"
              />
              <Button variant="secondary">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(supabaseUrl, supabaseServiceKey)

const categories = [
  { name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and electronics', sort_order: 1 },
  { name: 'Phones & Accessories', slug: 'phones-accessories', description: 'Mobile phones and accessories', sort_order: 2 },
  { name: 'Fashion', slug: 'fashion', description: 'Clothing and fashion items', sort_order: 3 },
  { name: 'Beauty & Personal Care', slug: 'beauty-care', description: 'Beauty and personal care', sort_order: 4 },
  { name: 'Groceries', slug: 'groceries', description: 'Fresh groceries and food items', sort_order: 5 },
  { name: 'Home & Kitchen', slug: 'home-kitchen', description: 'Home appliances and kitchen items', sort_order: 6 },
  { name: 'Baby Products', slug: 'baby-products', description: 'Products for babies', sort_order: 7 },
  { name: 'Health & Wellness', slug: 'health-wellness', description: 'Health and wellness products', sort_order: 8 },
]

const products = [
  {
    name: 'Wireless Earbuds Pro',
    slug: 'wireless-earbuds-pro',
    short_description: 'Crystal clear sound with active noise cancellation',
    full_description: 'Premium wireless earbuds with noise cancellation, 30-hour battery life',
    category_id: null, // Will be updated
    brand: 'AudioTech Pro',
    sku: 'WEB-AUDIO-001',
    price: 12500,
    compare_at_price: 18000,
    stock_quantity: 45,
    featured: true,
    rating: 4.6,
    review_count: 234,
  },
  {
    name: 'Smart Watch Ultra',
    slug: 'smart-watch-ultra',
    short_description: 'Advanced fitness tracking and notifications',
    full_description: 'Full-featured smartwatch with health monitoring, GPS, and all-day battery',
    category_id: null,
    brand: 'WatchTech',
    sku: 'SWU-WATCH-001',
    price: 25000,
    compare_at_price: null,
    stock_quantity: 28,
    featured: true,
    rating: 4.8,
    review_count: 156,
  },
  {
    name: 'Premium Phone Case',
    slug: 'premium-phone-case',
    short_description: 'Military-grade protection with stylish design',
    full_description: 'Durable phone case with drop protection and premium materials',
    category_id: null,
    brand: 'CaseGuard',
    sku: 'PPC-PHONE-001',
    price: 3500,
    compare_at_price: 6000,
    stock_quantity: 120,
    featured: false,
    rating: 4.3,
    review_count: 89,
  },
]

const banners = [
  {
    title: 'Flash Sale - Up to 50% Off',
    description: 'Limited time offers on selected items',
    image_url: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1200&h=400&fit=crop',
    link_url: '/products?discount=flash',
    position: 'hero',
    is_active: true,
    sort_order: 1,
  },
  {
    title: 'New Arrivals This Week',
    description: 'Check out the latest products',
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=400&fit=crop',
    link_url: '/products?filter=new',
    position: 'promo',
    is_active: true,
    sort_order: 2,
  },
]

async function seed() {
  try {
    console.log('Starting seed...')

    // Seed categories
    console.log('Seeding categories...')
    const { data: categoriesData, error: categoriesError } = await supabase
      .from('categories')
      .insert(categories)
      .select()

    if (categoriesError) throw categoriesError
    console.log(`✓ Seeded ${categoriesData.length} categories`)

    // Seed products
    console.log('Seeding products...')
    const electronicsCategory = categoriesData.find((c) => c.slug === 'electronics')
    const phonesCategory = categoriesData.find((c) => c.slug === 'phones-accessories')

    const productsToInsert = products.map((p, i) => ({
      ...p,
      category_id: i === 0 ? electronicsCategory.id : phonesCategory.id,
    }))

    const { data: productsData, error: productsError } = await supabase
      .from('products')
      .insert(productsToInsert)
      .select()

    if (productsError) throw productsError
    console.log(`✓ Seeded ${productsData.length} products`)

    // Seed banners
    console.log('Seeding banners...')
    const { data: bannersData, error: bannersError } = await supabase
      .from('banners')
      .insert(banners)

    if (bannersError) throw bannersError
    console.log(`✓ Seeded ${banners.length} banners`)

    console.log('✅ Seed completed successfully!')
  } catch (error) {
    console.error('❌ Seed failed:', error)
    process.exit(1)
  }
}

seed()
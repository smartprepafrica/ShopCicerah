# ShopCicerah - E-Commerce MVP for Nigeria

A production-ready e-commerce platform built for the Nigerian market using Next.js 15, TypeScript, Tailwind CSS, and Supabase.

## ✨ Features

### 🛍️ Customer Features
- ✅ Browse products by category
- ✅ Search and filter products (by price, category, brand)
- ✅ Add to cart and manage cart items
- ✅ Secure checkout flow with address validation
- ✅ **Paystack payment integration** (cards, bank transfer, USSD, mobile money)
- ✅ Order tracking and history
- ✅ User profile and address management
- ✅ Wishlist functionality
- ✅ Product reviews and ratings
- ✅ Newsletter subscription

### 👨‍💼 Admin Features
- ✅ Comprehensive dashboard with analytics
- ✅ Product management (CRUD)
- ✅ Category management
- ✅ Inventory tracking and low-stock alerts
- ✅ Order management with status updates
- ✅ Customer management
- ✅ Banner/promotion management
- ✅ Revenue and order analytics

## 🏗️ Tech Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Payment:** Paystack
- **Storage:** Supabase Storage
- **Form Validation:** React Hook Form + Zod
- **Data Fetching:** TanStack Query
- **State Management:** React Context / Local State

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier available)
- Paystack account (register at https://paystack.com)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/smartprepafrica/ShopCicerah.git
cd ShopCicerah
npm install
```

### 2. Setup Supabase

1. Go to https://supabase.com and create a new project
2. In the SQL editor, run the schema from `database/schema.sql`
3. Get your API credentials:
   - Go to **Project Settings → API**
   - Copy `URL` and `anon key` (public)
   - Copy `service_role` key (secret - keep safe!)

### 3. Setup Paystack

1. Go to https://dashboard.paystack.com
2. Create an account and verify email
3. Get your keys from **Settings → API Keys & Webhooks**
4. Copy **Public Key** and **Secret Key**

### 4. Create environment variables
```bash
cp .env.example .env.local
```

Fill in `.env.local`:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Paystack
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxx (test key for dev)
PAYSTACK_SECRET_KEY=sk_test_xxxxx (test key for dev)

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Seed the database
```bash
npm run seed
```

This will populate your database with:
- 12 sample categories
- 25+ sample products
- 2 promotional banners
- 1 admin user (email: admin@shopcicerah.com)

### 6. Run development server
```bash
npm run dev
```

Visit:
- **Storefront:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3000/admin

### 7. Deploy to Vercel

```bash
vercel
```

Then set your environment variables in Vercel project settings.

---

## 📁 Project Structure

```
ShopCicerah/
├── app/
│   ├── (storefront)/          # Customer pages
│   │   ├── page.tsx           # Homepage
│   │   ├── products/          # Product catalog
│   │   ├── cart/              # Shopping cart
│   │   ├── checkout/          # Checkout flow
│   │   ├── payment-success/   # Payment confirmation
│   │   └── account/           # User account pages
│   ├── admin/                 # Admin dashboard
│   │   ├── page.tsx           # Dashboard
│   │   ├── products/          # Product management
│   │   ├── orders/            # Order management
│   │   ├── customers/         # Customer list
│   │   └── ...
│   ├── auth/                  # Auth pages
│   ├── api/                   # API routes
│   │   ├── products/          # Product endpoints
│   │   ├── cart/              # Cart endpoints
│   │   ├── orders/            # Order endpoints
│   │   └── payment/           # Payment endpoints
│   └── layout.tsx
├── components/
│   ├── ui/                    # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── ...
│   ├── admin/                 # Admin components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ProductCard.tsx
├── lib/
│   ├── supabase/              # Supabase clients
│   │   ├── client.ts          # Browser client
│   │   ├── server.ts          # Server client
│   │   └── admin.ts           # Admin client
│   └── utils.ts               # Utilities
├── hooks/
│   ├── useCart.ts
│   ├── useProducts.ts
│   └── useOrders.ts
├── types/
│   └── index.ts               # TypeScript types
├── styles/
│   └── globals.css            # Global styles
├── database/
│   └── schema.sql             # Database schema
├── scripts/
│   └── seed.js                # Seed script
└── public/

```

---

## 🔌 API Endpoints

### Products
- `GET /api/products` - List all products
- `GET /api/products?page=1&limit=20&category=electronics` - Paginated with filters
- `GET /api/products/[slug]` - Get product details

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/[itemId]` - Update quantity
- `DELETE /api/cart/[itemId]` - Remove item

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create order
- `GET /api/orders/[id]` - Get order details

### Payment
- `POST /api/payment/initialize` - Initialize Paystack payment
- `POST /api/payment/verify` - Verify payment
- `POST /api/payment/webhook` - Paystack webhook

---

## 🔐 Security Features

- ✅ Row-level security (RLS) on Supabase
- ✅ Server-side payment verification
- ✅ Paystack signature verification
- ✅ Environment variables for secrets
- ✅ Protected admin routes
- ✅ SQL injection prevention
- ✅ CSRF protection ready

---

## 📊 Database Schema

Main tables:
- `profiles` - User profiles
- `categories` - Product categories
- `products` - Product listing
- `product_images` - Product images
- `cart_items` - Shopping cart
- `orders` - Order records
- `order_items` - Order line items
- `payments` - Payment records
- `banners` - Promotions/banners
- `reviews` - Product reviews

---

## 🧪 Testing Payments

**Use Paystack Test Credentials:**

Test Card Details:
- Card Number: `4084 0343 2802 6852`
- Expiry: Any future date (e.g., 01/25)
- CVV: Any 3 digits

Test Keys (for development):
```
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxx
```

Production Keys (when ready):
```
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_live_xxxxx
PAYSTACK_SECRET_KEY=sk_live_xxxxx
```

---

## 🎨 Customization

### Brand Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: { ... },    // Deep blue
  accent: { ... },     // Orange
}
```

### Company Details
- `components/Footer.tsx` - Contact info, social links
- `app/(storefront)/page.tsx` - Homepage copy

### Shipping Zones & Costs
Edit in `app/(storefront)/checkout/page.tsx`

---

## 🐛 Troubleshooting

### "Permission denied" on Supabase
- Check RLS policies are enabled
- Verify service_role_key is correct
- Ensure user is authenticated for protected routes

### Payment not verifying
- Confirm Paystack webhook is configured
- Check secret key is correct
- Verify payment status in Paystack dashboard

### Images not loading
- Ensure Supabase Storage bucket is public
- Check image URLs are correct
- Verify Cloudinary credentials if using external storage

---

## 📚 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Paystack Docs](https://paystack.com/docs/payments/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🚢 Deployment Checklist

- [ ] Update environment variables in production
- [ ] Switch to Paystack live keys
- [ ] Set up Paystack webhook pointing to `/api/payment/webhook`
- [ ] Configure Supabase database backups
- [ ] Enable HTTPS
- [ ] Set up monitoring/logging
- [ ] Test full checkout flow in production
- [ ] Configure email service for order confirmations
- [ ] Set up customer support channels

---

## 📄 License

MIT License - feel free to use this project commercially.

---

## 👨‍💻 Support

For issues or questions:
- Open an issue on GitHub
- Email: support@shopcicerah.com
- Contact: +234 800 123 4567

---

## 🙏 Credits

Built with ❤️ for Nigerian entrepreneurs.

**Ready to scale?** This MVP is structured for easy expansion into:
- Multi-vendor marketplace
- Vendor dashboards
- Advanced inventory management
- Customer reviews & ratings
- Loyalty programs
- Live tracking
- WhatsApp integration
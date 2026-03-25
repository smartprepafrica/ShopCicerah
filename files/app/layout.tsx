import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ToastProvider } from '@/components/ui/Toast'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'ShopCicerah - Quality Products at Best Prices in Nigeria',
  description: 'Shop quality products across electronics, fashion, groceries, and more. Fast delivery. Secure payment. Trusted shopping in Nigeria.',
  openGraph: {
    title: 'ShopCicerah - Shopping Made Easy in Nigeria',
    description: 'Quality products, competitive prices, and fast delivery.',
    url: process.env.NEXT_PUBLIC_APP_URL,
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ToastProvider />
      </body>
    </html>
  )
}
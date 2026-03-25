'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="container-max">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
              SC
            </div>
            <span className="hidden sm:inline text-lg font-bold text-primary-600">ShopCicerah</span>
          </Link>

          <div className="hidden md:flex items-center gap-4 flex-1 mx-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/cart">
              <Button variant="ghost" size="sm">
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden lg:inline">Cart</span>
              </Button>
            </Link>
            <Link href="/account">
              <Button variant="ghost" size="sm">
                <User className="w-5 h-5" />
                <span className="hidden lg:inline">Account</span>
              </Button>
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-2">
            <div className="px-4 pb-2">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <Link href="/products" className="block px-4 py-2 hover:bg-gray-100">
              Products
            </Link>
            <Link href="/cart" className="block px-4 py-2 hover:bg-gray-100">
              Cart
            </Link>
            <Link href="/account" className="block px-4 py-2 hover:bg-gray-100">
              Account
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
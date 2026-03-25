'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { formatPrice } from '@/lib/utils'

const mockCart = [
  {
    id: '1',
    product: {
      id: '1',
      name: 'Wireless Earbuds Pro',
      slug: 'wireless-earbuds-pro',
      price: 12500,
      images: [{ image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop' }],
    },
    quantity: 2,
  },
  {
    id: '2',
    product: {
      id: '2',
      name: 'Phone Case Premium',
      slug: 'phone-case-premium',
      price: 3500,
      images: [{ image_url: 'https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=200&h=200&fit=crop' }],
    },
    quantity: 1,
  },
]

export default function CartPage() {
  const [cart, setCart] = useState(mockCart)

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const shipping = subtotal > 25000 ? 0 : 1500
  const total = subtotal + shipping

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId)
    } else {
      setCart(
        cart.map((item) =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      )
    }
  }

  const removeItem = (itemId: string) => {
    setCart(cart.filter((item) => item.id !== itemId))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-max">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cart.length > 0 ? (
              <div className="space-y-4">
                {cart.map((item) => (
                  <Card key={item.id}>
                    <CardBody className="flex gap-4">
                      <Image
                        src={item.product.images[0].image_url}
                        alt={item.product.name}
                        width={100}
                        height={100}
                        className="rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">{item.product.name}</h3>
                        <p className="text-lg font-bold text-primary-600">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-4">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            −
                          </button>
                          <span className="px-4 py-1 border-x border-gray-300">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardBody className="text-center py-12">
                  <p className="text-gray-600 mb-4">Your cart is empty</p>
                  <Link href="/products">
                    <Button variant="primary">Continue Shopping</Button>
                  </Link>
                </CardBody>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold">Order Summary</h2>
              </CardHeader>
              <CardBody className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-green-600">Free shipping on this order!</p>
                )}
                <div className="border-t pt-4 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-primary-600">{formatPrice(total)}</span>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={cart.length === 0}
                >
                  Proceed to Checkout
                </Button>

                <Link href="/products">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
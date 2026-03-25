'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Loader } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { toast } from '@/components/ui/Toast'

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phoneNumber: z.string().min(11, 'Valid phone number required'),
  state: z.string().min(1, 'State is required'),
  city: z.string().min(1, 'City is required'),
  area: z.string().optional(),
  streetAddress: z.string().min(5, 'Street address is required'),
  landmark: z.string().optional(),
  deliveryNotes: z.string().optional(),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

const nigerianStates = [
  'Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan',
  'Enugu', 'Kaduna', 'Abeokuta', 'Benin City', 'Maiduguri',
  'Katsina', 'Sokoto', 'Yobe', 'Bauchi', 'Gombe'
]

interface CartItem {
  id: string
  product: {
    id: string
    name: string
    price: number
  }
  quantity: number
}

interface CheckoutCompleteProps {
  cartItems: CartItem[]
  subtotal: number
  shipping: number
}

export function CheckoutComplete({ cartItems, subtotal, shipping }: CheckoutCompleteProps) {
  const router = useRouter()
  const [step, setStep] = useState<'address' | 'payment'>('address')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  })

  const total = subtotal + shipping

  const onAddressSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true)
    try {
      // Create order
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            product_id: item.product.id,
            product_name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
          })),
          subtotal,
          shipping_cost: shipping,
          phone_number: data.phoneNumber,
          delivery_notes: data.deliveryNotes,
        }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to create order')
      }

      const result = await res.json()
      setOrderId(result.data.order.id)
      toast.success('Order created! Proceeding to payment...')
      setStep('payment')
    } catch (error: any) {
      toast.error(error.message || 'Failed to create order')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePayment = async () => {
    if (!orderId) {
      toast.error('Order not found')
      return
    }

    setIsSubmitting(true)
    try {
      // Initialize Paystack payment
      const res = await fetch('/api/payment/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          email: watch('email'),
          order_id: orderId,
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to initialize payment')
      }

      const result = await res.json()

      // Redirect to Paystack
      if (typeof window !== 'undefined') {
        window.location.href = result.data.authorization_url
      }
    } catch (error: any) {
      toast.error(error.message || 'Payment initialization failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-max">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {step === 'address' && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold">Delivery Address</h2>
                </CardHeader>
                <CardBody>
                  <form onSubmit={handleSubmit(onAddressSubmit)} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="Full Name"
                        placeholder="John Doe"
                        error={errors.fullName?.message}
                        {...register('fullName')}
                      />
                      <Input
                        label="Email"
                        type="email"
                        placeholder="john@example.com"
                        error={errors.email?.message}
                        {...register('email')}
                      />
                    </div>

                    <Input
                      label="Phone Number"
                      placeholder="+234 800 123 4567"
                      error={errors.phoneNumber?.message}
                      {...register('phoneNumber')}
                    />

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Select
                        label="State"
                        options={nigerianStates.map((s) => ({ value: s, label: s }))}
                        error={errors.state?.message}
                        {...register('state')}
                      />
                      <Input
                        label="City"
                        placeholder="Your city"
                        error={errors.city?.message}
                        {...register('city')}
                      />
                    </div>

                    <Input
                      label="Area/Locality"
                      placeholder="Area or suburb"
                      {...register('area')}
                    />

                    <Input
                      label="Street Address"
                      placeholder="House number and street name"
                      error={errors.streetAddress?.message}
                      {...register('streetAddress')}
                    />

                    <Input
                      label="Landmark (Optional)"
                      placeholder="e.g., Next to the mall"
                      {...register('landmark')}
                    />

                    <Input
                      label="Delivery Notes (Optional)"
                      placeholder="Any special instructions..."
                      {...register('deliveryNotes')}
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full"
                      isLoading={isSubmitting}
                    >
                      Continue to Payment
                    </Button>
                  </form>
                </CardBody>
              </Card>
            )}

            {step === 'payment' && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-bold">Payment Method</h2>
                </CardHeader>
                <CardBody className="space-y-4">
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border-2 border-primary-600 rounded-lg cursor-pointer">
                      <input type="radio" checked onChange={() => {}} className="w-4 h-4" />
                      <div className="ml-3">
                        <p className="font-semibold">Paystack Payment</p>
                        <p className="text-sm text-gray-600">Card, Bank Transfer, USSD, Mobile Money</p>
                      </div>
                    </label>
                  </div>

                  <p className="text-sm text-gray-600">
                    You will be redirected to Paystack to complete your payment securely.
                  </p>

                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handlePayment}
                    isLoading={isSubmitting}
                  >
                    {isSubmitting && <Loader className="w-4 h-4 animate-spin" />}
                    Proceed to Payment
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setStep('address')}
                  >
                    Back to Address
                  </Button>
                </CardBody>
              </Card>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <h2 className="font-bold">Order Summary</h2>
              </CardHeader>
              <CardBody className="space-y-4">
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.product.name} x{item.quantity}</span>
                      <span className="font-medium">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                </div>

                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary-600">{formatPrice(total)}</span>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
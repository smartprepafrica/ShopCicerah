'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils'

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
  'Enugu', 'Kaduna', 'Abeokuta', 'Benin City', 'Maiduguri'
]

export default function CheckoutPage() {
  const [step, setStep] = useState<'address' | 'payment' | 'confirmation'>('address')
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  })

  const selectedState = watch('state')

  const onSubmit = (data: CheckoutFormData) => {
    console.log('Form data:', data)
    setStep('payment')
  }

  const subtotal = 16000
  const shipping = 1500
  const total = subtotal + shipping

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
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

                    <Button type="submit" variant="primary" size="lg" className="w-full">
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
                        <p className="text-sm text-gray-600">Card, Bank Transfer, USSD</p>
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
                    onClick={() => setStep('confirmation')}
                  >
                    Proceed to Payment
                  </Button>
                </CardBody>
              </Card>
            )}

            {step === 'confirmation' && (
              <Card>
                <CardBody className="text-center py-12">
                  <div className="text-6xl mb-4">✓</div>
                  <h2 className="text-2xl font-bold mb-2">Order Placed!</h2>
                  <p className="text-gray-600 mb-4">
                    Your order #SC-123456 has been confirmed
                  </p>
                  <p className="text-sm text-gray-600">
                    A confirmation email has been sent to your inbox.
                  </p>
                  <Button variant="primary" className="mt-6">
                    View Order Status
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
                  {[
                    { name: 'Wireless Earbuds Pro', price: 12500, qty: 1 },
                    { name: 'Phone Case', price: 3500, qty: 1 },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span>{item.name} x{item.qty}</span>
                      <span className="font-medium">{formatPrice(item.price * item.qty)}</span>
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
                    <span>{formatPrice(shipping)}</span>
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
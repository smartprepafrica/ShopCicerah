'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardBody } from '@/components/ui/Card'
import { CheckCircle, Loader } from 'lucide-react'
import { toast } from '@/components/ui/Toast'

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [isVerifying, setIsVerifying] = useState(true)
  const [orderDetails, setOrderDetails] = useState<any>(null)

  const reference = searchParams.get('reference')

  useEffect(() => {
    if (!reference) {
      router.push('/cart')
      return
    }

    const verifyPayment = async () => {
      try {
        const res = await fetch('/api/payment/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reference }),
        })

        if (!res.ok) {
          throw new Error('Payment verification failed')
        }

        const result = await res.json()
        setOrderDetails(result.data)
        toast.success('Payment successful!')
      } catch (error: any) {
        toast.error(error.message || 'Payment verification failed')
        setTimeout(() => router.push('/cart'), 2000)
      } finally {
        setIsVerifying(false)
      }
    }

    verifyPayment()
  }, [reference, router])

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardBody className="text-center py-12">
            <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-primary-600" />
            <p className="text-gray-600">Verifying your payment...</p>
          </CardBody>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-max">
        <Card className="max-w-md mx-auto">
          <CardBody className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Payment Successful!</h1>
            <p className="text-gray-600 mb-6">
              Your order has been confirmed and will be processed shortly.
            </p>

            {orderDetails && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Reference:</span>
                  <span className="font-mono font-semibold">{reference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-semibold">₦{orderDetails.amount?.toLocaleString()}</span>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <Link href="/account/orders" className="block">
                <Button variant="primary" className="w-full">
                  View Order Status
                </Button>
              </Link>
              <Link href="/products" className="block">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
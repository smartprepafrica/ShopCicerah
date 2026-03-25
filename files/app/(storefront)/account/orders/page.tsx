'use client'

import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Eye, Download } from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'

export default function OrdersPage() {
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await fetch('/api/orders')
      if (!res.ok) throw new Error('Failed to fetch orders')
      return res.json()
    },
  })

  const orders = ordersData?.data || []

  const getStatusColor = (status: string) => {
    const statusMap: Record<string, 'success' | 'warning' | 'error' | 'info'> = {
      pending: 'warning',
      paid: 'info',
      processing: 'info',
      shipped: 'warning',
      delivered: 'success',
      cancelled: 'error',
      refunded: 'error',
    }
    return statusMap[status] || 'default'
  }

  return (
    <div className="container-max py-8">
      <h1 className="text-3xl font-bold mb-8">Order History</h1>

      {isLoading ? (
        <Card><CardBody className="text-center py-12">Loading...</CardBody></Card>
      ) : orders.length === 0 ? (
        <Card>
          <CardBody className="text-center py-12">
            <p className="text-gray-600 mb-4">You haven't placed any orders yet.</p>
            <Link href="/products">
              <Button variant="primary">Start Shopping</Button>
            </Link>
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order: any) => (
            <Card key={order.id}>
              <CardBody className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{order.order_number}</h3>
                    <Badge variant={getStatusColor(order.status)}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{formatDate(order.created_at)}</p>
                  <p className="text-sm text-gray-600">{order.items?.length || 0} items</p>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-4">
                  <div>
                    <p className="text-xs text-gray-600">Total Amount</p>
                    <p className="text-lg font-bold text-primary-600">
                      {formatPrice(order.total_amount)}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Link href={`/account/orders/${order.id}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
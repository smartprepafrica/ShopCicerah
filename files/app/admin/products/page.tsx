'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Edit, Trash2, Plus } from 'lucide-react'

const mockProducts = [
  { id: '1', name: 'Wireless Earbuds Pro', sku: 'WEB-001', price: 12500, stock: 45, status: 'active', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
  { id: '2', name: 'Phone Case Premium', sku: 'PCP-001', price: 3500, stock: 120, status: 'active', image: 'https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=100&h=100&fit=crop' },
  { id: '3', name: 'Wireless Charger', sku: 'WCH-001', price: 8000, stock: 3, status: 'active', image: 'https://images.unsplash.com/photo-1591361814882-54e0ba20f368?w=100&h=100&fit=crop' },
]

export default function AdminProductsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredProducts = mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      <Card>
        <CardBody>
          <div className="mb-4">
            <Input
              type="search"
              placeholder="Search by name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-md"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold">Product</th>
                  <th className="text-left py-3 px-4 font-semibold">SKU</th>
                  <th className="text-right py-3 px-4 font-semibold">Price</th>
                  <th className="text-center py-3 px-4 font-semibold">Stock</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-center py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={40}
                          height={40}
                          className="rounded"
                        />
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{product.sku}</td>
                    <td className="py-3 px-4 text-right font-medium">₦{product.price.toLocaleString()}</td>
                    <td className="py-3 px-4 text-center">
                      <Badge
                        variant={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}
                      >
                        {product.stock}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="success">{product.status}</Badge>
                    </td>
                    <td className="py-3 px-4 text-center space-x-2">
                      <button className="p-2 hover:bg-blue-100 text-blue-600 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-red-100 text-red-600 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
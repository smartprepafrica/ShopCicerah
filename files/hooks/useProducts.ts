'use client'

import { useQuery } from '@tanstack/react-query'
import { Product, PaginatedResponse } from '@/types'

interface UseProductsParams {
  page?: number
  limit?: number
  category?: string
  featured?: boolean
}

export function useProducts(params: UseProductsParams = {}) {
  const getProducts = async () => {
    const queryParams = new URLSearchParams()
    if (params.page) queryParams.set('page', params.page.toString())
    if (params.limit) queryParams.set('limit', params.limit.toString())
    if (params.category) queryParams.set('category', params.category)
    if (params.featured) queryParams.set('featured', 'true')

    const res = await fetch(`/api/products?${queryParams}`)
    if (!res.ok) throw new Error('Failed to fetch products')
    return res.json()
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['products', params],
    queryFn: getProducts,
  })

  return {
    products: (data?.data || []) as Product[],
    pagination: data?.pagination || null,
    isLoading,
    error: error?.message || null,
  }
}

export function useProduct(slug: string) {
  const getProduct = async () => {
    const res = await fetch(`/api/products/${slug}`)
    if (!res.ok) throw new Error('Failed to fetch product')
    return res.json()
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['product', slug],
    queryFn: getProduct,
    enabled: !!slug,
  })

  return {
    product: data?.data as Product | null,
    isLoading,
    error: error?.message || null,
  }
}
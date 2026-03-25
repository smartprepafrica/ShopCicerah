'use client'

import { useState, useCallback } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { CartItem, Product } from '@/types'
import { toast } from '@/components/ui/Toast'

export function useCart() {
  const getCart = useCallback(async () => {
    const res = await fetch('/api/cart')
    if (!res.ok) throw new Error('Failed to fetch cart')
    return res.json()
  }, [])

  const { data: cartData, isLoading, refetch } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
  })

  const addToCartMutation = useMutation({
    mutationFn: async (product_id: string, quantity: number = 1) => {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id, quantity }),
      })
      if (!res.ok) throw new Error('Failed to add to cart')
      return res.json()
    },
    onSuccess: () => {
      refetch()
      toast.success('Added to cart')
    },
    onError: () => {
      toast.error('Failed to add to cart')
    },
  })

  const updateCartItemMutation = useMutation({
    mutationFn: async (itemId: string, quantity: number) => {
      const res = await fetch(`/api/cart/${itemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      })
      if (!res.ok) throw new Error('Failed to update cart')
      return res.json()
    },
    onSuccess: () => {
      refetch()
    },
    onError: () => {
      toast.error('Failed to update cart')
    },
  })

  const removeFromCartMutation = useMutation({
    mutationFn: async (itemId: string) => {
      const res = await fetch(`/api/cart/${itemId}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Failed to remove from cart')
      return res.json()
    },
    onSuccess: () => {
      refetch()
      toast.success('Removed from cart')
    },
    onError: () => {
      toast.error('Failed to remove from cart')
    },
  })

  return {
    cart: cartData?.data || [],
    total: cartData?.total || 0,
    isLoading,
    addToCart: addToCartMutation.mutate,
    updateCartItem: updateCartItemMutation.mutate,
    removeFromCart: removeFromCartMutation.mutate,
    isUpdating:
      addToCartMutation.isPending ||
      updateCartItemMutation.isPending ||
      removeFromCartMutation.isPending,
  }
}
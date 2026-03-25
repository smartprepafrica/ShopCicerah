import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(request: NextRequest) {
  try {
    const { reference } = await request.json()

    if (!reference) {
      return NextResponse.json(
        { error: 'Reference is required' },
        { status: 400 }
      )
    }

    // Verify with Paystack
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    )

    if (!response.data.status || response.data.data.status !== 'success') {
      return NextResponse.json(
        { error: 'Payment verification failed' },
        { status: 400 }
      )
    }

    const admin = createAdminClient()
    const orderId = response.data.data.metadata.order_id

    // Update payment record
    const { error: paymentError } = await admin
      .from('payments')
      .update({
        status: 'success',
        paystack_reference: reference,
      })
      .eq('order_id', orderId)

    if (paymentError) {
      throw paymentError
    }

    // Update order status to paid
    const { error: orderError } = await admin
      .from('orders')
      .update({ status: 'paid' })
      .eq('id', orderId)

    if (orderError) {
      throw orderError
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified successfully',
      data: response.data.data,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Payment verification failed' },
      { status: 500 }
    )
  }
}
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const supabase = await createServerSupabaseClient()

    const { data: product, error } = await supabase
      .from('products')
      .select(
        `
        *,
        images:product_images(id, image_url, alt_text, sort_order),
        tags:product_tags(tag),
        category:categories(name, slug),
        reviews:reviews(id, rating, title, comment, author:profiles(full_name), created_at)
      `
      )
      .eq('slug', params.slug)
      .eq('status', 'active')
      .single()

    if (error) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: product,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
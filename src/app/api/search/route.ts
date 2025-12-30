import { NextRequest, NextResponse } from 'next/server'
import { searchProducts } from '@/lib/search'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, maxResults = 5 } = body

    if (!query) {
      return NextResponse.json(
        { error: 'Missing search query' },
        { status: 400 }
      )
    }

    const products = await searchProducts(query, maxResults)

    return NextResponse.json({ products })
  } catch (error) {
    console.error('Error searching products:', error)
    return NextResponse.json(
      { error: 'Failed to search products' },
      { status: 500 }
    )
  }
}

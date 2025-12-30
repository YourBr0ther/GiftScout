import { NextRequest, NextResponse } from 'next/server'
import { generateGiftIdeas } from '@/lib/llm'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { relationship, recipientName, interests, budget } = body

    if (!relationship || !interests || interests.length === 0 || !budget) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const ideas = await generateGiftIdeas({
      relationship,
      recipientName,
      interests,
      budget,
    })

    return NextResponse.json({ ideas })
  } catch (error) {
    console.error('Error generating gift ideas:', error)
    return NextResponse.json(
      { error: 'Failed to generate gift ideas' },
      { status: 500 }
    )
  }
}

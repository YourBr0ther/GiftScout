import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export interface GiftIdea {
  name: string
  description: string
  why_it_fits: string
  estimated_price_range: string
  search_query: string
}

export interface GenerateGiftsParams {
  relationship: string
  recipientName?: string
  interests: string[]
  budget: number
}

export async function generateGiftIdeas(params: GenerateGiftsParams): Promise<GiftIdea[]> {
  const { relationship, recipientName, interests, budget } = params

  const prompt = `You are a gift recommendation expert. Based on the following information, suggest 4-5 thoughtful gift ideas.

Recipient: ${recipientName ? `${recipientName} (${relationship})` : relationship}
Interests/Hobbies: ${interests.join(', ')}
Budget: $${budget} maximum

For each gift idea, provide:
1. Name of the gift
2. Brief description (1-2 sentences)
3. Why it fits this person
4. Estimated price range
5. A specific search query to find this item online

Respond in JSON format:
{
  "ideas": [
    {
      "name": "Gift name",
      "description": "Brief description",
      "why_it_fits": "Why this is perfect for them",
      "estimated_price_range": "$X - $Y",
      "search_query": "specific search query for this product"
    }
  ]
}

Focus on thoughtful, practical gifts that match their interests. Stay within budget.`

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    model: 'llama-3.3-70b-versatile',
    temperature: 0.7,
    response_format: { type: 'json_object' },
  })

  const content = completion.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from LLM')
  }

  const parsed = JSON.parse(content)
  return parsed.ideas as GiftIdea[]
}

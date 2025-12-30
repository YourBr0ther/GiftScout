export interface SearchResult {
  title: string
  url: string
  content: string
  score: number
}

export interface ProductResult {
  id: string
  name: string
  description: string
  price: number | null
  image_url: string | null
  buy_url: string
  retailer: string
}

export async function searchProducts(query: string, maxResults: number = 5): Promise<ProductResult[]> {
  const response = await fetch('https://api.tavily.com/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query: `buy ${query} product`,
      search_depth: 'basic',
      include_images: true,
      max_results: maxResults,
    }),
  })

  if (!response.ok) {
    throw new Error(`Tavily search failed: ${response.statusText}`)
  }

  const data = await response.json()

  // Transform Tavily results into product format
  const products: ProductResult[] = data.results.map((result: SearchResult & { images?: string[] }, index: number) => {
    // Try to extract price from content
    const priceMatch = result.content.match(/\$(\d+(?:\.\d{2})?)/);
    const price = priceMatch ? parseFloat(priceMatch[1]) : null;

    // Extract retailer from URL
    const url = new URL(result.url);
    const retailer = url.hostname.replace('www.', '').split('.')[0];

    return {
      id: `product-${index}-${Date.now()}`,
      name: result.title.split(' - ')[0].split(' | ')[0].substring(0, 80),
      description: result.content.substring(0, 200),
      price,
      image_url: result.images?.[0] || null,
      buy_url: result.url,
      retailer: retailer.charAt(0).toUpperCase() + retailer.slice(1),
    };
  });

  return products;
}

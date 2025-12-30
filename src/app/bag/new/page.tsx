'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { GiftBagSVG } from '@/components/gift-bag/GiftBagSVG'
import { GiftItemCard } from '@/components/gift-bag/GiftItemCard'
import { useAuth } from '@/components/auth/AuthProvider'
import { createClient } from '@/lib/supabase/client'
import {
  Gift,
  Loader2,
  Sparkles,
  ArrowLeft,
  Save,
  Share2,
  RefreshCw,
} from 'lucide-react'

interface GiftIdea {
  name: string
  description: string
  why_it_fits: string
  estimated_price_range: string
  search_query: string
}

interface Product {
  id: string
  name: string
  description: string
  price: number | null
  image_url: string | null
  buy_url: string
  retailer: string
}

interface FormData {
  relationship: string
  recipientName: string
  interests: string[]
  budget: number
  wrapType: 'bag' | 'wrap'
}

export default function NewBagPage() {
  const [formData, setFormData] = useState<FormData | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [ideas, setIdeas] = useState<GiftIdea[]>([])
  const [products, setProducts] = useState<Record<string, Product[]>>({})
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([])
  const [activeIdea, setActiveIdea] = useState<number>(0)
  const [searchingFor, setSearchingFor] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()
  const { user } = useAuth()
  const supabase = createClient()

  // Load form data from session storage
  useEffect(() => {
    const stored = sessionStorage.getItem('giftScoutForm')
    if (stored) {
      const data = JSON.parse(stored) as FormData
      setFormData(data)
      generateGifts(data)
    } else {
      router.push('/questionnaire')
    }
  }, [router])

  // Generate gift ideas
  const generateGifts = async (data: FormData) => {
    setGenerating(true)
    setError(null)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error('Failed to generate ideas')

      const { ideas: newIdeas } = await response.json()
      setIdeas(newIdeas)

      // Search for products for the first idea
      if (newIdeas.length > 0) {
        await searchProducts(newIdeas[0].search_query, 0)
      }
    } catch (err) {
      setError('Failed to generate gift ideas. Please try again.')
      console.error(err)
    } finally {
      setGenerating(false)
      setLoading(false)
    }
  }

  // Search for products
  const searchProducts = async (query: string, ideaIndex: number) => {
    if (products[query]) return // Already searched

    setSearchingFor(query)

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, maxResults: 4 }),
      })

      if (!response.ok) throw new Error('Search failed')

      const { products: newProducts } = await response.json()
      setProducts((prev) => ({ ...prev, [query]: newProducts }))
    } catch (err) {
      console.error('Search error:', err)
    } finally {
      setSearchingFor(null)
    }
  }

  // Toggle product selection
  const toggleProduct = (product: Product) => {
    setSelectedProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id)
      if (exists) {
        return prev.filter((p) => p.id !== product.id)
      }
      return [...prev, product]
    })
  }

  // Save bag to Supabase
  const saveBag = async () => {
    if (!user) {
      // Redirect to login with return URL
      sessionStorage.setItem('returnTo', '/bag/new')
      router.push('/login')
      return
    }

    setSaving(true)

    try {
      const { data, error } = await supabase
        .from('gift_bags')
        .insert({
          user_id: user.id,
          status: 'complete',
          recipient_name: formData?.recipientName || null,
          relationship: formData?.relationship || null,
          interests: formData?.interests || [],
          budget: formData?.budget || null,
          wrap_type: formData?.wrapType || 'bag',
          items: selectedProducts,
          title: formData?.recipientName
            ? `Gift for ${formData.recipientName}`
            : `Gift for ${formData?.relationship}`,
        })
        .select()
        .single()

      if (error) throw error

      router.push(`/bag/${data.id}`)
    } catch (err) {
      console.error('Save error:', err)
      setError('Failed to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Handle idea tab change
  const handleIdeaChange = (index: number) => {
    setActiveIdea(index)
    const idea = ideas[index]
    if (idea && !products[idea.search_query]) {
      searchProducts(idea.search_query, index)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[var(--cream)] flex items-center justify-center">
        <div className="text-center">
          <Loader2
            className="w-12 h-12 animate-spin mx-auto mb-4"
            style={{ color: 'var(--sage)' }}
          />
          <p style={{ color: 'var(--charcoal-light)' }}>
            {generating ? 'Finding perfect gifts...' : 'Loading...'}
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[var(--cream)] paper-texture">
      {/* Header */}
      <header className="relative z-10 px-6 py-6 border-b" style={{ borderColor: 'var(--cream-dark)' }}>
        <nav className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/questionnaire"
              className="p-2 rounded-lg hover:bg-[var(--cream-dark)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" style={{ color: 'var(--charcoal-light)' }} />
            </Link>
            <div className="flex items-center gap-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--sage)' }}
              >
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div>
                <span
                  className="text-lg font-semibold block"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--charcoal)' }}
                >
                  {formData?.recipientName
                    ? `Gifts for ${formData.recipientName}`
                    : `Gifts for ${formData?.relationship}`}
                </span>
                <span className="text-sm" style={{ color: 'var(--charcoal-light)' }}>
                  Budget: ${formData?.budget}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => formData && generateGifts(formData)}
              disabled={generating}
            >
              <RefreshCw className={`w-4 h-4 ${generating ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button onClick={saveBag} disabled={saving || selectedProducts.length === 0}>
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {user ? 'Save Bag' : 'Sign in to Save'}
            </Button>
          </div>
        </nav>
      </header>

      {/* Error message */}
      {error && (
        <div className="max-w-6xl mx-auto px-6 mt-4">
          <div
            className="p-4 rounded-xl"
            style={{ background: '#FEE2E2', color: '#DC2626' }}
          >
            {error}
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Gift bag visualization */}
          <div className="lg:col-span-1">
            <div
              className="bg-white rounded-2xl p-8 shadow-[var(--shadow-md)] sticky top-8"
              style={{ borderRadius: 'var(--radius-xl)' }}
            >
              <div className="flex justify-center mb-6">
                <GiftBagSVG
                  itemCount={selectedProducts.length}
                  wrapType={formData?.wrapType || 'bag'}
                />
              </div>

              <h3
                className="text-lg font-semibold text-center mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Your Gift Bag
              </h3>
              <p
                className="text-center text-sm mb-4"
                style={{ color: 'var(--charcoal-light)' }}
              >
                {selectedProducts.length === 0
                  ? 'Add items to fill your bag'
                  : `${selectedProducts.length} item${selectedProducts.length > 1 ? 's' : ''} selected`}
              </p>

              {/* Selected items list */}
              {selectedProducts.length > 0 && (
                <div className="space-y-2 mt-4 pt-4 border-t" style={{ borderColor: 'var(--cream-dark)' }}>
                  {selectedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-2 rounded-lg"
                      style={{ background: 'var(--cream)' }}
                    >
                      <span className="text-sm truncate flex-1">{product.name}</span>
                      {product.price && (
                        <span
                          className="text-sm font-medium ml-2"
                          style={{ color: 'var(--sage)' }}
                        >
                          ${product.price}
                        </span>
                      )}
                    </div>
                  ))}
                  <div
                    className="flex justify-between pt-2 border-t font-medium"
                    style={{ borderColor: 'var(--cream-dark)' }}
                  >
                    <span>Total:</span>
                    <span style={{ color: 'var(--sage)' }}>
                      $
                      {selectedProducts
                        .reduce((sum, p) => sum + (p.price || 0), 0)
                        .toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Gift ideas and products */}
          <div className="lg:col-span-2">
            {/* Idea tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {ideas.map((idea, index) => (
                <button
                  key={index}
                  onClick={() => handleIdeaChange(index)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    activeIdea === index
                      ? 'bg-[var(--sage)] text-white'
                      : 'bg-white hover:bg-[var(--cream-dark)]'
                  }`}
                >
                  {idea.name}
                </button>
              ))}
            </div>

            {/* Active idea details */}
            {ideas[activeIdea] && (
              <motion.div
                key={activeIdea}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 mb-6 shadow-[var(--shadow-sm)]"
                style={{ borderRadius: 'var(--radius-lg)' }}
              >
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 mt-1" style={{ color: 'var(--sage)' }} />
                  <div>
                    <h3
                      className="font-semibold text-lg mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {ideas[activeIdea].name}
                    </h3>
                    <p className="text-sm mb-2" style={{ color: 'var(--charcoal-light)' }}>
                      {ideas[activeIdea].description}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--sage)' }}>
                      {ideas[activeIdea].why_it_fits}
                    </p>
                    <p
                      className="text-xs mt-2"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      Estimated: {ideas[activeIdea].estimated_price_range}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Products grid */}
            {searchingFor === ideas[activeIdea]?.search_query ? (
              <div className="flex items-center justify-center py-12">
                <Loader2
                  className="w-8 h-8 animate-spin"
                  style={{ color: 'var(--sage)' }}
                />
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                <AnimatePresence mode="popLayout">
                  {(products[ideas[activeIdea]?.search_query] || []).map(
                    (product, index) => (
                      <GiftItemCard
                        key={product.id}
                        product={product}
                        isSelected={selectedProducts.some((p) => p.id === product.id)}
                        onSelect={() => toggleProduct(product)}
                        index={index}
                      />
                    )
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Empty state */}
            {!searchingFor &&
              ideas[activeIdea] &&
              !products[ideas[activeIdea].search_query]?.length && (
                <div className="text-center py-12">
                  <p style={{ color: 'var(--charcoal-light)' }}>
                    No products found. Try another gift idea.
                  </p>
                </div>
              )}
          </div>
        </div>
      </div>
    </main>
  )
}

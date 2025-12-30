'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/components/auth/AuthProvider'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { GiftBagSVG } from '@/components/gift-bag/GiftBagSVG'
import { GiftBag, GiftItem } from '@/lib/supabase/types'
import {
  Gift,
  ArrowLeft,
  Share2,
  ExternalLink,
  Loader2,
  Copy,
  Check,
} from 'lucide-react'

export default function BagViewPage() {
  const [bag, setBag] = useState<GiftBag | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const supabase = createClient()

  const bagId = params.id as string

  // Fetch bag
  useEffect(() => {
    const fetchBag = async () => {
      const { data, error } = await supabase
        .from('gift_bags')
        .select('*')
        .eq('id', bagId)
        .single()

      if (error || !data) {
        console.error('Error fetching bag:', error)
        router.push('/dashboard')
        return
      }

      // Check authorization
      if (data.user_id !== user?.id && !data.share_id) {
        router.push('/dashboard')
        return
      }

      setBag(data)
      setLoading(false)
    }

    fetchBag()
  }, [bagId, user, supabase, router])

  // Generate share link
  const generateShareLink = async () => {
    if (!bag) return

    const shareId = crypto.randomUUID().slice(0, 8)

    const { error } = await supabase
      .from('gift_bags')
      .update({ share_id: shareId })
      .eq('id', bag.id)

    if (!error) {
      setBag({ ...bag, share_id: shareId })
    }
  }

  // Copy share link
  const copyShareLink = async () => {
    if (!bag?.share_id) return

    const url = `${window.location.origin}/shared/${bag.share_id}`
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[var(--cream)] flex items-center justify-center">
        <Loader2
          className="w-12 h-12 animate-spin"
          style={{ color: 'var(--sage)' }}
        />
      </main>
    )
  }

  if (!bag) return null

  const items = (bag.items || []) as GiftItem[]
  const total = items.reduce((sum, item) => sum + (item.price || 0), 0)

  return (
    <main className="min-h-screen bg-[var(--cream)] paper-texture">
      {/* Header */}
      <header
        className="relative z-10 px-6 py-6 border-b bg-white"
        style={{ borderColor: 'var(--cream-dark)' }}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="p-2 rounded-lg hover:bg-[var(--cream)] transition-colors"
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
              <span
                className="text-lg font-semibold"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--charcoal)' }}
              >
                {bag.title || `Gift for ${bag.relationship}`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {bag.share_id ? (
              <Button variant="ghost" onClick={copyShareLink}>
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Link
                  </>
                )}
              </Button>
            ) : (
              <Button variant="ghost" onClick={generateShareLink}>
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            )}
          </div>
        </nav>
      </header>

      {/* Content */}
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
                  itemCount={items.length}
                  wrapType={bag.wrap_type || 'bag'}
                />
              </div>

              <h3
                className="text-lg font-semibold text-center mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {bag.title || `Gift for ${bag.relationship}`}
              </h3>

              {/* Details */}
              <div
                className="space-y-2 pt-4 border-t"
                style={{ borderColor: 'var(--cream-dark)' }}
              >
                {bag.recipient_name && (
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'var(--charcoal-light)' }}>For:</span>
                    <span>{bag.recipient_name}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--charcoal-light)' }}>Relationship:</span>
                  <span className="capitalize">{bag.relationship}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--charcoal-light)' }}>Budget:</span>
                  <span>${bag.budget}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--charcoal-light)' }}>Items:</span>
                  <span>{items.length}</span>
                </div>
                <div className="flex justify-between text-sm font-medium pt-2 border-t" style={{ borderColor: 'var(--cream-dark)' }}>
                  <span>Total:</span>
                  <span style={{ color: 'var(--sage)' }}>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Interests */}
              {bag.interests && bag.interests.length > 0 && (
                <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--cream-dark)' }}>
                  <p className="text-sm mb-2" style={{ color: 'var(--charcoal-light)' }}>
                    Interests:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {bag.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-2 py-1 rounded-full text-xs"
                        style={{
                          background: 'var(--sage-light)',
                          color: 'var(--sage-dark)',
                        }}
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Items list */}
          <div className="lg:col-span-2">
            <h2
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Selected Gifts
            </h2>

            {items.length === 0 ? (
              <div
                className="bg-white rounded-2xl p-8 text-center"
                style={{ borderRadius: 'var(--radius-lg)' }}
              >
                <p style={{ color: 'var(--charcoal-light)' }}>No items in this bag yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl p-4 shadow-[var(--shadow-sm)] flex gap-4"
                    style={{ borderRadius: 'var(--radius-md)' }}
                  >
                    {/* Image */}
                    <div
                      className="w-24 h-24 rounded-lg bg-cover bg-center flex-shrink-0"
                      style={{
                        backgroundImage: item.image_url
                          ? `url(${item.image_url})`
                          : 'none',
                        backgroundColor: 'var(--cream-dark)',
                      }}
                    />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <span
                        className="inline-block px-2 py-0.5 rounded text-xs font-medium mb-1"
                        style={{
                          background: 'var(--cream-dark)',
                          color: 'var(--charcoal-light)',
                        }}
                      >
                        {item.retailer}
                      </span>
                      <h3
                        className="font-semibold mb-1 truncate"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.name}
                      </h3>
                      <p
                        className="text-sm line-clamp-2 mb-2"
                        style={{ color: 'var(--charcoal-light)' }}
                      >
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        {item.price && (
                          <span
                            className="font-bold"
                            style={{ color: 'var(--sage)', fontFamily: 'var(--font-display)' }}
                          >
                            ${item.price.toFixed(2)}
                          </span>
                        )}
                        <a
                          href={item.buy_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                          style={{ color: 'var(--sage)' }}
                        >
                          Buy Now
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

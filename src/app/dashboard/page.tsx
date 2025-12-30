'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/auth/AuthProvider'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { GiftBag } from '@/lib/supabase/types'
import {
  Gift,
  Plus,
  ShoppingBag,
  Package,
  Calendar,
  Loader2,
  LogOut,
  Trash2,
} from 'lucide-react'

export default function DashboardPage() {
  const [bags, setBags] = useState<GiftBag[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'draft' | 'complete'>('all')

  const { user, loading: authLoading, signOut } = useAuth()
  const router = useRouter()
  const supabase = createClient()

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  // Fetch bags
  useEffect(() => {
    const fetchBags = async () => {
      if (!user) return

      const { data, error } = await supabase
        .from('gift_bags')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })

      if (error) {
        console.error('Error fetching bags:', error)
      } else {
        setBags(data || [])
      }
      setLoading(false)
    }

    if (user) {
      fetchBags()
    }
  }, [user, supabase])

  // Delete bag
  const deleteBag = async (id: string) => {
    if (!confirm('Are you sure you want to delete this gift bag?')) return

    const { error } = await supabase.from('gift_bags').delete().eq('id', id)

    if (!error) {
      setBags((prev) => prev.filter((bag) => bag.id !== id))
    }
  }

  // Filter bags
  const filteredBags = bags.filter((bag) => {
    if (filter === 'all') return true
    return bag.status === filter
  })

  // Handle sign out
  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-[var(--cream)] flex items-center justify-center">
        <Loader2
          className="w-12 h-12 animate-spin"
          style={{ color: 'var(--sage)' }}
        />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[var(--cream)] paper-texture">
      {/* Header */}
      <header
        className="relative z-10 px-6 py-6 border-b bg-white"
        style={{ borderColor: 'var(--cream-dark)' }}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
              style={{ background: 'var(--sage)' }}
            >
              <Gift className="w-5 h-5 text-white" />
            </div>
            <span
              className="text-xl font-semibold"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--charcoal)' }}
            >
              GiftScout
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-sm" style={{ color: 'var(--charcoal-light)' }}>
              {user?.email}
            </span>
            <button
              onClick={handleSignOut}
              className="p-2 rounded-lg hover:bg-[var(--cream)] transition-colors"
            >
              <LogOut className="w-5 h-5" style={{ color: 'var(--charcoal-light)' }} />
            </button>
          </div>
        </nav>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Title and actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1
              className="text-3xl font-bold mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Your Gift Bags
            </h1>
            <p style={{ color: 'var(--charcoal-light)' }}>
              {bags.length} bag{bags.length !== 1 ? 's' : ''} saved
            </p>
          </div>

          <Link href="/questionnaire">
            <Button>
              <Plus className="w-4 h-4" />
              New Gift Bag
            </Button>
          </Link>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {(['all', 'complete', 'draft'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                filter === f
                  ? 'bg-[var(--sage)] text-white'
                  : 'bg-white hover:bg-[var(--cream-dark)]'
              }`}
            >
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>

        {/* Bags grid */}
        {filteredBags.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-12 text-center shadow-[var(--shadow-sm)]"
            style={{ borderRadius: 'var(--radius-xl)' }}
          >
            <ShoppingBag
              className="w-16 h-16 mx-auto mb-4"
              style={{ color: 'var(--cream-dark)' }}
            />
            <h2
              className="text-xl font-semibold mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {filter === 'all'
                ? 'No gift bags yet'
                : `No ${filter} bags`}
            </h2>
            <p className="mb-6" style={{ color: 'var(--charcoal-light)' }}>
              Start scouting for the perfect gifts!
            </p>
            <Link href="/questionnaire">
              <Button>
                <Plus className="w-4 h-4" />
                Create Your First Bag
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBags.map((bag, index) => (
              <motion.div
                key={bag.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow group"
                style={{ borderRadius: 'var(--radius-lg)' }}
              >
                {/* Icon */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background:
                        bag.wrap_type === 'wrap'
                          ? 'var(--coral-light)'
                          : 'var(--sage-light)',
                    }}
                  >
                    {bag.wrap_type === 'wrap' ? (
                      <Package
                        className="w-6 h-6"
                        style={{ color: 'var(--coral)' }}
                      />
                    ) : (
                      <ShoppingBag
                        className="w-6 h-6"
                        style={{ color: 'var(--sage)' }}
                      />
                    )}
                  </div>

                  {/* Status badge */}
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      bag.status === 'complete'
                        ? 'bg-[var(--sage-light)] text-[var(--sage-dark)]'
                        : 'bg-[var(--terracotta-light)] text-[var(--terracotta-dark)]'
                    }`}
                  >
                    {bag.status}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-semibold text-lg mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {bag.title || `Gift for ${bag.relationship}`}
                </h3>

                {/* Details */}
                <div className="space-y-1 mb-4">
                  {bag.budget && (
                    <p className="text-sm" style={{ color: 'var(--charcoal-light)' }}>
                      Budget: ${bag.budget}
                    </p>
                  )}
                  <p className="text-sm" style={{ color: 'var(--charcoal-light)' }}>
                    {(bag.items as unknown[])?.length || 0} items
                  </p>
                </div>

                {/* Date */}
                <div
                  className="flex items-center gap-1 text-xs mb-4"
                  style={{ color: 'var(--charcoal-light)' }}
                >
                  <Calendar className="w-3 h-3" />
                  {new Date(bag.updated_at).toLocaleDateString()}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Link href={`/bag/${bag.id}`} className="flex-1">
                    <Button variant="ghost" className="w-full">
                      View
                    </Button>
                  </Link>
                  <button
                    onClick={() => deleteBag(bag.id)}
                    className="p-2 rounded-lg border-2 hover:bg-red-50 hover:border-red-200 transition-colors opacity-0 group-hover:opacity-100"
                    style={{ borderColor: 'var(--cream-dark)' }}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

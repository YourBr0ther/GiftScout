'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Gift, Mail, Lock, ArrowLeft, Loader2 } from 'lucide-react'

type AuthMode = 'login' | 'signup'

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        })
        if (error) throw error
        setMessage('Check your email for the confirmation link!')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
        router.push('/dashboard')
        router.refresh()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) throw error
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[var(--cream)] paper-texture flex items-center justify-center p-6">
      {/* Decorative blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-96 h-96 blob opacity-15"
          style={{ background: 'var(--sage-light)' }}
        />
        <div
          className="absolute bottom-0 right-0 w-80 h-80 blob-alt opacity-15"
          style={{ background: 'var(--coral-light)' }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative"
      >
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-8 text-sm font-medium transition-colors hover:text-[var(--sage)]"
          style={{ color: 'var(--charcoal-light)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        {/* Card */}
        <div
          className="bg-white rounded-2xl p-8 shadow-[var(--shadow-lg)]"
          style={{ borderRadius: 'var(--radius-xl)' }}
        >
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--sage)' }}
            >
              <Gift className="w-6 h-6 text-white" />
            </div>
            <span
              className="text-2xl font-bold"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--charcoal)' }}
            >
              GiftScout
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-2xl font-bold text-center mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {mode === 'login' ? 'Welcome back!' : 'Create an account'}
          </h1>
          <p
            className="text-center mb-8"
            style={{ color: 'var(--charcoal-light)' }}
          >
            {mode === 'login'
              ? 'Sign in to access your saved gift bags'
              : 'Start saving and sharing your gift discoveries'}
          </p>

          {/* Google Sign In */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border-2 rounded-xl font-medium transition-all hover:bg-[var(--cream)] disabled:opacity-50"
            style={{
              borderColor: 'var(--cream-dark)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px" style={{ background: 'var(--cream-dark)' }} />
            <span className="text-sm" style={{ color: 'var(--charcoal-light)' }}>
              or
            </span>
            <div className="flex-1 h-px" style={{ background: 'var(--cream-dark)' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
                style={{ color: 'var(--charcoal)' }}
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
                  style={{ color: 'var(--charcoal-light)' }}
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full pl-12 pr-4 py-3 border-2 rounded-xl transition-colors focus:outline-none focus:border-[var(--sage)]"
                  style={{
                    borderColor: 'var(--cream-dark)',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--cream)',
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
                style={{ color: 'var(--charcoal)' }}
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
                  style={{ color: 'var(--charcoal-light)' }}
                />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full pl-12 pr-4 py-3 border-2 rounded-xl transition-colors focus:outline-none focus:border-[var(--sage)]"
                  style={{
                    borderColor: 'var(--cream-dark)',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--cream)',
                  }}
                />
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div
                className="p-3 rounded-lg text-sm"
                style={{ background: '#FEE2E2', color: '#DC2626' }}
              >
                {error}
              </div>
            )}

            {/* Success message */}
            {message && (
              <div
                className="p-3 rounded-lg text-sm"
                style={{ background: 'var(--sage-light)', color: 'var(--sage-dark)' }}
              >
                {message}
              </div>
            )}

            {/* Submit */}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : mode === 'login' ? (
                'Sign in'
              ) : (
                'Create account'
              )}
            </Button>
          </form>

          {/* Toggle mode */}
          <p
            className="text-center mt-6 text-sm"
            style={{ color: 'var(--charcoal-light)' }}
          >
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login')
                setError(null)
                setMessage(null)
              }}
              className="font-medium transition-colors hover:underline"
              style={{ color: 'var(--sage)' }}
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>

        {/* Skip for now */}
        <p
          className="text-center mt-6 text-sm"
          style={{ color: 'var(--charcoal-light)' }}
        >
          Just browsing?{' '}
          <Link
            href="/questionnaire"
            className="font-medium transition-colors hover:underline"
            style={{ color: 'var(--sage)' }}
          >
            Start without an account
          </Link>
        </p>
      </motion.div>
    </main>
  )
}

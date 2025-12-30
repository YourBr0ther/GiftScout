'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Gift, Sparkles, Search, ShoppingBag, Heart, Coffee, BookOpen, Dumbbell } from 'lucide-react'

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
}

// Example gift bags data
const exampleBags = [
  {
    title: 'Coffee Lover Dad',
    budget: 75,
    items: ['Artisan coffee beans', 'Ceramic pour-over', 'Hand grinder'],
    icon: Coffee,
    color: 'var(--terracotta)',
    bgColor: 'var(--terracotta-light)',
  },
  {
    title: 'Bookworm Best Friend',
    budget: 50,
    items: ['Bestselling novel', 'Leather bookmark', 'Reading light'],
    icon: BookOpen,
    color: 'var(--sage)',
    bgColor: 'var(--sage-light)',
  },
  {
    title: 'Fitness Enthusiast',
    budget: 100,
    items: ['Resistance bands', 'Water bottle', 'Workout towel'],
    icon: Dumbbell,
    color: 'var(--coral)',
    bgColor: 'var(--coral-light)',
  },
]

// How it works steps
const steps = [
  {
    icon: Heart,
    title: 'Tell us about them',
    description: 'Share who you\'re shopping for and their interests',
  },
  {
    icon: Sparkles,
    title: 'Set your budget',
    description: 'Pick a comfortable spending range',
  },
  {
    icon: Search,
    title: 'AI finds gifts',
    description: 'Our scout searches for perfect matches',
  },
  {
    icon: ShoppingBag,
    title: 'Fill your bag',
    description: 'Pick favorites and start shopping',
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--cream)] paper-texture overflow-hidden">
      {/* Decorative background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 blob opacity-20"
          style={{ background: 'var(--sage-light)' }}
        />
        <div
          className="absolute top-1/3 -left-24 w-64 h-64 blob-alt opacity-15"
          style={{ background: 'var(--coral-light)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 blob opacity-10"
          style={{ background: 'var(--terracotta-light)' }}
        />
      </div>

      {/* Header */}
      <motion.header
        className="relative z-10 px-6 py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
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
            <Link
              href="/login"
              className="text-sm font-medium transition-colors hover:text-[var(--sage)]"
              style={{ color: 'var(--charcoal-light)' }}
            >
              Sign in
            </Link>
            <Button size="sm">
              Get Started
            </Button>
          </div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-16 pb-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: 'var(--cream-dark)' }}
            >
              <Sparkles className="w-4 h-4" style={{ color: 'var(--sage)' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--charcoal-light)' }}>
                AI-Powered Gift Discovery
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--charcoal)' }}
            >
              Scout out the{' '}
              <span
                className="relative inline-block"
                style={{ color: 'var(--sage)' }}
              >
                perfect gift
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="12"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 8C40 4 80 2 100 3C120 4 160 6 198 8"
                    stroke="var(--coral)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl mb-10 max-w-2xl mx-auto"
              style={{ color: 'var(--charcoal-light)' }}
            >
              Stop stressing over what to buy. Tell us about your person,
              and our AI will curate a bag full of thoughtful gift ideas
              they&apos;ll actually love.
            </motion.p>

            {/* CTA */}
            <motion.div variants={fadeInUp}>
              <Link href="/questionnaire">
                <Button size="lg" className="text-lg">
                  <Search className="w-5 h-5" />
                  Start Scouting
                </Button>
              </Link>
              <p
                className="mt-4 text-sm"
                style={{ color: 'var(--charcoal-light)' }}
              >
                Free to use • No account required
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Example Gift Bags */}
      <section className="relative z-10 px-6 py-20" style={{ background: 'var(--cream-dark)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                See what others are gifting
              </h2>
              <p style={{ color: 'var(--charcoal-light)' }}>
                Get inspired by these example gift bags
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {exampleBags.map((bag) => (
                <motion.div
                  key={bag.title}
                  variants={scaleIn}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="rounded-2xl p-6 bg-white shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-shadow cursor-pointer"
                  style={{ borderRadius: 'var(--radius-lg)' }}
                >
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: bag.bgColor }}
                  >
                    <bag.icon className="w-7 h-7" style={{ color: bag.color }} />
                  </div>

                  {/* Title & Budget */}
                  <h3
                    className="text-xl font-semibold mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {bag.title}
                  </h3>
                  <p
                    className="text-sm font-medium mb-4"
                    style={{ color: bag.color }}
                  >
                    ${bag.budget} budget
                  </p>

                  {/* Items */}
                  <ul className="space-y-2">
                    {bag.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm"
                        style={{ color: 'var(--charcoal-light)' }}
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: bag.color }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Decorative bag illustration */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-center">
                    <svg
                      width="60"
                      height="60"
                      viewBox="0 0 60 60"
                      fill="none"
                      className="opacity-40"
                    >
                      <path
                        d="M15 25C15 23.3431 16.3431 22 18 22H42C43.6569 22 45 23.3431 45 25V48C45 49.6569 43.6569 51 42 51H18C16.3431 51 15 49.6569 15 48V25Z"
                        fill={bag.bgColor}
                      />
                      <path
                        d="M22 22V18C22 14.6863 24.6863 12 28 12H32C35.3137 12 38 14.6863 38 18V22"
                        stroke={bag.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="30" cy="36" r="6" fill={bag.color} opacity="0.5" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                How it works
              </h2>
              <p style={{ color: 'var(--charcoal-light)' }}>
                Four simple steps to thoughtful gifting
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  variants={fadeInUp}
                  className="text-center relative"
                >
                  {/* Connector line */}
                  {index < steps.length - 1 && (
                    <div
                      className="hidden md:block absolute top-10 left-1/2 w-full h-0.5"
                      style={{ background: 'var(--cream-dark)' }}
                    />
                  )}

                  {/* Step number & icon */}
                  <div className="relative inline-block mb-4">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center"
                      style={{ background: 'var(--cream-dark)' }}
                    >
                      <step.icon
                        className="w-8 h-8"
                        style={{ color: 'var(--sage)' }}
                      />
                    </div>
                    <div
                      className="absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold"
                      style={{ background: 'var(--terracotta)', fontFamily: 'var(--font-display)' }}
                    >
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{ color: 'var(--charcoal-light)' }}
                  >
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, var(--sage-light) 0%, var(--sage) 100%)',
              borderRadius: 'var(--radius-xl)',
            }}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-6 left-6">
                <Gift className="w-16 h-16 text-white" />
              </div>
              <div className="absolute bottom-6 right-6">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div className="absolute top-1/2 right-12 transform -translate-y-1/2">
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>

            <div className="relative">
              <h2
                className="text-3xl md:text-4xl font-bold mb-4 text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Ready to find the perfect gift?
              </h2>
              <p className="text-lg mb-8 text-white/90 max-w-xl mx-auto">
                It only takes a minute to discover gifts they&apos;ll treasure forever.
              </p>
              <Link href="/questionnaire">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-[var(--sage-dark)] hover:bg-[var(--cream)]"
                >
                  <Search className="w-5 h-5" />
                  Start Scouting Now
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="relative z-10 px-6 py-10 border-t"
        style={{ borderColor: 'var(--cream-dark)' }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--sage)' }}
            >
              <Gift className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-semibold"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--charcoal)' }}
            >
              GiftScout
            </span>
          </div>
          <p
            className="text-sm"
            style={{ color: 'var(--charcoal-light)' }}
          >
            Made with <Heart className="w-3 h-3 inline" style={{ color: 'var(--coral)' }} /> for thoughtful gifters everywhere
          </p>
        </div>
      </footer>
    </main>
  )
}

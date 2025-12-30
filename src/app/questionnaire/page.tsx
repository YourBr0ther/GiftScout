'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { TagInput } from '@/components/ui/TagInput'
import {
  Gift,
  ArrowLeft,
  ArrowRight,
  Heart,
  User,
  Users,
  Briefcase,
  Baby,
  Sparkles,
  ShoppingBag,
  Package,
  Loader2,
} from 'lucide-react'

// Form state type
interface FormData {
  relationship: string
  recipientName: string
  interests: string[]
  budget: number
  wrapType: 'bag' | 'wrap'
}

// Relationship options
const relationships = [
  { id: 'partner', label: 'Partner', icon: Heart },
  { id: 'parent', label: 'Parent', icon: User },
  { id: 'friend', label: 'Friend', icon: Users },
  { id: 'colleague', label: 'Colleague', icon: Briefcase },
  { id: 'child', label: 'Child', icon: Baby },
  { id: 'other', label: 'Other', icon: Sparkles },
]

// Interest suggestions
const interestSuggestions = [
  'cooking', 'reading', 'gaming', 'fitness', 'music', 'art',
  'travel', 'photography', 'gardening', 'tech', 'fashion',
  'movies', 'sports', 'coffee', 'wine', 'hiking', 'yoga',
  'crafts', 'home decor', 'pets',
]

// Step configuration
const steps = [
  { id: 1, title: 'Who is this for?', subtitle: 'Tell us about the lucky recipient' },
  { id: 2, title: 'What are they into?', subtitle: 'Add their interests and hobbies' },
  { id: 3, title: 'Set your budget', subtitle: 'How much do you want to spend?' },
  { id: 4, title: 'Gift bag or wrap?', subtitle: 'How should we present your gifts?' },
]

export default function QuestionnairePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    relationship: '',
    recipientName: '',
    interests: [],
    budget: 75,
    wrapType: 'bag',
  })
  const router = useRouter()

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.relationship !== ''
      case 2:
        return formData.interests.length > 0
      case 3:
        return formData.budget >= 25
      case 4:
        return true
      default:
        return false
    }
  }

  const handleNext = async () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    } else {
      // Submit and redirect to results
      setLoading(true)
      try {
        // Store form data in session storage for the bag page
        sessionStorage.setItem('giftScoutForm', JSON.stringify(formData))
        router.push('/bag/new')
      } catch (error) {
        console.error('Error:', error)
        setLoading(false)
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <main className="min-h-screen bg-[var(--cream)] paper-texture">
      {/* Decorative blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 blob opacity-15"
          style={{ background: 'var(--sage-light)' }}
        />
        <div
          className="absolute bottom-1/4 -left-16 w-64 h-64 blob-alt opacity-15"
          style={{ background: 'var(--coral-light)' }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <nav className="max-w-2xl mx-auto flex items-center justify-between">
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
        </nav>
      </header>

      {/* Progress bar */}
      <div className="relative z-10 px-6 mb-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex-1 flex items-center">
                <div
                  className="h-2 flex-1 rounded-full transition-all duration-300"
                  style={{
                    background:
                      currentStep >= step.id
                        ? 'var(--sage)'
                        : 'var(--cream-dark)',
                  }}
                />
                {index < steps.length - 1 && <div className="w-2" />}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span
              className="text-sm font-medium"
              style={{ color: 'var(--charcoal-light)' }}
            >
              Step {currentStep} of 4
            </span>
            <span
              className="text-sm"
              style={{ color: 'var(--charcoal-light)' }}
            >
              {steps[currentStep - 1].title}
            </span>
          </div>
        </div>
      </div>

      {/* Form content */}
      <div className="relative z-10 px-6 pb-32">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-[var(--shadow-lg)]"
              style={{ borderRadius: 'var(--radius-xl)' }}
            >
              <h2
                className="text-2xl font-bold mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {steps[currentStep - 1].title}
              </h2>
              <p
                className="mb-8"
                style={{ color: 'var(--charcoal-light)' }}
              >
                {steps[currentStep - 1].subtitle}
              </p>

              {/* Step 1: Relationship */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {relationships.map((rel) => (
                      <button
                        key={rel.id}
                        onClick={() =>
                          setFormData({ ...formData, relationship: rel.id })
                        }
                        className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                          formData.relationship === rel.id
                            ? 'border-[var(--sage)] bg-[var(--sage-light)]'
                            : 'border-[var(--cream-dark)] hover:border-[var(--sage-light)]'
                        }`}
                      >
                        <rel.icon
                          className="w-6 h-6"
                          style={{
                            color:
                              formData.relationship === rel.id
                                ? 'var(--sage-dark)'
                                : 'var(--charcoal-light)',
                          }}
                        />
                        <span
                          className="text-sm font-medium"
                          style={{
                            color:
                              formData.relationship === rel.id
                                ? 'var(--sage-dark)'
                                : 'var(--charcoal)',
                          }}
                        >
                          {rel.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Optional name */}
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: 'var(--charcoal)' }}
                    >
                      Their name (optional)
                    </label>
                    <input
                      type="text"
                      value={formData.recipientName}
                      onChange={(e) =>
                        setFormData({ ...formData, recipientName: e.target.value })
                      }
                      placeholder="e.g., Sarah"
                      className="w-full px-4 py-3 border-2 rounded-xl transition-colors focus:outline-none focus:border-[var(--sage)]"
                      style={{
                        borderColor: 'var(--cream-dark)',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--cream)',
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Interests */}
              {currentStep === 2 && (
                <TagInput
                  tags={formData.interests}
                  onChange={(interests) =>
                    setFormData({ ...formData, interests })
                  }
                  placeholder="Type an interest and press Enter..."
                  suggestions={interestSuggestions}
                />
              )}

              {/* Step 3: Budget */}
              {currentStep === 3 && (
                <Slider
                  min={25}
                  max={500}
                  value={formData.budget}
                  onChange={(budget) => setFormData({ ...formData, budget })}
                  step={5}
                  formatValue={(v) => `$${v}`}
                />
              )}

              {/* Step 4: Wrap type */}
              {currentStep === 4 && (
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    onClick={() =>
                      setFormData({ ...formData, wrapType: 'bag' })
                    }
                    className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-4 ${
                      formData.wrapType === 'bag'
                        ? 'border-[var(--sage)] bg-[var(--sage-light)]'
                        : 'border-[var(--cream-dark)] hover:border-[var(--sage-light)]'
                    }`}
                  >
                    <ShoppingBag
                      className="w-12 h-12"
                      style={{
                        color:
                          formData.wrapType === 'bag'
                            ? 'var(--sage-dark)'
                            : 'var(--charcoal-light)',
                      }}
                    />
                    <div className="text-center">
                      <p
                        className="font-semibold"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color:
                            formData.wrapType === 'bag'
                              ? 'var(--sage-dark)'
                              : 'var(--charcoal)',
                        }}
                      >
                        Gift Bag
                      </p>
                      <p
                        className="text-sm mt-1"
                        style={{ color: 'var(--charcoal-light)' }}
                      >
                        With tissue paper
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() =>
                      setFormData({ ...formData, wrapType: 'wrap' })
                    }
                    className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-4 ${
                      formData.wrapType === 'wrap'
                        ? 'border-[var(--sage)] bg-[var(--sage-light)]'
                        : 'border-[var(--cream-dark)] hover:border-[var(--sage-light)]'
                    }`}
                  >
                    <Package
                      className="w-12 h-12"
                      style={{
                        color:
                          formData.wrapType === 'wrap'
                            ? 'var(--sage-dark)'
                            : 'var(--charcoal-light)',
                      }}
                    />
                    <div className="text-center">
                      <p
                        className="font-semibold"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color:
                            formData.wrapType === 'wrap'
                              ? 'var(--sage-dark)'
                              : 'var(--charcoal)',
                        }}
                      >
                        Gift Wrap
                      </p>
                      <p
                        className="text-sm mt-1"
                        style={{ color: 'var(--charcoal-light)' }}
                      >
                        With ribbon bow
                      </p>
                    </div>
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Fixed bottom navigation */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white border-t py-4 px-6"
        style={{ borderColor: 'var(--cream-dark)' }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 1}
            className={currentStep === 1 ? 'opacity-0' : ''}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed() || loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Finding gifts...
              </>
            ) : currentStep === 4 ? (
              <>
                <Sparkles className="w-4 h-4" />
                Find Gifts
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </main>
  )
}

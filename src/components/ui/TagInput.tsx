'use client'

import { useState, KeyboardEvent } from 'react'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface TagInputProps {
  tags: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
  suggestions?: string[]
}

export function TagInput({
  tags,
  onChange,
  placeholder = 'Type and press Enter...',
  suggestions = [],
}: TagInputProps) {
  const [input, setInput] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const filteredSuggestions = suggestions.filter(
    (s) =>
      s.toLowerCase().includes(input.toLowerCase()) &&
      !tags.includes(s)
  )

  const addTag = (tag: string) => {
    const trimmed = tag.trim().toLowerCase()
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed])
    }
    setInput('')
    setShowSuggestions(false)
  }

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault()
      addTag(input)
    } else if (e.key === 'Backspace' && !input && tags.length > 0) {
      removeTag(tags[tags.length - 1])
    }
  }

  return (
    <div className="w-full">
      {/* Tags display */}
      <div className="flex flex-wrap gap-2 mb-3">
        <AnimatePresence mode="popLayout">
          {tags.map((tag) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium"
              style={{
                background: 'var(--sage-light)',
                color: 'var(--sage-dark)',
              }}
            >
              {tag}
              <button
                onClick={() => removeTag(tag)}
                className="ml-1 hover:opacity-70 transition-opacity"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setShowSuggestions(true)
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder={placeholder}
          className="w-full px-4 py-3 border-2 rounded-xl transition-colors focus:outline-none focus:border-[var(--sage)]"
          style={{
            borderColor: 'var(--cream-dark)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--cream)',
          }}
        />

        {/* Suggestions dropdown */}
        <AnimatePresence>
          {showSuggestions && filteredSuggestions.length > 0 && input && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border overflow-hidden z-10"
              style={{ borderColor: 'var(--cream-dark)' }}
            >
              {filteredSuggestions.slice(0, 5).map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => addTag(suggestion)}
                  className="w-full px-4 py-2 text-left hover:bg-[var(--cream)] transition-colors text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Popular suggestions */}
      {suggestions.length > 0 && tags.length < 3 && (
        <div className="mt-3">
          <p
            className="text-xs mb-2"
            style={{ color: 'var(--charcoal-light)' }}
          >
            Popular interests:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestions
              .filter((s) => !tags.includes(s))
              .slice(0, 8)
              .map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => addTag(suggestion)}
                  className="px-3 py-1 rounded-full text-xs font-medium border transition-colors hover:bg-[var(--cream-dark)]"
                  style={{
                    borderColor: 'var(--cream-dark)',
                    color: 'var(--charcoal-light)',
                  }}
                >
                  + {suggestion}
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

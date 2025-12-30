'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Plus, Check, Loader2 } from 'lucide-react'

interface Product {
  id: string
  name: string
  description: string
  price: number | null
  image_url: string | null
  buy_url: string
  retailer: string
}

interface GiftItemCardProps {
  product: Product
  isSelected: boolean
  isLoading?: boolean
  onSelect: () => void
  index: number
}

export function GiftItemCard({
  product,
  isSelected,
  isLoading,
  onSelect,
  index,
}: GiftItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`relative bg-white rounded-xl overflow-hidden border-2 transition-all ${
        isSelected
          ? 'border-[var(--sage)] shadow-[var(--shadow-lg)]'
          : 'border-[var(--cream-dark)] hover:border-[var(--sage-light)] shadow-[var(--shadow-sm)]'
      }`}
    >
      {/* Image */}
      <div
        className="h-40 bg-cover bg-center"
        style={{
          backgroundImage: product.image_url
            ? `url(${product.image_url})`
            : 'none',
          backgroundColor: 'var(--cream-dark)',
        }}
      >
        {!product.image_url && (
          <div className="h-full flex items-center justify-center">
            <span style={{ color: 'var(--charcoal-light)' }}>No image</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Retailer badge */}
        <span
          className="inline-block px-2 py-0.5 rounded text-xs font-medium mb-2"
          style={{
            background: 'var(--cream-dark)',
            color: 'var(--charcoal-light)',
          }}
        >
          {product.retailer}
        </span>

        {/* Title */}
        <h3
          className="font-semibold text-sm mb-1 line-clamp-2"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {product.name}
        </h3>

        {/* Price */}
        {product.price && (
          <p
            className="text-lg font-bold mb-3"
            style={{ color: 'var(--sage)', fontFamily: 'var(--font-display)' }}
          >
            ${product.price.toFixed(2)}
          </p>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onSelect}
            disabled={isLoading}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
              isSelected
                ? 'bg-[var(--sage)] text-white'
                : 'bg-[var(--cream)] hover:bg-[var(--sage-light)] text-[var(--charcoal)]'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isSelected ? (
              <>
                <Check className="w-4 h-4" />
                In Bag
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add
              </>
            )}
          </button>

          <a
            href={product.buy_url}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-3 rounded-lg border-2 transition-colors hover:bg-[var(--cream)]"
            style={{ borderColor: 'var(--cream-dark)' }}
          >
            <ExternalLink className="w-4 h-4" style={{ color: 'var(--charcoal-light)' }} />
          </a>
        </div>
      </div>

      {/* Selected indicator */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: 'var(--sage)' }}
        >
          <Check className="w-4 h-4 text-white" />
        </motion.div>
      )}
    </motion.div>
  )
}

'use client'

import { motion } from 'framer-motion'

interface GiftBagSVGProps {
  itemCount: number
  wrapType: 'bag' | 'wrap'
  color?: string
}

export function GiftBagSVG({ itemCount, wrapType, color = 'var(--sage)' }: GiftBagSVGProps) {
  const fillLevel = Math.min(itemCount / 5, 1) // Max 5 items = full

  if (wrapType === 'wrap') {
    return (
      <motion.svg
        width="200"
        height="220"
        viewBox="0 0 200 220"
        fill="none"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Gift box */}
        <motion.rect
          x="30"
          y="60"
          width="140"
          height="120"
          rx="8"
          fill={color}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ transformOrigin: 'bottom' }}
        />

        {/* Box lid */}
        <motion.rect
          x="20"
          y="45"
          width="160"
          height="25"
          rx="6"
          fill={color}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        />

        {/* Vertical ribbon */}
        <motion.rect
          x="90"
          y="45"
          width="20"
          height="135"
          fill="var(--coral)"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          style={{ transformOrigin: 'top' }}
        />

        {/* Horizontal ribbon */}
        <motion.rect
          x="30"
          y="110"
          width="140"
          height="20"
          fill="var(--coral)"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        />

        {/* Bow - left loop */}
        <motion.ellipse
          cx="75"
          cy="35"
          rx="25"
          ry="20"
          fill="var(--coral)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
        />

        {/* Bow - right loop */}
        <motion.ellipse
          cx="125"
          cy="35"
          rx="25"
          ry="20"
          fill="var(--coral)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: 1.1 }}
        />

        {/* Bow center */}
        <motion.circle
          cx="100"
          cy="40"
          r="12"
          fill="var(--coral-light)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2, delay: 1.2 }}
        />

        {/* Item indicators */}
        {Array.from({ length: Math.min(itemCount, 5) }).map((_, i) => (
          <motion.circle
            key={i}
            cx={60 + i * 25}
            cy="200"
            r="6"
            fill="var(--terracotta)"
            initial={{ scale: 0, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 1.3 + i * 0.1 }}
          />
        ))}
      </motion.svg>
    )
  }

  // Gift bag design
  return (
    <motion.svg
      width="200"
      height="260"
      viewBox="0 0 200 260"
      fill="none"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Bag body */}
      <motion.path
        d="M30 80 L30 220 Q30 240 50 240 L150 240 Q170 240 170 220 L170 80 Z"
        fill={color}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ transformOrigin: 'bottom' }}
      />

      {/* Bag top fold */}
      <motion.path
        d="M25 80 L35 60 L165 60 L175 80 L170 80 L30 80 Z"
        fill={color}
        opacity={0.8}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 0.5 }}
      />

      {/* Left handle */}
      <motion.path
        d="M55 60 Q55 30 75 30 Q95 30 95 45"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      />

      {/* Right handle */}
      <motion.path
        d="M145 60 Q145 30 125 30 Q105 30 105 45"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      />

      {/* Tissue paper pieces */}
      {fillLevel > 0 && (
        <>
          <motion.path
            d="M50 75 Q60 40 80 55 Q90 65 85 80"
            fill="var(--coral-light)"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
          />
          <motion.path
            d="M90 75 Q100 35 120 50 Q135 60 125 80"
            fill="var(--terracotta-light)"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
          />
          <motion.path
            d="M115 75 Q130 45 150 60 Q160 70 155 80"
            fill="var(--sage-light)"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0 }}
          />
        </>
      )}

      {/* Fill level indicator */}
      <motion.rect
        x="40"
        y={220 - fillLevel * 130}
        width="120"
        height={fillLevel * 130}
        fill="white"
        opacity={0.2}
        rx="4"
        initial={{ height: 0 }}
        animate={{ height: fillLevel * 130 }}
        transition={{ duration: 0.5, delay: 1.1 }}
      />

      {/* Item dots */}
      {Array.from({ length: Math.min(itemCount, 5) }).map((_, i) => (
        <motion.circle
          key={i}
          cx={55 + i * 25}
          cy="250"
          r="6"
          fill="var(--terracotta)"
          initial={{ scale: 0, y: 10 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 1.2 + i * 0.1 }}
        />
      ))}
    </motion.svg>
  )
}

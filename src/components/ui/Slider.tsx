'use client'

import { useState, useRef, useCallback } from 'react'

interface SliderProps {
  min: number
  max: number
  value: number
  onChange: (value: number) => void
  step?: number
  formatValue?: (value: number) => string
}

export function Slider({
  min,
  max,
  value,
  onChange,
  step = 5,
  formatValue = (v) => `$${v}`,
}: SliderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  const percentage = ((value - min) / (max - min)) * 100

  const handleMove = useCallback(
    (clientX: number) => {
      if (!trackRef.current) return

      const rect = trackRef.current.getBoundingClientRect()
      const x = clientX - rect.left
      const percent = Math.max(0, Math.min(1, x / rect.width))
      const rawValue = min + percent * (max - min)
      const steppedValue = Math.round(rawValue / step) * step
      const clampedValue = Math.max(min, Math.min(max, steppedValue))
      onChange(clampedValue)
    },
    [min, max, step, onChange]
  )

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    handleMove(e.clientX)

    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX)
    const handleMouseUp = () => {
      setIsDragging(false)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    handleMove(e.touches[0].clientX)

    const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX)
    const handleTouchEnd = () => {
      setIsDragging(false)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }

    document.addEventListener('touchmove', handleTouchMove)
    document.addEventListener('touchend', handleTouchEnd)
  }

  return (
    <div className="w-full">
      {/* Value display */}
      <div className="flex justify-between items-center mb-4">
        <span
          className="text-sm"
          style={{ color: 'var(--charcoal-light)' }}
        >
          {formatValue(min)}
        </span>
        <span
          className="text-2xl font-bold"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--sage)' }}
        >
          {formatValue(value)}
        </span>
        <span
          className="text-sm"
          style={{ color: 'var(--charcoal-light)' }}
        >
          {formatValue(max)}
        </span>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="relative h-3 rounded-full cursor-pointer"
        style={{ background: 'var(--cream-dark)' }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* Filled portion */}
        <div
          className="absolute h-full rounded-full transition-all"
          style={{
            width: `${percentage}%`,
            background: 'linear-gradient(90deg, var(--sage-light), var(--sage))',
          }}
        />

        {/* Thumb */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-transform"
          style={{
            left: `${percentage}%`,
            transform: `translate(-50%, -50%) scale(${isDragging ? 1.2 : 1})`,
          }}
        >
          <div
            className="w-6 h-6 rounded-full border-4 border-white shadow-lg"
            style={{ background: 'var(--sage)' }}
          />
        </div>
      </div>

      {/* Quick select buttons */}
      <div className="flex justify-between mt-4 gap-2">
        {[25, 50, 75, 100, 150, 200].map((preset) => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              value === preset
                ? 'text-white'
                : 'hover:bg-[var(--cream-dark)]'
            }`}
            style={{
              background: value === preset ? 'var(--sage)' : 'transparent',
              color: value === preset ? 'white' : 'var(--charcoal-light)',
            }}
          >
            ${preset}
          </button>
        ))}
      </div>
    </div>
  )
}

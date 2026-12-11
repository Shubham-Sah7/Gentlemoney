"use client"

import * as React from "react"

import { formatInrCompact } from "@/lib/portfolio-data"

interface AnimatedCurrencyProps {
  value: number
  durationMs?: number
  className?: string
}

/**
 * Smoothly interpolates numeric currency changes so trigger price updates
 * feel responsive without abrupt jumps.
 */
export function AnimatedCurrency({
  value,
  durationMs = 220,
  className,
}: AnimatedCurrencyProps) {
  const [displayValue, setDisplayValue] = React.useState(value)
  const previousRef = React.useRef(value)

  React.useEffect(() => {
    const startVal = previousRef.current
    const endVal = value
    if (Math.abs(startVal - endVal) < 0.01) {
      setDisplayValue(endVal)
      previousRef.current = endVal
      return
    }

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / durationMs)
      // Ease-out cubic for fast, settled financial readout
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = startVal + (endVal - startVal) * eased
      setDisplayValue(current)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplayValue(endVal)
        previousRef.current = endVal
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      previousRef.current = endVal
    }
  }, [value, durationMs])

  return <span className={className}>{formatInrCompact(displayValue)}</span>
}

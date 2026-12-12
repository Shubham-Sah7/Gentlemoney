"use client"

import * as React from "react"

import {
  PORTFOLIO_CATEGORIES,
  type PortfolioAssetCategoryId,
} from "@/lib/portfolio-data"
import { playDialTick, primeAudio } from "@/lib/sound-fx"
import { cn } from "@/lib/utils"

const TICKS = 50

/** Splits 50 ticks (2% each) across categories by largest remainder. */
const TICK_OWNERS: PortfolioAssetCategoryId[] = (() => {
  const exact = PORTFOLIO_CATEGORIES.map((c) => (c.sharePct / 100) * TICKS)
  const counts = exact.map(Math.floor)
  const order = exact
    .map((v, i) => ({ i, rest: v - Math.floor(v) }))
    .sort((a, b) => b.rest - a.rest)
  let left = TICKS - counts.reduce((sum, n) => sum + n, 0)
  for (const { i } of order) {
    if (left <= 0) break
    counts[i] += 1
    left -= 1
  }
  return PORTFOLIO_CATEGORIES.flatMap((c, i) =>
    Array.from({ length: counts[i] }, () => c.id)
  )
})()

function middleTick(id: PortfolioAssetCategoryId): number {
  const first = TICK_OWNERS.indexOf(id)
  const last = TICK_OWNERS.lastIndexOf(id)
  return Math.round((first + last) / 2)
}

interface AllocationRulerProps {
  selected: PortfolioAssetCategoryId | null
  onSelect: (id: PortfolioAssetCategoryId | null) => void
}

/**
 * The whole portfolio as a ruler. Dragging moves a marker across it and
 * reports which asset that slice of money belongs to.
 */
export function AllocationRuler({ selected, onSelect }: AllocationRulerProps) {
  const [dragTick, setDragTick] = React.useState<number | null>(null)
  const draggingRef = React.useRef(false)

  // A tile tap moves selection without a drag, so fall back to its middle
  const marker =
    selected === null
      ? null
      : dragTick !== null && TICK_OWNERS[dragTick] === selected
        ? dragTick
        : middleTick(selected)

  const moveTo = (tick: number) => {
    const next = Math.min(TICKS - 1, Math.max(0, tick))
    if (next === marker) return
    const owner = TICK_OWNERS[next]
    playDialTick((next + 1) / 2, owner !== selected)
    setDragTick(next)
    if (owner !== selected) onSelect(owner)
  }

  const moveToPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    moveTo(Math.floor(((e.clientX - rect.left) / rect.width) * TICKS))
  }

  const active = PORTFOLIO_CATEGORIES.find((c) => c.id === selected)

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Portfolio allocation"
      aria-valuemin={1}
      aria-valuemax={TICKS}
      aria-valuenow={marker === null ? 1 : marker + 1}
      aria-valuetext={
        active
          ? `${active.name}, ${active.sharePct.toFixed(1)}% of portfolio`
          : "Total portfolio"
      }
      onPointerDown={(e) => {
        primeAudio()
        draggingRef.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        moveToPointer(e)
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) moveToPointer(e)
      }}
      onPointerUp={() => {
        draggingRef.current = false
      }}
      onPointerCancel={() => {
        draggingRef.current = false
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault()
          moveTo((marker ?? -1) + 1)
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault()
          moveTo((marker ?? 1) - 1)
        } else if (e.key === "Escape") {
          onSelect(null)
        }
      }}
      className="relative flex h-14 cursor-ew-resize touch-pan-y items-end rounded-md outline-none select-none focus-visible:ring-2 focus-visible:ring-[#93D68F]/60"
    >
      {TICK_OWNERS.map((owner, i) => {
        const cat = PORTFOLIO_CATEGORIES.find((c) => c.id === owner)
        const isMarker = marker === i
        // Ticks swell around the marker so the pointer's slice is easy to see
        const lens =
          marker === null ? 0 : 22 * Math.exp(-((i - marker) ** 2) / 10)
        return (
          <span key={i} className="flex h-full flex-1 items-end justify-center">
            <span
              className={cn(
                "animate-gm-bar-rise rounded-full transition-[height,opacity] duration-150 ease-out",
                isMarker ? "w-[5px]" : "w-[3px]"
              )}
              style={{
                height: isMarker ? 56 : 30 + lens,
                backgroundColor: isMarker ? "#FFFFFF" : cat?.barColor,
                opacity: selected === null || owner === selected ? 1 : 0.35,
                animationDelay: `${i * 8}ms`,
              }}
            />
          </span>
        )
      })}
    </div>
  )
}

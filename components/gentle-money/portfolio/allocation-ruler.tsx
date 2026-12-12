"use client"

import * as React from "react"

import {
  PORTFOLIO_CATEGORIES,
  type PortfolioAssetCategoryId,
} from "@/lib/portfolio-data"
import { playDialTick, primeAudio } from "@/lib/sound-fx"
import { cn } from "@/lib/utils"

const TICKS = 50

/** Names short enough to sit under their own block. */
const BLOCK_LABELS: Record<PortfolioAssetCategoryId, string> = {
  stocks: "Stocks",
  "mutual-funds": "Mutual Funds",
  "fixed-deposits": "Deposits",
  gold: "Gold",
}

/** Splits 50 ticks (2% each) across categories by largest remainder. */
const BLOCKS = (() => {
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
  return PORTFOLIO_CATEGORIES.map((category, i) => ({
    category,
    ticks: counts[i],
  }))
})()

interface AllocationRulerProps {
  selected: PortfolioAssetCategoryId | null
  onSelect: (id: PortfolioAssetCategoryId | null) => void
}

/**
 * The whole portfolio as one named block per asset. Tapping or dragging onto
 * a block raises all of it and quiets the rest.
 */
export function AllocationRuler({ selected, onSelect }: AllocationRulerProps) {
  const isDraggingRef = React.useRef(false)
  const lastTickRef = React.useRef<number | null>(null)

  const selectedIndex = BLOCKS.findIndex((b) => b.category.id === selected)

  const selectIndex = (index: number) => {
    const next = Math.min(BLOCKS.length - 1, Math.max(0, index))
    if (next === selectedIndex) return
    playDialTick((next + 1) * 5, true)
    onSelect(BLOCKS[next].category.id)
  }

  const selectFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const blocks = Array.from(e.currentTarget.children)
    // The gap after a block belongs to whichever block is closer
    const index = blocks.findIndex((el, i) => {
      const next = blocks[i + 1]
      if (!next) return true
      const edge =
        (el.getBoundingClientRect().right + next.getBoundingClientRect().left) /
        2
      return e.clientX < edge
    })

    const rect = e.currentTarget.getBoundingClientRect()
    const tick = Math.floor(((e.clientX - rect.left) / rect.width) * TICKS)
    if (index !== selectedIndex) {
      selectIndex(index)
    } else if (lastTickRef.current !== null && tick !== lastTickRef.current) {
      playDialTick(Math.min(25, Math.max(1, (tick + 1) / 2)), false)
    }
    lastTickRef.current = tick
  }

  const endDrag = () => {
    isDraggingRef.current = false
    lastTickRef.current = null
  }

  const active = BLOCKS[selectedIndex]?.category

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Portfolio allocation"
      aria-valuemin={0}
      aria-valuemax={BLOCKS.length}
      aria-valuenow={selectedIndex + 1}
      aria-valuetext={
        active
          ? `${active.name}, ${active.sharePct.toFixed(1)}% of portfolio`
          : "Total portfolio"
      }
      onPointerDown={(e) => {
        primeAudio()
        isDraggingRef.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        selectFromPointer(e)
      }}
      onPointerMove={(e) => {
        if (isDraggingRef.current) selectFromPointer(e)
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault()
          selectIndex(selectedIndex + 1)
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault()
          selectIndex(selectedIndex - 1)
        } else if (e.key === "Escape") {
          onSelect(null)
        }
      }}
      className="flex cursor-pointer touch-pan-y gap-2 rounded-md outline-none select-none focus-visible:ring-2 focus-visible:ring-[#93D68F]/60"
    >
      {BLOCKS.map(({ category, ticks }, blockIndex) => {
        const isSelected = category.id === selected
        const isQuiet = selected !== null && !isSelected
        const isLast = blockIndex === BLOCKS.length - 1
        return (
          <div
            key={category.id}
            className="min-w-0 basis-0"
            style={{ flexGrow: ticks }}
          >
            {/* Fades the row, as the bars' entry animation holds their opacity */}
            <div
              className={cn(
                "flex h-12 items-end justify-between transition-opacity duration-200",
                isQuiet && "opacity-35"
              )}
            >
              {Array.from({ length: ticks }, (_, i) => (
                <span
                  key={i}
                  className="animate-gm-bar-rise w-[3px] rounded-full transition-[height] duration-200 ease-out"
                  style={{
                    height: isSelected ? 48 : 30,
                    backgroundColor: category.barColor,
                  }}
                />
              ))}
            </div>
            <span
              className={cn(
                "mt-2 flex text-[12.5px] leading-5 whitespace-nowrap transition-colors duration-200",
                isLast && "justify-end",
                isSelected ? "font-medium text-white" : "text-[#A3B5A4]"
              )}
            >
              {BLOCK_LABELS[category.id]}
            </span>
          </div>
        )
      })}
    </div>
  )
}

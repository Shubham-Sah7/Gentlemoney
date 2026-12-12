"use client"

import * as React from "react"
import { ArrowLeft, TrendDown, TrendUp } from "@phosphor-icons/react"

import { MoveCaret } from "@/components/gentle-money/icons"
import { cn } from "@/lib/utils"

/** Rupee amount with quiet paise, so the rupees read first. */
export function Money({
  value,
  className,
  paiseClassName = "opacity-40",
}: {
  value: number
  className?: string
  paiseClassName?: string
}) {
  const [whole, paise] = Math.abs(value)
    .toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    .split(".")
  return (
    <span className={className}>
      ₹{whole}
      <span className={paiseClassName}>.{paise}</span>
    </span>
  )
}

/** Gain line used on the dark screen tops. */
export function GainLine({
  gain,
  percent,
  note,
  flat = false,
}: {
  gain: string
  percent: string
  note?: string
  /** True when the value equals what was invested. */
  flat?: boolean
}) {
  return (
    <p className="flex flex-wrap items-center gap-x-1.5 text-[14px]">
      {flat ? (
        <span className="font-medium text-white">No change</span>
      ) : (
        <span className="inline-flex items-center gap-1 font-medium text-[#93D68F]">
          <MoveCaret direction="up" />
          <span>
            +{gain} (+{percent})
          </span>
        </span>
      )}
      {note && <span className="text-[#A3B5A4]">{note}</span>}
    </p>
  )
}

/** Percentage move with a trend arrow, used in lists and index cards. */
export function Delta({
  value,
  className,
}: {
  value: number
  className?: string
}) {
  const up = value >= 0
  const Glyph = up ? TrendUp : TrendDown
  return (
    <span
      className={cn(
        "font-financial inline-flex items-center gap-1 text-[12.5px]",
        up ? "text-[#198038]" : "text-[#C93A32]",
        className
      )}
    >
      <Glyph className="size-3.5" aria-hidden="true" />
      {up ? "+" : "−"}
      {Math.abs(value).toFixed(2)}%
    </span>
  )
}

/** Pinned top bar for the dark portfolio screens; content scrolls beneath. */
export function ScreenBar({
  title,
  onBack,
  backLabel,
  right,
  showIosChrome = false,
}: {
  title: string
  onBack: () => void
  backLabel: string
  right?: React.ReactNode
  showIosChrome?: boolean
}) {
  return (
    <div
      className={cn(
        "sticky top-0 z-20 flex items-center gap-3 bg-[#13261A] px-4 pb-2.5 text-white",
        showIosChrome ? "pt-[54px]" : "pt-3"
      )}
    >
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-[#93D68F] active:scale-[0.95]"
      >
        <ArrowLeft className="size-[18px]" weight="bold" />
      </button>
      <span className="min-w-0 flex-1 truncate text-[17px] font-medium">
        {title}
      </span>
      {right}
    </div>
  )
}

/** White content sheet that rises over the dark top. */
export function Sheet({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col rounded-t-[32px] bg-white px-4 pt-6 text-[#141A13]",
        className
      )}
    >
      {children}
    </div>
  )
}

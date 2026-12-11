"use client"

import * as React from "react"

import { GentleMoneyLogo } from "@/components/gentle-money/icons"
import { cn } from "@/lib/utils"

interface LogoIntroOverlayProps {
  onComplete?: () => void
}

export function LogoIntroOverlay({ onComplete }: LogoIntroOverlayProps) {
  const [phase, setPhase] = React.useState<"playing" | "exiting" | "done">(
    "playing"
  )

  React.useEffect(() => {
    if (phase === "playing") {
      const timer = window.setTimeout(() => {
        setPhase("exiting")
      }, 1260)
      return () => window.clearTimeout(timer)
    }

    if (phase === "exiting") {
      const timer = window.setTimeout(() => {
        setPhase("done")
        onComplete?.()
      }, 380)
      return () => window.clearTimeout(timer)
    }

    return undefined
  }, [phase, onComplete])

  if (phase === "done") return null

  return (
    <div
      role="status"
      aria-label="Gentle Money launching"
      onClick={() => {
        if (phase === "playing") setPhase("exiting")
      }}
      className={cn(
        "absolute inset-0 z-[35] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#F7F8F5] px-8 transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] select-none",
        phase === "exiting"
          ? "pointer-events-none scale-[1.025] opacity-0"
          : "opacity-100"
      )}
    >
      {/* Subtle architectural dot matrix inspired by editorial fintech canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(49, 91, 55, 0.14) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Ambient botanical mist glow */}
      <div
        aria-hidden="true"
        className="animate-gm-intro-halo pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(145,173,131,0.38)_0%,rgba(223,232,216,0.22)_46%,rgba(247,248,245,0)_74%)]"
      />

      {/* Smoked obsidian-olive emblem vessel with internal luminous aura */}
      <div className="relative flex flex-col items-center text-center">
        <div className="animate-gm-intro-rosette relative flex size-22 items-center justify-center overflow-hidden rounded-[24px] border border-[#2F3B2D] bg-[radial-gradient(circle_at_50%_115%,rgba(145,173,131,0.42),rgba(28,36,27,0.96)_68%)] shadow-[0_20px_44px_-14px_rgba(32,37,31,0.38),inset_0_1px_0_rgba(255,255,255,0.14)]">
          <GentleMoneyLogo size={46} className="text-[#EEF4EC]" />
        </div>

        <h1
          className="animate-gm-rise font-display mt-5 text-[23px] leading-tight font-semibold tracking-[-0.03em] text-[#20251F]"
          style={{ animationDelay: "210ms" }}
        >
          Gentle Money
        </h1>

        <p
          className="animate-gm-rise mt-1.5 text-[12.5px] font-medium tracking-[0.04em] text-[#6A7368]"
          style={{ animationDelay: "310ms" }}
        >
          Track. Learn. Grow.
        </p>

        {/* Subtle progress hair-line */}
        <div
          aria-hidden="true"
          className="mt-5 h-[2.5px] w-16 overflow-hidden rounded-full bg-[#E3E9E0]"
        >
          <div className="animate-gm-intro-bar h-full w-full rounded-full bg-[#315B37]" />
        </div>
      </div>

      <span className="absolute bottom-8 text-[10.5px] font-medium text-[#777E77]/75">
        Tap anywhere to continue
      </span>
    </div>
  )
}

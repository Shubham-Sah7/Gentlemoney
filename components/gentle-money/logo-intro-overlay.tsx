"use client"

import * as React from "react"

import { GentleMoneyLogo } from "@/components/gentle-money/icons"
import { cn } from "@/lib/utils"

interface LogoIntroOverlayProps {
  onComplete?: () => void
  /** Matches the screen underneath so the status bar stays readable. */
  tone?: "light" | "dark"
}

export function LogoIntroOverlay({
  onComplete,
  tone = "light",
}: LogoIntroOverlayProps) {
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
        "absolute inset-0 z-[35] flex cursor-pointer flex-col items-center justify-center overflow-hidden px-8 transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] select-none",
        tone === "dark" ? "bg-[#13261A] text-white" : "bg-white text-[#141A13]",
        phase === "exiting"
          ? "pointer-events-none scale-[1.025] opacity-0"
          : "opacity-100"
      )}
    >
      {/* Matte dark obsidian-olive emblem vessel */}
      <div className="relative flex flex-col items-center text-center">
        <div className="animate-gm-intro-rosette relative flex size-22 items-center justify-center overflow-hidden">
          <GentleMoneyLogo
            size={64}
            className={tone === "dark" ? "text-[#93D68F]" : undefined}
          />
        </div>

        <h1
          className="animate-gm-rise mt-5 font-display text-[23px] leading-tight font-medium tracking-[-0.03em]"
          style={{ animationDelay: "210ms" }}
        >
          Gentle Money
        </h1>

        <p
          className="animate-gm-rise mt-1.5 text-[12.5px] font-medium opacity-70"
          style={{ animationDelay: "310ms" }}
        >
          Track. Learn. Grow.
        </p>

        {/* Subtle progress hair-line */}
        <div
          aria-hidden="true"
          className="mt-5 h-[2.5px] w-16 overflow-hidden rounded-full bg-current/15"
        >
          <div className="animate-gm-intro-bar h-full w-full rounded-full bg-[#5FB56A]" />
        </div>
      </div>

      <span className="absolute bottom-8 text-[10.5px] font-medium opacity-60">
        Tap anywhere to continue
      </span>
    </div>
  )
}

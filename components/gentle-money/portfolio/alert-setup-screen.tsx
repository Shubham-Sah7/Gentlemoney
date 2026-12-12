"use client"

import * as React from "react"
import {
  Check,
  CircleNotch,
  DotsThree,
  Minus,
  Plus,
  SpeakerHigh,
  SpeakerSlash,
} from "@phosphor-icons/react"

import { ScreenBar, Sheet } from "@/components/gentle-money/gentle-parts"
import { AnimatedCurrency } from "@/components/gentle-money/portfolio/animated-currency"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ALERT_DROP_PRESETS,
  calculateTriggerPrice,
  formatInrCompact,
  STOCK_HOLDINGS,
} from "@/lib/portfolio-data"
import {
  isSoundEnabled,
  playConfirmChime,
  playDialTick,
  primeAudio,
  setSoundOn,
} from "@/lib/sound-fx"
import { cn } from "@/lib/utils"

interface AlertSetupScreenProps {
  dropPct: number
  isEditing: boolean
  simulateFailure: boolean
  isSaving: boolean
  onChangeDropPct: (pct: number) => void
  onToggleSimulateFailure: (enabled: boolean) => void
  onSave: () => void
  onCancel: () => void
  showIosChrome?: boolean
  transitionClass?: string
}

export function AlertSetupScreen({
  dropPct,
  isEditing,
  simulateFailure,
  isSaving,
  onChangeDropPct,
  onToggleSimulateFailure,
  onSave,
  onCancel,
  showIosChrome = false,
  transitionClass = "animate-gm-push",
}: AlertSetupScreenProps) {
  const [soundEnabled, setSoundEnabled] = React.useState(isSoundEnabled)
  const isScrubbingRef = React.useRef(false)
  const tcs = STOCK_HOLDINGS[0]
  const triggerPrice = calculateTriggerPrice(tcs.currentPrice, dropPct)

  const toggleSound = (on: boolean) => {
    setSoundOn(on)
    setSoundEnabled(on)
  }

  const commitDropPct = React.useCallback(
    (next: number) => {
      const clamped = Math.min(25, Math.max(1, next))
      if (clamped === dropPct) return
      if (soundEnabled) {
        const isAnchor = (ALERT_DROP_PRESETS as readonly number[]).includes(
          clamped
        )
        playDialTick(clamped, isAnchor)
      }
      onChangeDropPct(clamped)
    },
    [dropPct, onChangeDropPct, soundEnabled]
  )

  const handleStep = (delta: number) => {
    commitDropPct(dropPct + delta)
  }

  const updateFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = Math.min(
      0.9999,
      Math.max(0, (e.clientX - rect.left) / rect.width)
    )
    const nextPct = Math.min(25, Math.max(1, Math.floor(ratio * 25) + 1))
    commitDropPct(nextPct)
  }

  return (
    <div
      onPointerDownCapture={primeAudio}
      className={cn("flex min-h-full flex-col bg-[#13261A]", transitionClass)}
    >
      <ScreenBar
        title={isEditing ? "Edit price alert" : "New price alert"}
        onBack={onCancel}
        backLabel="Back to TCS Holding"
        showIosChrome={showIosChrome}
        right={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled
                toggleSound(next)
                if (next) playDialTick(dropPct, true)
              }}
              aria-label={
                soundEnabled ? "Mute meter sound" : "Enable meter sound"
              }
              title={soundEnabled ? "Sound on" : "Sound muted"}
              className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-[#93D68F]"
            >
              {soundEnabled ? (
                <SpeakerHigh className="size-[18px]" weight="bold" />
              ) : (
                <SpeakerSlash className="size-[18px]" weight="bold" />
              )}
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Alert preview options"
                  className={cn(
                    "flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#93D68F]",
                    simulateFailure
                      ? "bg-[#FF9C94] text-[#13261A]"
                      : "bg-white/10 text-white hover:bg-white/16"
                  )}
                >
                  <DotsThree className="size-4" weight="bold" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={6}
                className="w-52 rounded-[16px] border border-[#E6E9E2] bg-white p-1.5 shadow-[0_12px_28px_-8px_rgba(10,13,18,0.12)] ring-0"
              >
                <DropdownMenuItem
                  onClick={() => onToggleSimulateFailure(!simulateFailure)}
                  className="flex cursor-pointer items-center justify-between rounded-[8px] px-2.5 py-3 text-[13px] font-medium text-[#141A13] focus:bg-[#F4F6F1]"
                >
                  <span>Simulate save failure</span>
                  {simulateFailure && (
                    <Check className="size-3.5 text-[#C93A32]" weight="bold" />
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toggleSound(!soundEnabled)}
                  className="flex cursor-pointer items-center justify-between rounded-[8px] px-2.5 py-3 text-[13px] font-medium text-[#141A13] focus:bg-[#F4F6F1]"
                >
                  <span>Meter sound ticks</span>
                  {soundEnabled && (
                    <Check className="size-3.5 text-[#2F5D1E]" weight="bold" />
                  )}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      <section aria-label="Trigger price" className="px-4 pt-4 pb-7 text-white">
        <p className="text-[14px] text-[#A3B5A4]">
          Tell me when {tcs.symbol} falls to
        </p>
        <p className="mt-1 -ml-[3px] text-[50px] leading-[1.08] font-medium tracking-[-0.045em]">
          <AnimatedCurrency value={triggerPrice} />
        </p>
        <p className="font-financial mt-2 text-[14px] text-[#A3B5A4]">
          <span className="font-medium text-white">{dropPct}% below</span>{" "}
          today&apos;s {formatInrCompact(tcs.currentPrice)}
        </p>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={dropPct <= 1}
              aria-label="Decrease percentage drop"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/16 focus-visible:ring-2 focus-visible:ring-[#A9C088] focus-visible:outline-none active:scale-[0.94] disabled:opacity-40"
            >
              <Minus className="size-4" weight="bold" />
            </button>

            <div
              role="slider"
              tabIndex={0}
              aria-label="Fine percentage drop adjustment"
              aria-valuemin={1}
              aria-valuemax={25}
              aria-valuenow={dropPct}
              aria-valuetext={`${dropPct}% below today, ${formatInrCompact(triggerPrice)}`}
              onPointerDown={(e) => {
                isScrubbingRef.current = true
                e.currentTarget.setPointerCapture(e.pointerId)
                updateFromPointer(e)
              }}
              onPointerMove={(e) => {
                if (isScrubbingRef.current) {
                  updateFromPointer(e)
                }
              }}
              onPointerUp={() => {
                isScrubbingRef.current = false
              }}
              onPointerCancel={() => {
                isScrubbingRef.current = false
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                  e.preventDefault()
                  handleStep(-1)
                } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                  e.preventDefault()
                  handleStep(1)
                }
              }}
              className="relative flex h-16 flex-1 cursor-ew-resize touch-none items-end justify-between rounded-lg outline-none select-none focus-visible:ring-2 focus-visible:ring-[#A9C088]"
            >
              {Array.from({ length: 25 }, (_, i) => {
                const pctVal = i + 1
                const isCurrent = pctVal === dropPct
                // Same swelling marker as the portfolio ruler
                const lens = 22 * Math.exp(-((pctVal - dropPct) ** 2) / 5)

                return (
                  <span
                    key={pctVal}
                    className="flex h-full flex-1 items-end justify-center"
                  >
                    <span
                      className={cn(
                        "animate-gm-bar-rise rounded-full transition-[height,background-color] duration-150 ease-out",
                        isCurrent
                          ? "w-[6px] bg-white"
                          : pctVal < dropPct
                            ? "w-[3px] bg-[#93D68F]"
                            : "w-[3px] bg-white/25"
                      )}
                      style={{
                        height: isCurrent ? 56 : 18 + lens,
                        animationDelay: `${i * 12}ms`,
                      }}
                    />
                  </span>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={dropPct >= 25}
              aria-label="Increase percentage drop"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/16 focus-visible:ring-2 focus-visible:ring-[#A9C088] focus-visible:outline-none active:scale-[0.94] disabled:opacity-40"
            >
              <Plus className="size-4" weight="bold" />
            </button>
          </div>
          <div className="mx-14 mt-2 flex justify-between text-[12.5px] text-[#A3B5A4]">
            <span>1%</span>
            <span>25%</span>
          </div>
        </div>
      </section>

      <Sheet>
        <h2 className="text-[19px] font-medium tracking-[-0.015em]">
          Common drops
        </h2>
        <div
          role="radiogroup"
          aria-label="Percentage drop presets"
          className="mt-3.5 grid grid-cols-3 gap-2"
        >
          {ALERT_DROP_PRESETS.map((preset) => {
            const selected = dropPct === preset
            return (
              <button
                key={preset}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => commitDropPct(preset)}
                className={cn(
                  "font-financial flex h-12 items-center justify-center rounded-full text-[15px] font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#A9C088] active:scale-[0.96]",
                  selected
                    ? "bg-[#13261A] text-white"
                    : "bg-[#F4F6F1] text-[#141A13] hover:bg-[#EDF0E9]"
                )}
              >
                {preset}%
              </button>
            )
          })}
        </div>

        <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#5F675C]">
          This alert is based on the{" "}
          <strong className="font-medium text-[#141A13]">
            current reference price ({formatInrCompact(tcs.currentPrice)})
          </strong>
          , not your average purchase price ({formatInrCompact(tcs.avgBuyPrice)}
          ).
        </p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F675C]">
          We only send you a notification. Gentle never buys or sells for you.
        </p>
        {/* Bottom Actions clear of Home Indicator */}
        <div
          className={cn(
            "mt-auto space-y-2 pt-6",
            showIosChrome ? "pb-8" : "pb-6"
          )}
        >
          <button
            type="button"
            onClick={() => {
              if (soundEnabled && !simulateFailure) {
                playConfirmChime()
              }
              onSave()
            }}
            disabled={isSaving}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2F5D1E] px-4 text-[14px] font-semibold text-white transition-all hover:bg-[#264C18] active:scale-[0.98] disabled:opacity-75"
          >
            {isSaving ? (
              <>
                <CircleNotch className="size-4 animate-spin" weight="bold" />
                <span>Saving alert…</span>
              </>
            ) : (
              <span>Save Alert</span>
            )}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#EDF0E9] px-4 text-[13.5px] font-medium text-[#141A13] transition-all hover:bg-[#F9FAF7] active:scale-[0.98] disabled:opacity-60"
          >
            Cancel
          </button>
        </div>
      </Sheet>
    </div>
  )
}

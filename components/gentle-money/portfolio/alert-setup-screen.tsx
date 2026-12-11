"use client"

import * as React from "react"
import {
  ArrowLeft,
  Check,
  Loader2,
  Minus,
  MoreHorizontal,
  Plus,
} from "lucide-react"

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
  const tcs = STOCK_HOLDINGS[0]
  const triggerPrice = calculateTriggerPrice(tcs.currentPrice, dropPct)

  const handleStep = (delta: number) => {
    const next = Math.min(25, Math.max(1, dropPct + delta))
    onChangeDropPct(next)
  }

  return (
    <div
      className={cn(
        "flex min-h-full flex-col justify-between bg-[#F7F8F5]",
        transitionClass
      )}
    >
      <div>
        {/* Header bar with centered dark mode badge */}
        <div
          className={cn(
            "relative px-4 pb-5",
            showIosChrome ? "pt-[52px]" : "pt-3"
          )}
        >
          <div className="relative flex items-center justify-between">
            <button
              type="button"
              onClick={onCancel}
              aria-label="Back to TCS Holding"
              className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[#E9ECE6] bg-white pr-3 pl-2.5 text-[12px] font-medium text-[#20251F] shadow-[0_1px_3px_rgba(32,37,31,0.04)] transition-all hover:bg-[#FAFBF8] active:scale-[0.96]"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.85} />
              <span>TCS</span>
            </button>

            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-[#20251F] px-3 py-1.5 font-display text-[12px] leading-none font-semibold tracking-[-0.015em] text-white shadow-[0_2px_10px_rgba(32,37,31,0.14)] select-none">
              {isEditing ? "Edit Alert" : "Price Alert"}
            </span>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Alert preview options"
                  className={cn(
                    "flex size-8.5 items-center justify-center rounded-full border transition-colors",
                    simulateFailure
                      ? "border-[#F0D5D5] bg-[#FBEFEF] text-[#B24644]"
                      : "border-[#E9ECE6] bg-white text-[#20251F] shadow-[0_1px_3px_rgba(32,37,31,0.04)] hover:bg-[#FAFBF8]"
                  )}
                >
                  <MoreHorizontal className="size-4" strokeWidth={1.8} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={6}
                className="w-52 rounded-2xl border border-[#E9ECE6] bg-white p-1.5 shadow-[0_12px_28px_-8px_rgba(32,37,31,0.12)] ring-0"
              >
                <DropdownMenuItem
                  onClick={() => onToggleSimulateFailure(!simulateFailure)}
                  className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-[12px] font-medium text-[#20251F] focus:bg-[#F7F8F5]"
                >
                  <span>Simulate save failure</span>
                  {simulateFailure && (
                    <Check
                      className="size-3.5 text-[#B24644]"
                      strokeWidth={2}
                    />
                  )}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Luminous radial aura centered behind live trigger price */}
          <div className="relative mt-5 py-2 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(145,173,131,0.34)_0%,rgba(223,232,216,0.18)_46%,rgba(247,248,245,0)_74%)]"
            />
            <div className="relative">
              <p className="text-[12px] font-medium text-[#777E77]">
                Stock: {tcs.symbol} · Current reference price{" "}
                <span className="font-financial font-semibold text-[#20251F]">
                  {formatInrCompact(tcs.currentPrice)}
                </span>
              </p>

              <p className="font-financial mt-3 font-display text-[44px] leading-none font-semibold tracking-[-0.035em] text-[#20251F]">
                <AnimatedCurrency value={triggerPrice} />
              </p>

              <p className="font-financial mt-2.5 text-[12px] font-medium text-[#315B37]">
                {formatInrCompact(tcs.currentPrice)} × (1 − {dropPct}/100) ={" "}
                {formatInrCompact(triggerPrice)}
              </p>

              <p className="mt-2 text-[13px] font-medium text-[#20251F]">
                Notify me when TCS falls to{" "}
                <span className="font-financial font-semibold text-[#315B37]">
                  {formatInrCompact(triggerPrice)}
                </span>{" "}
                or below.
              </p>
            </div>
          </div>
        </div>

        {/* Clean Configuration Card */}
        <div className="px-4">
          <div className="animate-gm-rise rounded-[17px] border border-[#E9ECE6] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-semibold text-[#20251F]">
                Percentage price drop
              </span>
              <span className="font-financial rounded-full bg-[#EDF3EB] px-2.5 py-0.5 text-[12px] font-semibold text-[#315B37]">
                −{dropPct}%
              </span>
            </div>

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
                    onClick={() => onChangeDropPct(preset)}
                    className={cn(
                      "font-financial flex h-11 items-center justify-center rounded-[13px] border text-[14px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.96]",
                      selected
                        ? "border-[#315B37] bg-[#315B37] text-white shadow-[0_2px_8px_-2px_rgba(49,91,55,0.3)]"
                        : "border-[#E9ECE6] bg-[#F7F8F5] text-[#20251F] hover:border-[#D4DDD0]"
                    )}
                  >
                    {preset}%
                  </button>
                )
              })}
            </div>

            {/* Precision Tick Caliper Ruler inspired by minimalist dial UI */}
            <div className="mt-3 rounded-[15px] border border-[#EDF0EA] bg-[#F7F8F5] px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={dropPct <= 1}
                  aria-label="Decrease percentage drop"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#E9ECE6] bg-white text-[#20251F] shadow-[0_1px_2px_rgba(32,37,31,0.03)] transition-all hover:bg-[#EFF2EC] active:scale-[0.94] disabled:opacity-40"
                >
                  <Minus className="size-3.5" strokeWidth={2} />
                </button>

                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Fine percentage drop adjustment"
                  aria-valuemin={1}
                  aria-valuemax={25}
                  aria-valuenow={dropPct}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                      e.preventDefault()
                      handleStep(-1)
                    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                      e.preventDefault()
                      handleStep(1)
                    }
                  }}
                  className="relative flex flex-1 items-end justify-between rounded-lg px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-[#91AD83]"
                >
                  {Array.from({ length: 25 }, (_, i) => {
                    const pctVal = i + 1
                    const isCurrent = pctVal === dropPct
                    const isPresetTick =
                      pctVal === 3 ||
                      pctVal === 5 ||
                      pctVal === 10 ||
                      pctVal % 5 === 0
                    return (
                      <button
                        key={pctVal}
                        type="button"
                        tabIndex={-1}
                        onClick={() => onChangeDropPct(pctVal)}
                        aria-label={`Set ${pctVal}% drop`}
                        className="group flex h-7 flex-1 flex-col items-center justify-end outline-none"
                      >
                        <span
                          className={cn(
                            "w-[2px] rounded-full transition-all duration-150",
                            isCurrent
                              ? "h-6 bg-[#315B37] shadow-[0_0_8px_rgba(49,91,55,0.45)]"
                              : isPresetTick
                                ? "h-4 bg-[#9AA596] group-hover:bg-[#315B37]"
                                : "h-2.5 bg-[#D4DCD0] group-hover:bg-[#91AD83]"
                          )}
                        />
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={dropPct >= 25}
                  aria-label="Increase percentage drop"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#E9ECE6] bg-white text-[#20251F] shadow-[0_1px_2px_rgba(32,37,31,0.03)] transition-all hover:bg-[#EFF2EC] active:scale-[0.94] disabled:opacity-40"
                >
                  <Plus className="size-3.5" strokeWidth={2} />
                </button>
              </div>
              <div className="font-financial mt-1 flex items-center justify-between px-10 text-[9.5px] font-medium text-[#777E77]">
                <span>1%</span>
                <span>5%</span>
                <span>10%</span>
                <span>25%</span>
              </div>
            </div>

            <p className="mt-3.5 border-t border-[#F0F3ED] pt-3 text-[12px] leading-relaxed text-[#777E77]">
              This alert is based on the{" "}
              <strong className="font-medium text-[#20251F]">
                current reference price ({formatInrCompact(tcs.currentPrice)})
              </strong>
              , not your average purchase price (
              {formatInrCompact(tcs.avgBuyPrice)}).
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Actions clear of Home Indicator */}
      <div
        className={cn("space-y-2 px-4 pt-4", showIosChrome ? "pb-8" : "pb-6")}
      >
        <button
          type="button"
          onClick={onSave}
          disabled={isSaving}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[#315B37] px-4 text-[14px] font-semibold text-white transition-all hover:bg-[#284C2D] active:scale-[0.98] disabled:opacity-75"
        >
          {isSaving ? (
            <>
              <Loader2 className="size-4 animate-spin" strokeWidth={2} />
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
          className="inline-flex h-11 w-full items-center justify-center rounded-[14px] border border-[#E9ECE6] bg-white px-4 text-[13.5px] font-medium text-[#20251F] transition-all hover:bg-[#FAFBF8] active:scale-[0.98] disabled:opacity-60"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import {
  ArrowClockwise,
  CircleNotch,
  WarningCircle,
} from "@phosphor-icons/react"

import { StockBrandIcon } from "@/components/gentle-money/icons"
import {
  calculateTriggerPrice,
  formatInrCompact,
  STOCK_HOLDINGS,
  type SavedPriceAlert,
} from "@/lib/portfolio-data"
import { ScreenBar, Sheet } from "@/components/gentle-money/gentle-parts"
import { cn } from "@/lib/utils"

interface AlertFailedScreenProps {
  pendingDropPct: number
  /** The alert still running when an edit fails to save. */
  activeAlert: SavedPriceAlert | null
  isRetrying: boolean
  onRetry: () => void
  onCancel: () => void
  showIosChrome?: boolean
  transitionClass?: string
}

export function AlertFailedScreen({
  pendingDropPct,
  activeAlert,
  isRetrying,
  onRetry,
  onCancel,
  showIosChrome = false,
  transitionClass = "animate-gm-push",
}: AlertFailedScreenProps) {
  const tcs = STOCK_HOLDINGS[0]
  const pendingTrigger = calculateTriggerPrice(tcs.currentPrice, pendingDropPct)

  return (
    <div
      className={cn("flex min-h-full flex-col bg-[#13261A]", transitionClass)}
    >
      <ScreenBar
        title="Price alert"
        onBack={onCancel}
        backLabel="Back to Alert Setup"
        showIosChrome={showIosChrome}
      />
      <div className="px-4 pt-6 pb-8 text-white">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#FF9C94] text-[#13261A]">
          <WarningCircle className="size-8" weight="bold" />
        </div>

        <h1
          role="alert"
          className="animate-gm-rise mt-5 font-display text-[30px] leading-[1.12] font-medium tracking-[-0.03em] text-white"
        >
          We couldn&apos;t save your {activeAlert ? "changes" : "alert"}.
        </h1>
        <p
          className="animate-gm-rise mt-2 text-[15px] leading-relaxed text-[#A3B5A4]"
          style={{ animationDelay: "45ms" }}
        >
          {activeAlert
            ? "Your earlier alert is still on. Please try again."
            : "Your alert hasn't been created. Please try again."}
        </p>
      </div>
      <Sheet>
        <div className="space-y-2.5">
          <div
            className="animate-gm-rise overflow-hidden rounded-[20px] bg-[#F4F6F1] p-4"
            style={{ animationDelay: "80ms" }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <StockBrandIcon symbol="TCS" monogram="TC" />
                <div className="min-w-0">
                  <p className="text-[14.5px] leading-tight font-medium text-[#141A13]">
                    {tcs.symbol}
                  </p>
                  <p className="truncate text-[12.5px] text-[#5F675C]">
                    {activeAlert ? "Changes not saved" : "Alert not saved"}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#FBEDEB] px-2.5 py-0.5 text-[12px] font-medium text-[#C93A32]">
                Not saved
              </span>
            </div>

            <dl className="mt-4 space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <dt className="text-[#5F675C]">Current reference price</dt>
                <dd className="font-financial font-medium text-[#141A13]">
                  {formatInrCompact(tcs.currentPrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#5F675C]">Selected drop</dt>
                <dd className="font-financial font-medium text-[#141A13]">
                  {pendingDropPct}% drop
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#5F675C]">Trigger price</dt>
                <dd className="font-financial font-medium text-[#141A13]">
                  {formatInrCompact(pendingTrigger)}
                </dd>
              </div>
            </dl>
          </div>

          <div
            className="animate-gm-rise rounded-[16px] bg-[#FBEDEB] px-4 py-3 text-[13px] leading-relaxed text-[#5F3A36]"
            style={{ animationDelay: "110ms" }}
          >
            {activeAlert ? (
              <>
                Your alert at{" "}
                <strong className="font-medium text-[#141A13]">
                  {activeAlert.dropPct}% (
                  {formatInrCompact(activeAlert.triggerPrice)})
                </strong>{" "}
                stays on until the change is saved.
              </>
            ) : (
              <>
                You have no active alert for {tcs.symbol} yet. We kept your{" "}
                <strong className="font-medium text-[#141A13]">
                  {pendingDropPct}% ({formatInrCompact(pendingTrigger)})
                </strong>{" "}
                choice, so you won&apos;t need to set it again.
              </>
            )}
          </div>
        </div>
        <div
          className={cn(
            "mt-auto space-y-2 pt-6",
            showIosChrome ? "pb-8" : "pb-6"
          )}
        >
          <button
            type="button"
            onClick={onRetry}
            disabled={isRetrying}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2F5D1E] px-4 text-[14px] font-semibold text-white transition-all hover:bg-[#264C18] active:scale-[0.98] disabled:opacity-75"
          >
            {isRetrying ? (
              <>
                <CircleNotch className="size-4 animate-spin" weight="bold" />
                <span>Retrying…</span>
              </>
            ) : (
              <>
                <ArrowClockwise className="size-4" weight="bold" />
                <span>Retry</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isRetrying}
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#EDF0E9] px-4 text-[13.5px] font-medium text-[#141A13] transition-all hover:bg-[#F9FAF7] active:scale-[0.98] disabled:opacity-60"
          >
            Back to alert
          </button>
        </div>
      </Sheet>
    </div>
  )
}

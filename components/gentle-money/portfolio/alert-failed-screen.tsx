"use client"

import * as React from "react"
import { AlertCircle, ArrowLeft, Loader2, RotateCw } from "lucide-react"

import {
  calculateTriggerPrice,
  formatInrCompact,
  STOCK_HOLDINGS,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface AlertFailedScreenProps {
  pendingDropPct: number
  isRetrying: boolean
  onRetry: () => void
  onCancel: () => void
  showIosChrome?: boolean
  transitionClass?: string
}

export function AlertFailedScreen({
  pendingDropPct,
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
      className={cn(
        "flex min-h-full flex-col justify-between bg-[#F7F8F5]",
        transitionClass
      )}
    >
      <div>
        <div
          className={cn(
            "bg-[radial-gradient(ellipse_95%_75%_at_50%_-10%,rgba(178,70,68,0.16),rgba(244,227,227,0.26)_55%,rgba(247,248,245,0)_100%)] px-4 pb-6",
            showIosChrome ? "pt-[52px]" : "pt-3"
          )}
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onCancel}
              aria-label="Back to Alert Setup"
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[#E9ECE6]/90 bg-white/85 pr-3 pl-2.5 text-[12px] font-medium text-[#20251F] shadow-[0_1px_3px_rgba(32,37,31,0.04)] backdrop-blur-xs transition-all hover:bg-white active:scale-[0.96]"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.85} />
              <span>Alert Setup</span>
            </button>

            <span className="inline-flex items-center gap-1 rounded-full bg-[#FBEFEF] px-2.5 py-1 text-[11px] font-semibold text-[#B24644]">
              <span>!</span>
              <span>Not saved</span>
            </span>
          </div>

          <div className="mt-6 flex flex-col items-center text-center">
            <div className="flex size-16 items-center justify-center rounded-full border border-[#F2DADA] bg-white text-[#B24644]">
              <AlertCircle className="size-7" strokeWidth={1.9} />
            </div>

            <h1 className="animate-gm-rise mt-4 text-[20px] font-semibold tracking-[-0.02em] text-[#20251F]">
              We couldn&apos;t save your alert.
            </h1>
            <p
              className="animate-gm-rise mt-1.5 max-w-[260px] text-[13px] leading-relaxed text-[#777E77]"
              style={{ animationDelay: "45ms" }}
            >
              Your alert hasn&apos;t been created. Please try again.
            </p>
          </div>
        </div>

        <div className="px-4">
          <div
            className="animate-gm-rise overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white"
            style={{ animationDelay: "80ms" }}
          >
            <div className="flex items-center justify-between border-b border-[#F0F3ED] px-4 py-3.5">
              <div>
                <p className="text-[14.5px] font-semibold text-[#20251F]">
                  {tcs.symbol}
                </p>
                <p className="text-[12px] text-[#777E77]">
                  Pending alert details
                </p>
              </div>
              <span className="rounded-full bg-[#FBEFEF] px-2.5 py-0.5 text-[11px] font-medium text-[#B24644]">
                Inactive
              </span>
            </div>

            <dl className="divide-y divide-[#F0F3ED] text-[13px]">
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-[#777E77]">Current reference price</dt>
                <dd className="font-financial font-semibold text-[#20251F]">
                  {formatInrCompact(tcs.currentPrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-[#777E77]">Selected drop</dt>
                <dd className="font-financial font-semibold text-[#20251F]">
                  {pendingDropPct}% drop
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-[#777E77]">Trigger price</dt>
                <dd className="font-financial font-semibold text-[#20251F]">
                  {formatInrCompact(pendingTrigger)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div
        className={cn("space-y-2 px-4 pt-4", showIosChrome ? "pb-8" : "pb-6")}
      >
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[#315B37] px-4 text-[14px] font-semibold text-white transition-all hover:bg-[#284C2D] active:scale-[0.98] disabled:opacity-75"
        >
          {isRetrying ? (
            <>
              <Loader2 className="size-4 animate-spin" strokeWidth={2} />
              <span>Retrying…</span>
            </>
          ) : (
            <>
              <RotateCw className="size-4" strokeWidth={1.9} />
              <span>Retry</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={isRetrying}
          className="inline-flex h-11 w-full items-center justify-center rounded-[14px] border border-[#E9ECE6] bg-white px-4 text-[13.5px] font-medium text-[#20251F] transition-all hover:bg-[#FAFBF8] active:scale-[0.98] disabled:opacity-60"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

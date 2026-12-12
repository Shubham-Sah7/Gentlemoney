"use client"

import * as React from "react"
import { PencilSimple } from "@phosphor-icons/react"

import { PriceAlertIcon, StockBrandIcon } from "@/components/gentle-money/icons"
import { formatInrCompact, type SavedPriceAlert } from "@/lib/portfolio-data"
import { ScreenBar, Sheet } from "@/components/gentle-money/gentle-parts"
import { cn } from "@/lib/utils"

interface AlertSavedScreenProps {
  alert: SavedPriceAlert
  onViewHolding: () => void
  onEditAlert: () => void
  showIosChrome?: boolean
  transitionClass?: string
}

export function AlertSavedScreen({
  alert,
  onViewHolding,
  onEditAlert,
  showIosChrome = false,
  transitionClass = "animate-gm-push",
}: AlertSavedScreenProps) {
  const dropDiff = Math.max(
    0,
    Math.round((alert.referencePrice - alert.triggerPrice) * 100) / 100
  )

  return (
    <div
      className={cn("flex min-h-full flex-col bg-[#13261A]", transitionClass)}
    >
      <ScreenBar
        title="Price alert"
        onBack={onViewHolding}
        backLabel="Back to TCS Holding"
        showIosChrome={showIosChrome}
      />
      <div className="px-4 pt-3 pb-6 text-white">
        <div className="relative flex size-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-gm-ring-pop absolute inset-0 rounded-full bg-[#A9C088]/35"
          />
          <span
            aria-hidden="true"
            className="animate-gm-ring-pop absolute inset-1 rounded-full border border-[#2F5D1E]/25"
            style={{ animationDelay: "110ms" }}
          />
          <div className="relative flex size-16 items-center justify-center rounded-full bg-[#93D68F] text-[#13261A]">
            <svg
              viewBox="0 0 24 24"
              className="size-7"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5.5 12.5L10 17L18.5 7.5"
                pathLength={1}
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-gm-check-draw"
              />
            </svg>
          </div>
        </div>

        <h1
          role="status"
          className="animate-gm-rise mt-4 font-display text-[30px] leading-[1.12] font-medium tracking-[-0.03em] text-white"
        >
          Your price alert is active
        </h1>
        <p
          className="animate-gm-rise mt-2 text-[15px] text-[#A3B5A4]"
          style={{ animationDelay: "45ms" }}
        >
          We’ll notify you if {alert.symbol} falls to{" "}
          {formatInrCompact(alert.triggerPrice)}.
        </p>
      </div>
      <Sheet>
        <div className="space-y-2.5">
          <div
            className="animate-gm-rise overflow-hidden rounded-[20px] bg-[#F4F6F1] p-4"
            style={{ animationDelay: "80ms" }}
          >
            {/* Stock identity row */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <StockBrandIcon symbol="TCS" monogram="TC" />
                <div className="min-w-0">
                  <p className="text-[14.5px] leading-tight font-medium text-[#141A13]">
                    {alert.symbol}
                  </p>
                  <p className="truncate text-[12.5px] text-[#5F675C]">
                    Tata Consultancy Services
                  </p>
                </div>
              </div>

              <span className="font-financial shrink-0 rounded-full bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#198038]">
                −{alert.dropPct}% target
              </span>
            </div>

            {/* Segmented visual threshold comparison strip */}
            <div className="mt-3.5 rounded-[16px] bg-white p-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12.5px] font-medium text-[#5F675C]">
                  Distance from today’s price
                </span>
                <span className="font-financial text-[12.5px] font-medium text-[#2F5D1E]">
                  −{formatInrCompact(dropDiff)}
                </span>
              </div>

              <div
                className="mt-2.5 flex items-center gap-[3px]"
                aria-hidden="true"
              >
                {Array.from({ length: 25 }, (_, i) => {
                  const pctVal = i + 1
                  const isFilled = pctVal <= alert.dropPct
                  const isMarker = pctVal === alert.dropPct
                  return (
                    <span
                      key={pctVal}
                      className={cn(
                        "animate-gm-bar-rise flex-1 rounded-[1.5px]",
                        isMarker
                          ? "h-[16px] bg-[#141A13]"
                          : isFilled
                            ? "h-[12px] bg-[#2F5D1E]"
                            : "h-[12px] bg-[#DEE3D9]"
                      )}
                      style={{ animationDelay: `${100 + i * 12}ms` }}
                    />
                  )
                })}
              </div>

              <div className="font-financial mt-1.5 flex items-center justify-between text-[12px] text-[#5F675C]">
                <span>0% · {formatInrCompact(alert.referencePrice)}</span>
                <span className="font-medium text-[#141A13]">
                  Target −{alert.dropPct}%
                </span>
                <span>25%</span>
              </div>
            </div>

            {/* Required crisp key-value confirmation list */}
            <dl className="mt-4 space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <dt className="text-[#5F675C]">Current reference price</dt>
                <dd className="font-financial font-medium text-[#141A13]">
                  {formatInrCompact(alert.referencePrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#5F675C]">Alert condition</dt>
                <dd className="font-financial font-medium text-[#141A13]">
                  {alert.dropPct}% drop
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#5F675C]">Trigger price</dt>
                <dd className="font-financial text-[15px] font-medium text-[#198038]">
                  {formatInrCompact(alert.triggerPrice)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Grounded status card eliminating dead vertical space */}
          <div
            className="animate-gm-rise flex items-center gap-3 rounded-[20px] bg-[#F4F6F1] p-3.5"
            style={{ animationDelay: "120ms" }}
          >
            <PriceAlertIcon active={true} />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-medium text-[#141A13]">
                Watching {alert.symbol} for you
              </p>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5F675C]">
                Review or edit this alert anytime from your TCS holding.
              </p>
            </div>
          </div>
        </div>
        {/* Balanced Primary & Secondary Actions */}
        <div
          className={cn(
            "mt-auto space-y-2 pt-4",
            showIosChrome ? "pb-8" : "pb-6"
          )}
        >
          <button
            type="button"
            onClick={onViewHolding}
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#2F5D1E] px-4 text-[14px] font-semibold text-white transition-all hover:bg-[#264C18] active:scale-[0.98]"
          >
            View TCS Holding
          </button>

          <button
            type="button"
            onClick={onEditAlert}
            className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#EDF0E9] px-4 text-[13.5px] font-medium text-[#2F5D1E] transition-all hover:bg-[#F9FAF7] active:scale-[0.98]"
          >
            <PencilSimple className="size-3.5" weight="bold" />
            <span>Edit Alert</span>
          </button>
        </div>
      </Sheet>
    </div>
  )
}

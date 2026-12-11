"use client"

import * as React from "react"
import { ArrowLeft, PencilLine } from "lucide-react"

import { formatInrCompact, type SavedPriceAlert } from "@/lib/portfolio-data"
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
            "bg-[radial-gradient(ellipse_95%_75%_at_50%_-10%,rgba(145,173,131,0.36),rgba(223,232,216,0.24)_55%,rgba(247,248,245,0)_100%)] px-4 pb-6",
            showIosChrome ? "pt-[52px]" : "pt-3"
          )}
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onViewHolding}
              aria-label="Back to TCS Holding"
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[#E9ECE6]/90 bg-white/85 pr-3 pl-2.5 text-[12px] font-medium text-[#20251F] shadow-[0_1px_3px_rgba(32,37,31,0.04)] backdrop-blur-xs transition-all hover:bg-white active:scale-[0.96]"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.85} />
              <span>TCS</span>
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF4ED] px-2.5 py-1 text-[11px] font-semibold text-[#2E6A40]">
              <span className="size-1.5 rounded-full bg-[#2E6A40]" />
              <span>Active</span>
            </span>
          </div>

          <div className="mt-6 flex flex-col items-center text-center">
            <div className="relative flex size-16 items-center justify-center">
              <span
                aria-hidden="true"
                className="animate-gm-ring-pop absolute inset-0 rounded-full bg-[#91AD83]/35"
              />
              <span
                aria-hidden="true"
                className="animate-gm-ring-pop absolute inset-1 rounded-full border border-[#315B37]/25"
                style={{ animationDelay: "110ms" }}
              />
              <div className="relative flex size-16 items-center justify-center rounded-full border border-[#DCE8DD] bg-white text-[#315B37] shadow-[0_4px_14px_-4px_rgba(49,91,55,0.16)]">
                <svg
                  viewBox="0 0 24 24"
                  className="size-7"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5.5 12.5L10 17L18.5 7.5"
                    pathLength={1}
                    stroke="#315B37"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-gm-check-draw"
                  />
                </svg>
              </div>
            </div>

            <h1 className="animate-gm-rise mt-4 text-[21px] font-semibold tracking-[-0.02em] text-[#20251F]">
              Your price alert is active
            </h1>
            <p
              className="animate-gm-rise mt-1 text-[13px] text-[#777E77]"
              style={{ animationDelay: "50ms" }}
            >
              We&apos;ll notify you if {alert.symbol} reaches your target price.
            </p>
          </div>
        </div>

        <div className="px-4">
          <div
            className="animate-gm-rise overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white"
            style={{ animationDelay: "90ms" }}
          >
            <div className="flex items-center justify-between border-b border-[#F0F3ED] px-4 py-3.5">
              <div>
                <p className="text-[14.5px] font-semibold text-[#20251F]">
                  {alert.symbol}
                </p>
                <p className="text-[12px] text-[#777E77]">
                  Tata Consultancy Services
                </p>
              </div>
              <span className="font-financial text-[16px] font-semibold text-[#2E6A40]">
                {formatInrCompact(alert.triggerPrice)}
              </span>
            </div>

            <dl className="divide-y divide-[#F0F3ED] text-[13px]">
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-[#777E77]">Current reference price</dt>
                <dd className="font-financial font-semibold text-[#20251F]">
                  {formatInrCompact(alert.referencePrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-[#777E77]">Alert condition</dt>
                <dd className="font-financial font-semibold text-[#20251F]">
                  {alert.dropPct}% drop
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-[#777E77]">Trigger price</dt>
                <dd className="font-financial font-semibold text-[#2E6A40]">
                  {formatInrCompact(alert.triggerPrice)}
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
          onClick={onViewHolding}
          className="inline-flex h-12 w-full items-center justify-center rounded-[14px] bg-[#315B37] px-4 text-[14px] font-semibold text-white transition-all hover:bg-[#284C2D] active:scale-[0.98]"
        >
          View TCS Holding
        </button>

        <button
          type="button"
          onClick={onEditAlert}
          className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[14px] border border-[#E9ECE6] bg-white px-4 text-[13.5px] font-medium text-[#315B37] transition-all hover:bg-[#FAFBF8] active:scale-[0.98]"
        >
          <PencilLine className="size-3.5" strokeWidth={1.8} />
          <span>Edit Alert</span>
        </button>
      </div>
    </div>
  )
}

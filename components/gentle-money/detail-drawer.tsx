"use client"

import * as React from "react"
import { ArrowDownRight, ArrowUpRight, X } from "lucide-react"

import { SparklineChart } from "@/components/gentle-money/sparkline-chart"
import {
  formatIndianNumber,
  formatInrPrice,
  type MarketIndexItem,
  type StockFocusItem,
  type TimeframeId,
} from "@/lib/market-data"
import { cn } from "@/lib/utils"

export type DetailSelection =
  | { type: "index"; item: MarketIndexItem; timeframe: TimeframeId }
  | { type: "stock"; item: StockFocusItem }
  | null

interface DetailDrawerProps {
  selection: DetailSelection
  onClose: () => void
}

export function DetailDrawer({ selection, onClose }: DetailDrawerProps) {
  React.useEffect(() => {
    if (!selection) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [selection, onClose])

  if (!selection) return null

  const isIndex = selection.type === "index"
  const isPositive = isIndex
    ? selection.item.snapshot.changePct >= 0
    : selection.item.changePct >= 0
  const sign = isPositive ? "+" : ""

  const series = isIndex
    ? selection.item.snapshot.series[selection.timeframe]
    : selection.item.sparkline

  const baseline = isIndex
    ? selection.timeframe === "1D"
      ? selection.item.snapshot.prevClose
      : series[0]
    : series[0]

  return (
    <div
      className="absolute inset-0 z-50 flex items-end bg-[#20251F]/25 backdrop-blur-[1px] transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isIndex ? selection.item.name : selection.item.symbol}
    >
      <div
        className="animate-gm-rise w-full rounded-t-[20px] border-t border-[#E9ECE6] bg-white p-5 pb-8 shadow-[0_-10px_30px_-10px_rgba(32,37,31,0.12)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-[#DCE2D7]" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#20251F]">
                {isIndex ? selection.item.name : selection.item.symbol}
              </h3>
              <span className="rounded-md bg-[#F7F8F5] px-1.5 py-0.5 text-[10.5px] font-medium text-[#777E77]">
                {isIndex ? selection.item.exchange : selection.item.sector}
              </span>
            </div>
            <p className="mt-0.5 text-[12px] text-[#777E77]">
              {isIndex
                ? `${selection.timeframe} Illustrative Benchmark Trend`
                : selection.item.company}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail sheet"
            className="flex size-8 items-center justify-center rounded-full border border-[#E9ECE6] bg-[#F7F8F5] text-[#777E77] hover:text-[#20251F]"
          >
            <X className="size-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-2">
          <span className="font-financial text-[24px] font-semibold tracking-[-0.025em] text-[#20251F]">
            {isIndex
              ? formatIndianNumber(selection.item.snapshot.value, 2)
              : formatInrPrice(selection.item.price)}
          </span>
          <span
            className={cn(
              "font-financial inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[12px] font-medium",
              isPositive
                ? "bg-[#EBF4ED] text-[#2E6A40]"
                : "bg-[#FBEFEF] text-[#B24644]"
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            ) : (
              <ArrowDownRight className="size-3.5" strokeWidth={2} />
            )}
            {sign}
            {isIndex
              ? `${selection.item.snapshot.changePct.toFixed(2)}% (${sign}${formatIndianNumber(selection.item.snapshot.changePts, 1)})`
              : `${selection.item.changePct.toFixed(2)}% (${sign}${formatInrPrice(selection.item.changeAbs)})`}
          </span>
        </div>

        <div className="mt-4 rounded-[14px] border border-[#E9ECE6] bg-[#FAFBF8] p-3">
          <SparklineChart
            data={series}
            positive={isPositive}
            baseline={baseline}
            height={78}
            width={310}
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 text-[12px]">
          {isIndex ? (
            <>
              <div className="rounded-2xl border border-[#E9ECE6] bg-[#F7F8F5] px-3 py-2.5">
                <span className="text-[#777E77]">Previous Close</span>
                <p className="font-financial mt-0.5 font-semibold text-[#20251F]">
                  {formatIndianNumber(selection.item.snapshot.prevClose, 2)}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E9ECE6] bg-[#F7F8F5] px-3 py-2.5">
                <span className="text-[#777E77]">Session Range</span>
                <p className="font-financial mt-0.5 font-semibold text-[#20251F]">
                  {formatIndianNumber(selection.item.snapshot.dayLow, 0)} –{" "}
                  {formatIndianNumber(selection.item.snapshot.dayHigh, 0)}
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-2xl border border-[#E9ECE6] bg-[#F7F8F5] px-3 py-2.5">
                <span className="text-[#777E77]">Session Range</span>
                <p className="font-financial mt-0.5 font-semibold text-[#20251F]">
                  {selection.item.dayRange}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E9ECE6] bg-[#F7F8F5] px-3 py-2.5">
                <span className="text-[#777E77]">Volume · P/E</span>
                <p className="font-financial mt-0.5 font-semibold text-[#20251F]">
                  {selection.item.volumeText} · {selection.item.peRatio}
                </p>
              </div>
            </>
          )}
        </div>

        <p className="mt-3 text-center text-[11px] text-[#777E77]">
          Illustrative sample figures · Not live market data
        </p>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import { ArrowDownRight, ArrowUpRight, X } from "@phosphor-icons/react"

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
      className="animate-gm-backdrop-in absolute inset-0 z-50 flex items-end bg-[#141A13]/25 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isIndex ? selection.item.name : selection.item.symbol}
    >
      <div
        className="animate-gm-sheet-up w-full rounded-t-[24px] border-t border-[#E6E9E2] bg-white p-5 pb-8 shadow-[0_-10px_30px_-10px_rgba(10,13,18,0.12)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Drag handle — close detail sheet"
          className="mx-auto mb-4 block h-1 w-10 rounded-full bg-[#D5DBCF] transition-colors hover:bg-[#BEC7B8]"
        />

        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#141A13]">
                {isIndex ? selection.item.name : selection.item.symbol}
              </h3>
              <span className="rounded-md bg-[#F4F6F1] px-1.5 py-0.5 text-[10.5px] font-medium text-[#5F675C]">
                {isIndex ? selection.item.exchange : selection.item.sector}
              </span>
            </div>
            <p className="mt-0.5 text-[12px] text-[#5F675C]">
              {isIndex
                ? `${selection.timeframe} Illustrative Benchmark Trend`
                : selection.item.company}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail sheet"
            className="flex size-8 items-center justify-center rounded-full border border-[#E6E9E2] bg-[#F4F6F1] text-[#5F675C] transition-all hover:border-[#CBD2C5] hover:bg-[#EDF0E9] hover:text-[#141A13] focus-visible:ring-2 focus-visible:ring-[#A9C088] focus-visible:outline-none active:scale-[0.92]"
          >
            <X className="size-4" weight="bold" />
          </button>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-2">
          <span className="font-financial text-[24px] font-medium tracking-[-0.025em] text-[#141A13]">
            {isIndex
              ? formatIndianNumber(selection.item.snapshot.value, 2)
              : formatInrPrice(selection.item.price)}
          </span>
          <span
            className={cn(
              "font-financial inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[12px] font-medium",
              isPositive
                ? "bg-[#E6F4E1] text-[#198038]"
                : "bg-[#FBEDEB] text-[#C93A32]"
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="size-3.5" weight="bold" />
            ) : (
              <ArrowDownRight className="size-3.5" weight="bold" />
            )}
            {sign}
            {isIndex
              ? `${selection.item.snapshot.changePct.toFixed(2)}% (${sign}${formatIndianNumber(selection.item.snapshot.changePts, 1)})`
              : `${selection.item.changePct.toFixed(2)}% (${isPositive ? "+" : "−"}${formatInrPrice(Math.abs(selection.item.changeAbs))})`}
          </span>
        </div>

        <div className="mt-4 rounded-[10px] border border-[#E6E9E2] bg-[#F9FAF7] p-3">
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
              <div className="rounded-[10px] border border-[#E6E9E2] bg-[#F4F6F1] px-3 py-2.5">
                <span className="text-[#5F675C]">Previous Close</span>
                <p className="font-financial mt-0.5 font-medium text-[#141A13]">
                  {formatIndianNumber(selection.item.snapshot.prevClose, 2)}
                </p>
              </div>
              <div className="rounded-[10px] border border-[#E6E9E2] bg-[#F4F6F1] px-3 py-2.5">
                <span className="text-[#5F675C]">Session Range</span>
                <p className="font-financial mt-0.5 font-medium text-[#141A13]">
                  {formatIndianNumber(selection.item.snapshot.dayLow, 0)} –{" "}
                  {formatIndianNumber(selection.item.snapshot.dayHigh, 0)}
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-[10px] border border-[#E6E9E2] bg-[#F4F6F1] px-3 py-2.5">
                <span className="text-[#5F675C]">Session Range</span>
                <p className="font-financial mt-0.5 font-medium text-[#141A13]">
                  {selection.item.dayRange}
                </p>
              </div>
              <div className="rounded-[10px] border border-[#E6E9E2] bg-[#F4F6F1] px-3 py-2.5">
                <span className="text-[#5F675C]">Volume · P/E</span>
                <p className="font-financial mt-0.5 font-medium text-[#141A13]">
                  {selection.item.volumeText} · {selection.item.peRatio}
                </p>
              </div>
            </>
          )}
        </div>

        <p className="mt-3 text-center text-[11px] text-[#5F675C]">
          Illustrative sample figures · Not live market data
        </p>
      </div>
    </div>
  )
}

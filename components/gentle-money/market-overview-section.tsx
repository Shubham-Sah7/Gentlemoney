"use client"

import * as React from "react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"

import { ExchangeMark } from "@/components/gentle-money/icons"
import { SparklineChart } from "@/components/gentle-money/sparkline-chart"
import {
  formatIndianNumber,
  type MarketIndexItem,
  type TimeframeId,
} from "@/lib/market-data"
import { cn } from "@/lib/utils"

interface MarketOverviewSectionProps {
  indices: MarketIndexItem[]
  timeframe: TimeframeId
  sessionDateLabel?: string
  onTimeframeChange: (timeframe: TimeframeId) => void
  onSelectIndex: (item: MarketIndexItem) => void
}

const TIMEFRAMES: TimeframeId[] = ["1D", "1W", "1M"]

export function MarketOverviewSection({
  indices,
  timeframe,
  sessionDateLabel,
  onTimeframeChange,
  onSelectIndex,
}: MarketOverviewSectionProps) {
  const nifty50 = indices.find((item) => item.id === "nifty-50") ?? indices[0]
  const sensex = indices.find((item) => item.id === "sensex") ?? indices[1]
  const niftyBank =
    indices.find((item) => item.id === "nifty-bank") ?? indices[2]
  const nifty500 = indices.find((item) => item.id === "nifty-500") ?? indices[3]

  const heroPositive = nifty50.snapshot.changePct >= 0
  const heroSign = heroPositive ? "+" : ""
  const heroSeries = nifty50.snapshot.series[timeframe]
  const [heroWhole, heroDec] = formatIndianNumber(
    nifty50.snapshot.value,
    2
  ).split(".")

  return (
    <section aria-labelledby="market-overview-heading" className="px-4">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2
            id="market-overview-heading"
            className="text-[18px] leading-snug font-semibold tracking-[-0.02em] text-[#20251F]"
          >
            Indices
          </h2>
          <p className="mt-0.5 text-[12px] text-[#777E77]">
            Market overview · {sessionDateLabel ?? "Sample EOD"}
          </p>
        </div>

        {/* Quiet 1D / 1W / 1M segmented timeframe selector */}
        <div
          role="group"
          aria-label="Index chart timeframe"
          className="inline-flex items-center rounded-full border border-[#E9ECE6] bg-white p-0.5 shadow-[0_1px_2px_rgba(32,37,31,0.03)]"
        >
          {TIMEFRAMES.map((tf) => {
            const active = tf === timeframe
            return (
              <button
                key={tf}
                type="button"
                onClick={() => onTimeframeChange(tf)}
                aria-pressed={active}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all",
                  active
                    ? "bg-[#315B37] text-white"
                    : "text-[#777E77] hover:text-[#20251F]"
                )}
              >
                {tf}
              </button>
            )
          })}
        </div>
      </div>

      {/* Signature 1 + 2 + 1 Bento Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Featured Left Hero Card: NIFTY 50 */}
        <button
          type="button"
          onClick={() => onSelectIndex(nifty50)}
          className={cn(
            "group row-span-2 flex flex-col justify-between overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white p-4 text-left shadow-[0_2px_12px_-4px_rgba(32,37,31,0.04)] transition-all hover:border-[#D4DDD0] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.985]",
            heroPositive
              ? "bg-[radial-gradient(ellipse_95%_55%_at_55%_105%,rgba(63,125,81,0.13),rgba(255,255,255,1)_72%)]"
              : "bg-[radial-gradient(ellipse_95%_55%_at_55%_105%,rgba(194,90,88,0.12),rgba(255,255,255,1)_72%)]"
          )}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <ExchangeMark exchange={nifty50.exchange} indexId={nifty50.id} />
                <div>
                  <p className="text-[12px] leading-tight font-semibold tracking-[-0.01em] text-[#20251F]">
                    {nifty50.name}
                  </p>
                  <p className="text-[10px] font-medium tracking-wider text-[#777E77]">
                    {nifty50.exchange}
                  </p>
                </div>
              </div>

              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#F5F7F3] text-[#777E77] transition-colors group-hover:bg-[#EDF3EB] group-hover:text-[#315B37]">
                <ArrowUpRight className="size-3.5" strokeWidth={1.9} />
              </span>
            </div>

            <p
              className={cn(
                "font-financial font-display mt-3.5 flex items-start leading-none font-medium tracking-[-0.03em]",
                heroPositive ? "text-[#2E6A40]" : "text-[#B24644]"
              )}
            >
              <span className="text-[22px]">{heroWhole}</span>
              <span className="mt-0.5 ml-0.5 text-[12.5px] opacity-75">
                .{heroDec}
              </span>
            </p>
          </div>

          <div className="my-2.5">
            <SparklineChart
              key={`${nifty50.id}-${timeframe}`}
              data={heroSeries}
              positive={heroPositive}
              baseline={
                timeframe === "1D" ? nifty50.snapshot.prevClose : heroSeries[0]
              }
              height={72}
              width={142}
              ariaLabel={`${nifty50.name} ${timeframe} trend chart`}
            />
          </div>

          <div className="flex items-center justify-between gap-1.5 pt-0.5">
            <span
              className={cn(
                "font-financial inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                heroPositive
                  ? "bg-[#EBF4ED] text-[#2E6A40]"
                  : "bg-[#FBEFEF] text-[#B24644]"
              )}
            >
              {heroPositive ? (
                <ArrowUpRight className="size-3" strokeWidth={2} />
              ) : (
                <ArrowDownRight className="size-3" strokeWidth={2} />
              )}
              {heroSign}
              {nifty50.snapshot.changePct.toFixed(2)}%
            </span>
            <span className="font-financial text-[10.5px] text-[#777E77]">
              {heroSign}
              {formatIndianNumber(nifty50.snapshot.changePts, 0)}
            </span>
          </div>
        </button>

        {/* Right Stack: SENSEX & NIFTY BANK */}
        {[sensex, niftyBank].map((idxItem) => {
          const isPositive = idxItem.snapshot.changePct >= 0
          const sign = isPositive ? "+" : ""
          const series = idxItem.snapshot.series[timeframe]
          const [whole, dec] = formatIndianNumber(
            idxItem.snapshot.value,
            2
          ).split(".")

          return (
            <button
              key={idxItem.id}
              type="button"
              onClick={() => onSelectIndex(idxItem)}
              className={cn(
                "flex flex-col justify-between overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white p-3.5 text-left shadow-[0_2px_12px_-4px_rgba(32,37,31,0.04)] transition-all hover:border-[#D4DDD0] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.985]",
                isPositive
                  ? "bg-[radial-gradient(ellipse_90%_65%_at_80%_110%,rgba(63,125,81,0.11),rgba(255,255,255,1)_70%)]"
                  : "bg-[radial-gradient(ellipse_90%_65%_at_80%_110%,rgba(194,90,88,0.10),rgba(255,255,255,1)_70%)]"
              )}
            >
              <div className="flex items-center gap-2">
                <ExchangeMark
                  exchange={idxItem.exchange}
                  indexId={idxItem.id}
                />
                <span className="truncate text-[12px] font-semibold tracking-[-0.01em] text-[#20251F]">
                  {idxItem.name}
                </span>
              </div>

              <div className="mt-2.5 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-financial font-display flex items-start leading-none font-semibold tracking-[-0.025em] text-[#20251F]">
                    <span className="text-[15.5px]">{whole}</span>
                    <span className="mt-0.5 text-[10px] text-[#777E77]">
                      .{dec}
                    </span>
                  </p>
                  <p
                    className={cn(
                      "font-financial mt-1.5 text-[11.5px] font-medium",
                      isPositive ? "text-[#2E6A40]" : "text-[#B24644]"
                    )}
                  >
                    {sign}
                    {idxItem.snapshot.changePct.toFixed(2)}%
                  </p>
                </div>

                <div className="w-[54px] shrink-0 pb-0.5">
                  <SparklineChart
                    key={`${idxItem.id}-${timeframe}`}
                    data={series}
                    positive={isPositive}
                    baseline={
                      timeframe === "1D"
                        ? idxItem.snapshot.prevClose
                        : series[0]
                    }
                    height={32}
                    width={54}
                    showTerminalDot={false}
                    ariaLabel={`${idxItem.name} ${timeframe} trend chart`}
                  />
                </div>
              </div>
            </button>
          )
        })}

        {/* Full-width Bottom Anchor Card: NIFTY 500 */}
        {nifty500 &&
          (() => {
            const isPositive = nifty500.snapshot.changePct >= 0
            const sign = isPositive ? "+" : ""
            const series = nifty500.snapshot.series[timeframe]
            const [whole500, dec500] = formatIndianNumber(
              nifty500.snapshot.value,
              2
            ).split(".")

            return (
              <button
                type="button"
                onClick={() => onSelectIndex(nifty500)}
                className={cn(
                  "col-span-2 flex items-center justify-between gap-3 overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white px-4 py-3.5 text-left shadow-[0_2px_12px_-4px_rgba(32,37,31,0.04)] transition-all hover:border-[#D4DDD0] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.99]",
                  isPositive
                    ? "bg-[radial-gradient(ellipse_75%_90%_at_95%_115%,rgba(63,125,81,0.11),rgba(255,255,255,1)_70%)]"
                    : "bg-[radial-gradient(ellipse_75%_90%_at_95%_115%,rgba(194,90,88,0.10),rgba(255,255,255,1)_70%)]"
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ExchangeMark
                    exchange={nifty500.exchange}
                    indexId={nifty500.id}
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#20251F]">
                      {nifty500.name}
                    </p>
                    <p className="text-[11px] text-[#777E77]">
                      Broad Market · 500
                    </p>
                  </div>
                </div>

                <div className="w-[82px] shrink-0">
                  <SparklineChart
                    key={`${nifty500.id}-${timeframe}`}
                    data={series}
                    positive={isPositive}
                    baseline={
                      timeframe === "1D"
                        ? nifty500.snapshot.prevClose
                        : series[0]
                    }
                    height={28}
                    width={82}
                    ariaLabel={`${nifty500.name} ${timeframe} trend chart`}
                  />
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-financial font-display flex items-start justify-end leading-none font-semibold tracking-[-0.025em] text-[#20251F]">
                    <span className="text-[15px]">{whole500}</span>
                    <span className="mt-0.5 text-[10px] text-[#777E77]">
                      .{dec500}
                    </span>
                  </p>
                  <span
                    className={cn(
                      "font-financial mt-1.5 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-medium",
                      isPositive
                        ? "bg-[#EBF4ED] text-[#2E6A40]"
                        : "bg-[#FBEFEF] text-[#B24644]"
                    )}
                  >
                    {sign}
                    {nifty500.snapshot.changePct.toFixed(2)}%
                  </span>
                </div>
              </button>
            )
          })()}
      </div>
    </section>
  )
}

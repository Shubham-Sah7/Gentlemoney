"use client"

import * as React from "react"
import { ArrowUpRight } from "@phosphor-icons/react"

import { Delta } from "@/components/gentle-money/gentle-parts"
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

const SHORT_NAMES: Record<MarketIndexItem["id"], string> = {
  "nifty-50": "Nifty 50",
  sensex: "Sensex",
  "nifty-bank": "Bank",
  "nifty-500": "Nifty 500",
}

/** One lead index at a time; the row beneath switches which one. */
export function MarketOverviewSection({
  indices,
  timeframe,
  sessionDateLabel,
  onTimeframeChange,
  onSelectIndex,
}: MarketOverviewSectionProps) {
  const [leadId, setLeadId] = React.useState<MarketIndexItem["id"]>("nifty-50")
  const lead = indices.find((item) => item.id === leadId) ?? indices[0]
  const { snapshot } = lead
  const isUp = snapshot.changePct >= 0
  const series = snapshot.series[timeframe]
  const [whole, dec] = formatIndianNumber(snapshot.value, 2).split(".")

  return (
    <section aria-labelledby="lead-index-heading" className="pt-4">
      <div className="px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ExchangeMark exchange={lead.exchange} indexId={lead.id} />
            <h2 id="lead-index-heading" className="text-[15px] font-medium">
              {lead.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectIndex(lead)}
            aria-label={`Open ${lead.name} details`}
            className="flex size-10 items-center justify-center rounded-full bg-[#F4F6F1] transition-colors hover:bg-[#EDF0E9] focus-visible:outline-2 focus-visible:outline-[#2F5D1E]"
          >
            <ArrowUpRight className="size-[18px]" weight="bold" />
          </button>
        </div>

        <p className="mt-2.5 text-[50px] leading-none font-medium tracking-[-0.045em]">
          {whole}
          <span className="opacity-35">.{dec}</span>
        </p>
        <p className="mt-2.5 flex items-center gap-2 text-[14px]">
          <Delta value={snapshot.changePct} className="text-[14px]" />
          <span className="font-financial text-[#5F675C]">
            {isUp ? "+" : "−"}
            {formatIndianNumber(Math.abs(snapshot.changePts), 2)} pts
          </span>
        </p>
      </div>

      <div className="mt-4">
        <SparklineChart
          key={`${lead.id}-${timeframe}-${sessionDateLabel}`}
          data={series}
          positive={isUp}
          baseline={timeframe === "1D" ? snapshot.prevClose : series[0]}
          height={128}
          width={390}
          ariaLabel={`${lead.name} ${timeframe} trend chart`}
        />
      </div>

      <div
        role="group"
        aria-label="Index chart timeframe"
        className="mt-3 flex items-center justify-between px-4"
      >
        <span className="text-[13px] text-[#5F675C]">
          {sessionDateLabel ?? "Sample"} close
        </span>
        <div className="flex gap-1">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => onTimeframeChange(tf)}
              aria-pressed={tf === timeframe}
              className={cn(
                "h-8 rounded-full px-3 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#2F5D1E]",
                tf === timeframe
                  ? "bg-[#EDF0E9] text-[#141A13]"
                  : "text-[#5F675C] hover:text-[#141A13]"
              )}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Index switcher */}
      <div
        role="group"
        aria-label="Choose index"
        className="mt-4 grid grid-cols-4 gap-1.5 px-4"
      >
        {indices.map((item) => {
          const active = item.id === lead.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setLeadId(item.id)}
              className={cn(
                "rounded-[16px] px-2.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#2F5D1E]",
                active
                  ? "bg-[#13261A] text-white"
                  : "bg-[#F4F6F1] hover:bg-[#EDF0E9]"
              )}
            >
              <span className="block truncate text-[13px] font-medium">
                {SHORT_NAMES[item.id]}
              </span>
              <span
                className={cn(
                  "font-financial mt-0.5 block text-[12.5px]",
                  item.snapshot.changePct >= 0
                    ? active
                      ? "text-[#93D68F]"
                      : "text-[#198038]"
                    : active
                      ? "text-[#FF9C94]"
                      : "text-[#C93A32]"
                )}
              >
                {item.snapshot.changePct >= 0 ? "+" : "−"}
                {Math.abs(item.snapshot.changePct).toFixed(2)}%
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

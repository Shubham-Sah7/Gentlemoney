"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { SectorIcon } from "@/components/gentle-money/icons"
import { formatIndianNumber, type SectorBreadthItem } from "@/lib/market-data"
import { cn } from "@/lib/utils"

interface MarketIntelligenceSectionProps {
  sectors: SectorBreadthItem[]
  listedStocksTotal: number
  totalMarketCapText: string
}

export function MarketIntelligenceSection({
  sectors,
  listedStocksTotal,
  totalMarketCapText,
}: MarketIntelligenceSectionProps) {
  const [expanded, setExpanded] = React.useState(false)

  const visibleSectors = expanded ? sectors : sectors.slice(0, 5)
  const hasExtraSectors = sectors.length > 5

  const totals = React.useMemo(() => {
    const adv = sectors.reduce((sum, s) => sum + s.advancing, 0)
    const dec = sectors.reduce((sum, s) => sum + s.declining, 0)
    const active = adv + dec || 1
    return {
      advPct: Math.round((adv / active) * 100),
    }
  }, [sectors])

  return (
    <section aria-labelledby="market-intelligence-heading" className="px-4">
      <div className="mb-3 flex items-end justify-between gap-2">
        <div>
          <h2
            id="market-intelligence-heading"
            className="text-[18px] leading-snug font-semibold tracking-[-0.02em] text-[#20251F]"
          >
            Sectors
          </h2>
          <p className="mt-0.5 text-[12px] text-[#777E77]">
            Market intelligence · Advancing &amp; declining breadth
          </p>
        </div>

        <span className="font-financial rounded-full border border-[#E9ECE6] bg-white px-2.5 py-1 text-[11px] font-medium text-[#315B37]">
          {totals.advPct}% Adv
        </span>
      </div>

      <div className="overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white">
        {/* Sector rows */}
        <ul className="divide-y divide-[#F0F3ED]">
          {visibleSectors.map((sector) => {
            const activeCount = sector.advancing + sector.declining || 1
            const advRatio = Math.round((sector.advancing / activeCount) * 100)

            return (
              <li
                key={sector.id}
                className="flex items-center gap-3 px-4 py-3.5"
              >
                <SectorIcon sector={sector.icon} />

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[14px] font-semibold tracking-[-0.01em] text-[#20251F]">
                      {sector.name}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="font-financial text-[11.5px] text-[#777E77]">
                      {sector.totalStocks} Stocks
                    </span>
                    <div
                      aria-hidden="true"
                      className="h-1 flex-1 overflow-hidden rounded-full bg-[#F5E4E4]"
                    >
                      <div
                        className="h-full rounded-full bg-[#438254]"
                        style={{ width: `${advRatio}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Crisp side-by-side advancing & declining pills */}
                <div className="font-financial flex shrink-0 items-center gap-1.5 text-[11.5px] font-medium">
                  <span className="inline-flex min-w-[48px] items-center justify-center gap-1 rounded-xl bg-[#EBF4ED] px-2 py-1.5 text-[#2E6A40]">
                    <span aria-hidden="true" className="text-[8.5px]">
                      ▲
                    </span>
                    {sector.advancing}
                  </span>
                  <span className="inline-flex min-w-[48px] items-center justify-center gap-1 rounded-xl bg-[#FBEFEF] px-2 py-1.5 text-[#B24644]">
                    <span aria-hidden="true" className="text-[8.5px]">
                      ▼
                    </span>
                    {sector.declining}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Market Summary Footer matching Gentle Money structure */}
        <div className="border-t border-[#F0F3ED] bg-[#FAFBF8] px-4 py-3">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-[#777E77]">
              <strong className="font-financial font-semibold text-[#20251F]">
                {formatIndianNumber(listedStocksTotal, 0)}
              </strong>{" "}
              Listed Stocks
            </span>
            <span className="text-[#777E77]">
              Total Market Cap{" "}
              <strong className="font-financial font-semibold text-[#20251F]">
                {totalMarketCapText}
              </strong>
            </span>
          </div>

          {hasExtraSectors && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-xl border border-[#E9ECE6] bg-white py-1.5 text-[11.5px] font-medium text-[#315B37] transition-colors hover:bg-[#EFF2EC]"
            >
              <span>
                {expanded
                  ? "Show top 5 sectors"
                  : `View ${sectors.length - 5} more sectors`}
              </span>
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-150",
                  expanded && "rotate-180"
                )}
                strokeWidth={1.75}
              />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

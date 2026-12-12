"use client"

import * as React from "react"
import { CaretDown } from "@phosphor-icons/react"

import { MoveCaret, SectorIcon } from "@/components/gentle-money/icons"
import { formatIndianNumber, type SectorBreadthItem } from "@/lib/market-data"
import { cn } from "@/lib/utils"

interface MarketIntelligenceSectionProps {
  sectors: SectorBreadthItem[]
  listedStocksTotal: number
  totalMarketCapText: string
}

const COLLAPSED = 4
const DOTS = 10

export function MarketIntelligenceSection({
  sectors,
  listedStocksTotal,
  totalMarketCapText,
}: MarketIntelligenceSectionProps) {
  const [expanded, setExpanded] = React.useState(false)
  const visible = expanded ? sectors : sectors.slice(0, COLLAPSED)
  const extra = sectors.length - COLLAPSED

  return (
    <section aria-labelledby="sectors-heading" className="px-4">
      <h2
        id="sectors-heading"
        className="text-[19px] font-medium tracking-[-0.015em]"
      >
        Sectors
      </h2>
      <p className="font-financial mt-0.5 text-[13px] text-[#5F675C]">
        {formatIndianNumber(listedStocksTotal, 0)} listed stocks, worth{" "}
        {totalMarketCapText}
      </p>

      <ul className="mt-3.5 grid grid-cols-2 gap-2.5">
        {visible.map((sector, idx) => {
          const total = sector.advancing + sector.declining || 1
          const filled = Math.max(
            1,
            Math.round((sector.advancing / total) * DOTS)
          )
          const isLoneLast =
            idx === visible.length - 1 && visible.length % 2 === 1
          return (
            <li
              key={sector.id}
              className={cn(
                "rounded-[24px] bg-[#F4F6F1] p-4",
                isLoneLast && "col-span-2"
              )}
            >
              <SectorIcon sector={sector.icon} />
              <p className="mt-3.5 truncate text-[15px] font-medium">
                {sector.name}
              </p>
              <p className="font-financial text-[12.5px] text-[#5F675C]">
                {sector.totalStocks} stocks
              </p>
              <div
                className="mt-3 flex items-center gap-[3px]"
                aria-hidden="true"
              >
                {Array.from({ length: DOTS }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-[6px] flex-1 rounded-full",
                      i < filled ? "bg-[#4FA65B]" : "bg-[#EFC3BE]"
                    )}
                  />
                ))}
              </div>
              <div className="font-financial mt-2 flex justify-between text-[13px]">
                <span className="inline-flex items-center gap-1 text-[#198038]">
                  <MoveCaret direction="up" />
                  {sector.advancing}
                  <span className="sr-only"> advancing</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[#C93A32]">
                  {sector.declining}
                  <MoveCaret direction="down" />
                  <span className="sr-only"> declining</span>
                </span>
              </div>
            </li>
          )
        })}
      </ul>

      {extra > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-2.5 flex h-11 w-full items-center justify-center gap-1.5 rounded-full text-[14px] font-medium text-[#2F5D1E] transition-colors hover:bg-[#F4F6F1] focus-visible:outline-2 focus-visible:outline-[#2F5D1E]"
        >
          {expanded
            ? "Show fewer sectors"
            : `Show ${extra} more ${extra === 1 ? "sector" : "sectors"}`}
          <CaretDown
            className={cn(
              "size-3.5 transition-transform",
              expanded && "rotate-180"
            )}
            weight="bold"
          />
        </button>
      )}
    </section>
  )
}

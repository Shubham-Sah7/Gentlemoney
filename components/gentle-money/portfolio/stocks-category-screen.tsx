"use client"

import * as React from "react"
import { ArrowLeft, ChevronRight } from "lucide-react"

import { StockBrandIcon } from "@/components/gentle-money/icons"
import {
  formatInrCompact,
  STOCK_HOLDINGS,
  STOCKS_CATEGORY_SUMMARY,
  type PortfolioHoldingId,
  type PortfolioStockHolding,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface StocksCategoryScreenProps {
  onBack: () => void
  onSelectTcs: () => void
  showIosChrome?: boolean
  transitionClass?: string
}

export function StocksCategoryScreen({
  onBack,
  onSelectTcs,
  showIosChrome = false,
  transitionClass = "animate-gm-push",
}: StocksCategoryScreenProps) {
  const [expandedId, setExpandedId] = React.useState<PortfolioHoldingId | null>(
    null
  )

  const handleHoldingClick = (holding: PortfolioStockHolding) => {
    if (holding.id === "tcs") {
      onSelectTcs()
      return
    }
    setExpandedId((prev) => (prev === holding.id ? null : holding.id))
  }

  return (
    <div className={cn("flex flex-col bg-[#F7F8F5] pb-32", transitionClass)}>
      {/* Clean header + Frosted Botanical Stocks Hero Card */}
      <section
        className={cn("px-4 pb-4", showIosChrome ? "pt-[52px]" : "pt-3")}
      >
        <div className="relative flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Portfolio Overview"
            className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[#E9ECE6] bg-white pr-3 pl-2.5 text-[12px] font-medium text-[#20251F] shadow-[0_1px_3px_rgba(32,37,31,0.04)] transition-all hover:bg-[#FAFBF8] active:scale-[0.96]"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.85} />
            <span>Portfolio</span>
          </button>

          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-[#20251F] px-3 py-1.5 font-display text-[12px] leading-none font-semibold tracking-[-0.015em] text-white shadow-[0_2px_10px_rgba(32,37,31,0.14)] select-none">
            Stocks · NSE
          </span>

          <span className="w-16" aria-hidden="true" />
        </div>

        <div className="animate-gm-rise mt-4 overflow-hidden rounded-[20px] border border-[#E3EAE0] bg-[radial-gradient(ellipse_90%_65%_at_75%_108%,rgba(145,173,131,0.34),rgba(235,244,237,0.22)_52%,rgba(255,255,255,1)_84%)] p-5 shadow-[0_8px_24px_-12px_rgba(49,91,55,0.12)]">
          <p className="text-[12.5px] font-medium text-[#4A5249]">
            Current value
          </p>

          <h1 className="mt-2 flex items-start leading-none">
            <span className="mt-1 mr-1 font-display text-[18px] font-medium text-[#35633A]/75">
              ₹
            </span>
            <span className="font-financial font-display text-[36px] font-medium tracking-[-0.035em] text-[#35633A]">
              {formatInrCompact(STOCKS_CATEGORY_SUMMARY.currentValue).replace(
                "₹",
                ""
              )}
            </span>
            <span className="font-financial mt-1 ml-0.5 font-display text-[17px] font-normal text-[#35633A]/75">
              .00
            </span>
          </h1>

          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            <span className="font-financial inline-flex items-center gap-1 rounded-full border border-[#E6ECE3] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#2E6A40] shadow-[0_1px_2px_rgba(32,37,31,0.03)]">
              <span aria-hidden="true" className="text-[8.5px]">
                ▲
              </span>
              +{formatInrCompact(STOCKS_CATEGORY_SUMMARY.totalGain)} gain
            </span>
            <span className="font-financial inline-flex items-center gap-1 rounded-full border border-[#E6ECE3] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#2E6A40] shadow-[0_1px_2px_rgba(32,37,31,0.03)]">
              <span aria-hidden="true" className="text-[8.5px]">
                ▲
              </span>
              +{STOCKS_CATEGORY_SUMMARY.returnPct.toFixed(1)}%
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#D6E1D1]/80 pt-3">
            <span className="text-[12px] font-medium text-[#5A6358]">
              Total invested
            </span>
            <span className="font-financial text-[13.5px] font-semibold text-[#20251F]">
              {formatInrCompact(STOCKS_CATEGORY_SUMMARY.investedValue)}
            </span>
          </div>
        </div>
      </section>

      {/* Tinted-Header Holdings Card matching Gentle Money list container */}
      <section
        aria-labelledby="stock-holdings-heading"
        className="animate-gm-rise px-4"
        style={{ animationDelay: "55ms" }}
      >
        <div className="rounded-[20px] border border-[#E6ECE3] bg-gradient-to-b from-[#EAF2E6]/75 via-[#F3F6F1] to-[#F7F8F5] p-1.5">
          <div className="flex items-center justify-between px-3 py-2">
            <h2
              id="stock-holdings-heading"
              className="text-[12.5px] font-semibold text-[#2E6A40]"
            >
              Holdings ({STOCK_HOLDINGS.length})
            </h2>
            <span className="text-[11px] font-medium text-[#6C756B]">
              Invested / Current
            </span>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-[#E9ECE6] bg-white shadow-[0_1px_4px_rgba(32,37,31,0.03)]">
            <ul className="divide-y divide-[#F0F3ED]">
              {STOCK_HOLDINGS.map((holding) => {
                const isTcs = holding.id === "tcs"
                const isExpanded = !isTcs && expandedId === holding.id

                return (
                  <li key={holding.id}>
                    <button
                      type="button"
                      onClick={() => handleHoldingClick(holding)}
                      aria-expanded={isTcs ? undefined : isExpanded}
                      className="group focus-visible:outline-inset flex w-full items-center gap-3 px-4 py-3.5 text-left transition-all hover:bg-[#FAFBF8] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.99] active:bg-[#F3F6F0]"
                    >
                      <StockBrandIcon
                        symbol={holding.symbol}
                        monogram={holding.monogram}
                      />

                      <div className="min-w-0 flex-1">
                        <span className="block truncate text-[14.5px] font-semibold tracking-[-0.01em] text-[#20251F]">
                          {holding.symbol}
                        </span>
                        <p className="font-financial mt-0.5 truncate text-[12px] text-[#777E77]">
                          Invested {formatInrCompact(holding.investedValue)}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-financial text-[14.5px] font-semibold text-[#20251F]">
                          {formatInrCompact(holding.currentValue)}
                        </p>
                        <p className="font-financial mt-0.5 text-[11.5px] font-medium text-[#2E6A40]">
                          +{formatInrCompact(holding.gain)} (+
                          {holding.returnPct.toFixed(1).replace(/\.0$/, "")}%)
                        </p>
                      </div>

                      <ChevronRight
                        className={cn(
                          "size-4 shrink-0 text-[#C5CBC1] transition-transform duration-200",
                          isTcs && "text-[#315B37] group-hover:translate-x-0.5",
                          isExpanded && "rotate-90 text-[#20251F]"
                        )}
                        strokeWidth={1.8}
                      />
                    </button>

                    {/* Smooth CSS grid accordion for secondary holdings */}
                    {!isTcs && (
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows] duration-200 ease-out",
                          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-[#F0F3ED] bg-[#FAFBF8] px-4 py-3 text-[12px]">
                            <div className="font-financial flex items-center justify-between text-[#777E77]">
                              <span>
                                {holding.shares} shares · Avg{" "}
                                {formatInrCompact(holding.avgBuyPrice)}
                              </span>
                              <span className="font-medium text-[#20251F]">
                                LTP {formatInrCompact(holding.currentPrice)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

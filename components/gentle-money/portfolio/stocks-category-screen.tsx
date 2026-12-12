"use client"

import * as React from "react"
import { BellRinging, CaretDown, CaretRight } from "@phosphor-icons/react"

import { StockBrandIcon } from "@/components/gentle-money/icons"
import {
  formatInrCompact,
  STOCK_HOLDINGS,
  STOCKS_CATEGORY_SUMMARY,
  type PortfolioHoldingId,
  type PortfolioStockHolding,
  type SavedPriceAlert,
} from "@/lib/portfolio-data"
import {
  GainLine,
  Money,
  ScreenBar,
  Sheet,
} from "@/components/gentle-money/gentle-parts"
import { cn } from "@/lib/utils"

interface StocksCategoryScreenProps {
  onBack: () => void
  onSelectTcs: () => void
  expandedId: PortfolioHoldingId | null
  onExpand: (id: PortfolioHoldingId | null) => void
  savedAlert: SavedPriceAlert | null
  showIosChrome?: boolean
  transitionClass?: string
}

export function StocksCategoryScreen({
  onBack,
  onSelectTcs,
  expandedId,
  onExpand,
  savedAlert,
  showIosChrome = false,
  transitionClass = "animate-gm-push",
}: StocksCategoryScreenProps) {
  const handleHoldingClick = (holding: PortfolioStockHolding) => {
    if (holding.id === "tcs") {
      onSelectTcs()
      return
    }
    onExpand(expandedId === holding.id ? null : holding.id)
  }

  return (
    <div
      className={cn("flex min-h-full flex-col bg-[#13261A]", transitionClass)}
    >
      <ScreenBar
        title="Stocks"
        onBack={onBack}
        backLabel="Back to Portfolio Overview"
        showIosChrome={showIosChrome}
      />

      <section aria-label="Stocks value" className="px-4 pt-4 pb-7 text-white">
        <p className="text-[14px] text-[#A3B5A4]">Current value</p>
        <p className="mt-1 -ml-[3px] text-[46px] leading-[1.08] font-medium tracking-[-0.045em]">
          <Money value={STOCKS_CATEGORY_SUMMARY.currentValue} />
        </p>
        <div className="mt-2">
          <GainLine
            gain={formatInrCompact(STOCKS_CATEGORY_SUMMARY.totalGain)}
            percent={`${STOCKS_CATEGORY_SUMMARY.returnPct.toFixed(1)}%`}
            note={`on ${formatInrCompact(STOCKS_CATEGORY_SUMMARY.investedValue)} invested`}
          />
        </div>
      </section>

      <Sheet className="pb-32">
        <div className="flex items-baseline justify-between">
          <h1 className="text-[19px] font-medium tracking-[-0.015em]">
            {STOCK_HOLDINGS.length} holdings
          </h1>
          <span className="text-[13px] text-[#5F675C]">Current value</span>
        </div>
        <ul className="-mx-2 mt-2.5">
          {STOCK_HOLDINGS.map((holding) => {
            const isTcs = holding.id === "tcs"
            const isExpanded = !isTcs && expandedId === holding.id

            return (
              <li key={holding.id}>
                <button
                  type="button"
                  onClick={() => handleHoldingClick(holding)}
                  aria-expanded={isTcs ? undefined : isExpanded}
                  className="group focus-visible:outline-inset flex w-full items-center gap-3 rounded-[16px] px-2 py-3.5 text-left transition-all hover:bg-[#F9FAF7] focus-visible:outline-2 focus-visible:outline-[#A9C088] active:scale-[0.99] active:bg-[#F4F6F1]"
                >
                  <StockBrandIcon
                    symbol={holding.symbol}
                    monogram={holding.monogram}
                    className="size-11"
                  />

                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-[15.5px] font-medium tracking-[-0.01em] text-[#141A13]">
                      {holding.symbol}
                    </span>
                    <p className="font-financial mt-0.5 truncate text-[13px] text-[#5F675C]">
                      Invested {formatInrCompact(holding.investedValue)}
                    </p>
                    {isTcs && savedAlert && (
                      <p className="font-financial mt-1 flex items-center gap-1 text-[12.5px] font-medium text-[#2F5D1E]">
                        <BellRinging
                          className="size-3.5"
                          weight="fill"
                          aria-hidden="true"
                        />
                        Alert at {formatInrCompact(savedAlert.triggerPrice)}
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-financial text-[15.5px] font-medium text-[#141A13]">
                      {formatInrCompact(holding.currentValue)}
                    </p>
                    <p className="font-financial mt-0.5 text-[12.5px] text-[#198038]">
                      +{formatInrCompact(holding.gain)} (+
                      {holding.returnPct.toFixed(1).replace(/\.0$/, "")}%)
                    </p>
                  </div>

                  {/* Right opens a screen, down unfolds in place */}
                  {isTcs ? (
                    <CaretRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-[#2F5D1E] transition-transform duration-200 group-hover:translate-x-0.5"
                      weight="bold"
                    />
                  ) : (
                    <CaretDown
                      aria-hidden="true"
                      className={cn(
                        "size-3.5 shrink-0 text-[#2F5D1E] transition-transform duration-200",
                        isExpanded && "rotate-180"
                      )}
                      weight="bold"
                    />
                  )}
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
                      <div className="mx-2 mb-1.5 rounded-[12px] bg-[#F4F6F1] px-3 py-2.5 text-[13px]">
                        <div className="font-financial flex items-center justify-between text-[#5F675C]">
                          <span>
                            {holding.shares} shares · Avg{" "}
                            {formatInrCompact(holding.avgBuyPrice)}
                          </span>
                          <span className="font-medium text-[#141A13]">
                            Price {formatInrCompact(holding.currentPrice)}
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
      </Sheet>
    </div>
  )
}

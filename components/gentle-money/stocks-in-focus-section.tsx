"use client"

import * as React from "react"
import { CaretUpDown, Check } from "@phosphor-icons/react"

import { StockBrandIcon } from "@/components/gentle-money/icons"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  formatInrPrice,
  type MarketCapFilter,
  type StockFocusItem,
  type StockFocusTab,
} from "@/lib/market-data"
import { Delta } from "@/components/gentle-money/gentle-parts"
import { cn } from "@/lib/utils"

interface StocksInFocusSectionProps {
  stocks: StockFocusItem[]
  activeTab: StockFocusTab
  onTabChange: (tab: StockFocusTab) => void
  marketCap: MarketCapFilter
  onMarketCapChange: (cap: MarketCapFilter) => void
  onSelectStock: (stock: StockFocusItem) => void
}

const FOCUS_TABS: Array<{ id: StockFocusTab; label: string }> = [
  { id: "gainers", label: "Gainers" },
  { id: "losers", label: "Losers" },
  { id: "active", label: "Most Active" },
]

const CAP_OPTIONS: Array<{ id: MarketCapFilter; label: string }> = [
  { id: "large", label: "Large Cap" },
  { id: "mid", label: "Mid Cap" },
  { id: "small", label: "Small Cap" },
  { id: "all", label: "All Caps" },
]

function parseVolumeScore(volumeText: string): number {
  const num = parseFloat(volumeText.replace(/[^0-9.]/g, "")) || 0
  if (volumeText.includes("M")) return num * 1_000_000
  if (volumeText.includes("L")) return num * 100_000
  if (volumeText.includes("K")) return num * 1_000
  return num
}

export function StocksInFocusSection({
  stocks,
  activeTab,
  onTabChange,
  marketCap,
  onMarketCapChange,
  onSelectStock,
}: StocksInFocusSectionProps) {
  const activeCapLabel =
    CAP_OPTIONS.find((item) => item.id === marketCap)?.label ?? "Large Cap"

  const filteredStocks = React.useMemo(() => {
    const byCap =
      marketCap === "all"
        ? stocks
        : stocks.filter((item) => item.cap === marketCap)

    if (activeTab === "gainers") {
      return [...byCap]
        .sort((a, b) => b.changePct - a.changePct)
        .filter((s) => s.changePct >= 0 || byCap.every((x) => x.changePct < 0))
        .slice(0, 5)
    }

    if (activeTab === "losers") {
      const negatives = byCap.filter((s) => s.changePct < 0)
      const source = negatives.length > 0 ? negatives : byCap
      return [...source].sort((a, b) => a.changePct - b.changePct).slice(0, 5)
    }

    return [...byCap]
      .sort(
        (a, b) =>
          parseVolumeScore(b.volumeText) - parseVolumeScore(a.volumeText)
      )
      .slice(0, 5)
  }, [stocks, marketCap, activeTab])

  return (
    <section aria-labelledby="stocks-focus-heading" className="px-4">
      {/* Header row with non-colliding Market-Cap filter */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2
            id="stocks-focus-heading"
            className="text-[19px] font-medium tracking-[-0.015em] text-[#141A13]"
          >
            Stocks in focus
          </h2>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label={`Filter by market cap: ${activeCapLabel}`}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#F4F6F1] px-3.5 text-[13px] font-medium text-[#141A13] transition-colors hover:bg-[#EDF0E9] focus-visible:outline-2 focus-visible:outline-[#A9C088]"
            >
              <span>{activeCapLabel}</span>
              <CaretUpDown className="size-3.5 text-[#5F675C]" weight="bold" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={6}
            className="w-36 rounded-[16px] border border-[#E6E9E2] bg-white p-1.5 shadow-[0_12px_28px_-8px_rgba(10,13,18,0.12)] ring-0"
          >
            {CAP_OPTIONS.map((option) => {
              const selected = option.id === marketCap
              return (
                <DropdownMenuItem
                  key={option.id}
                  onClick={() => onMarketCapChange(option.id)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-[8px] px-2.5 py-2 text-[12.5px] font-medium focus:bg-[#EDF0E9] focus:text-[#141A13]",
                    selected ? "bg-[#EAF1E4] text-[#2F5D1E]" : "text-[#141A13]"
                  )}
                >
                  <span>{option.label}</span>
                  {selected && (
                    <Check className="size-3.5 text-[#2F5D1E]" weight="bold" />
                  )}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Airy pill filter bar inspired by reference without clipping */}
      <div
        role="tablist"
        aria-label="Stock discovery category"
        className="mb-2 flex items-center gap-1.5"
      >
        {FOCUS_TABS.map((tab) => {
          const isActive = tab.id === activeTab
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "h-9 rounded-full px-4 text-[13.5px] transition-all focus-visible:outline-2 focus-visible:outline-[#A9C088]",
                isActive
                  ? "bg-[#13261A] font-medium text-white"
                  : "bg-[#F4F6F1] font-medium text-[#5F675C] hover:text-[#141A13]"
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div>
        {filteredStocks.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-[13px] font-medium text-[#141A13]">
              No matching stocks in this snapshot
            </p>
            <p className="mt-1 text-[12px] text-[#5F675C]">
              Try switching to All Caps or another session date.
            </p>
          </div>
        ) : (
          <ul key={`${activeTab}-${marketCap}`} className="-mx-2">
            {filteredStocks.map((stock, index) => {
              return (
                <li
                  key={stock.symbol}
                  className="animate-gm-rise"
                  style={{ animationDelay: `${index * 24}ms` }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectStock(stock)}
                    className="focus-visible:outline-inset flex w-full items-center gap-3 rounded-[16px] px-2 py-2.5 text-left transition-colors hover:bg-[#F9FAF7] focus-visible:outline-2 focus-visible:outline-[#A9C088] active:bg-[#F4F6F1]"
                  >
                    <StockBrandIcon
                      symbol={stock.symbol}
                      monogram={stock.monogram}
                    />

                    {/* Ticker & company name */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-[15px] font-medium tracking-[-0.01em] text-[#141A13]">
                          {stock.symbol}
                        </span>
                        {activeTab === "active" && (
                          <span className="font-financial shrink-0 rounded-md bg-[#F4F6F1] px-1.5 py-0.5 text-[10px] font-medium text-[#5F675C]">
                            {stock.volumeText}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-[13px] text-[#5F675C]">
                        {stock.company}
                      </p>
                    </div>

                    {/* Price & muted percentage badge */}
                    <div className="shrink-0 text-right">
                      <div className="font-financial text-[15px] font-medium text-[#141A13]">
                        {formatInrPrice(stock.price)}
                      </div>
                      <Delta value={stock.changePct} className="mt-0.5" />
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

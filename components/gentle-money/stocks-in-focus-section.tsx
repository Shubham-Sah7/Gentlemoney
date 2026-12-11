"use client"

import * as React from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronsUpDown,
} from "lucide-react"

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
            className="text-[18px] leading-snug font-semibold tracking-[-0.02em] text-[#20251F]"
          >
            Stocks in Focus
          </h2>
          <p className="mt-0.5 text-[12px] text-[#777E77]">
            Browse stocks by market cap
          </p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label={`Filter by market cap: ${activeCapLabel}`}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#E9ECE6] bg-white px-3.5 text-[12px] font-medium text-[#20251F] shadow-[0_1px_4px_rgba(32,37,31,0.03)] transition-colors hover:border-[#D4DDD0] hover:bg-[#FAFBF8] focus-visible:outline-2 focus-visible:outline-[#91AD83]"
            >
              <span>{activeCapLabel}</span>
              <ChevronsUpDown
                className="size-3.5 text-[#777E77]"
                strokeWidth={1.65}
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={6}
            className="w-36 rounded-2xl border border-[#E9ECE6] bg-white p-1.5 shadow-[0_12px_28px_-8px_rgba(32,37,31,0.12)] ring-0"
          >
            {CAP_OPTIONS.map((option) => {
              const selected = option.id === marketCap
              return (
                <DropdownMenuItem
                  key={option.id}
                  onClick={() => onMarketCapChange(option.id)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-[12.5px] font-medium focus:bg-[#EFF2EC] focus:text-[#20251F]",
                    selected ? "bg-[#EDF3EB] text-[#315B37]" : "text-[#20251F]"
                  )}
                >
                  <span>{option.label}</span>
                  {selected && (
                    <Check
                      className="size-3.5 text-[#315B37]"
                      strokeWidth={2}
                    />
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
        className="mb-3 flex items-center gap-2"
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
                "rounded-full border px-4 py-1.5 text-[12.5px] transition-all focus-visible:outline-2 focus-visible:outline-[#91AD83]",
                isActive
                  ? "border-[#315B37] bg-[#315B37] font-semibold text-white shadow-[0_2px_6px_-2px_rgba(49,91,55,0.35)]"
                  : "border-[#E9ECE6] bg-white font-medium text-[#777E77] hover:border-[#D4DDD0] hover:text-[#20251F]"
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tinted-Header Stock Discovery Card matching Top Gainers visual rhythm */}
      <div
        className={cn(
          "rounded-[20px] border p-1.5 transition-colors duration-200",
          activeTab === "losers"
            ? "border-[#EFE3E3] bg-gradient-to-b from-[#F7E8E8]/80 via-[#F8F3F3] to-[#F7F6F5]"
            : activeTab === "active"
              ? "border-[#E6EAE3] bg-gradient-to-b from-[#EEF1EC]/85 via-[#F4F6F3] to-[#F7F8F5]"
              : "border-[#E6ECE3] bg-gradient-to-b from-[#EAF2E6]/80 via-[#F3F6F1] to-[#F7F8F5]"
        )}
      >
        <div className="flex items-center justify-center gap-1.5 py-2">
          {activeTab === "gainers" && (
            <>
              <span aria-hidden="true" className="text-[8.5px] text-[#2E6A40]">
                ▲
              </span>
              <span className="text-[12px] font-semibold text-[#2E6A40]">
                Top Gainers · {activeCapLabel}
              </span>
            </>
          )}
          {activeTab === "losers" && (
            <>
              <span aria-hidden="true" className="text-[8.5px] text-[#B24644]">
                ▼
              </span>
              <span className="text-[12px] font-semibold text-[#B24644]">
                Top Losers · {activeCapLabel}
              </span>
            </>
          )}
          {activeTab === "active" && (
            <span className="text-[12px] font-semibold text-[#20251F]">
              Most Active · {activeCapLabel}
            </span>
          )}
        </div>

        <div className="overflow-hidden rounded-[16px] border border-[#E9ECE6] bg-white shadow-[0_1px_4px_rgba(32,37,31,0.03)]">
          {filteredStocks.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-[13px] font-medium text-[#20251F]">
                No matching stocks in this snapshot
              </p>
              <p className="mt-1 text-[12px] text-[#777E77]">
                Try switching to All Caps or another session date.
              </p>
            </div>
          ) : (
            <ul
              key={`${activeTab}-${marketCap}`}
              className="divide-y divide-[#F0F3ED]"
            >
              {filteredStocks.map((stock, index) => {
                const isPositive = stock.changePct >= 0
                const sign = isPositive ? "+" : ""

                return (
                  <li
                    key={stock.symbol}
                    className="animate-gm-rise"
                    style={{ animationDelay: `${index * 24}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectStock(stock)}
                      className="focus-visible:outline-inset flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#FAFBF8] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:bg-[#F3F6F0]"
                    >
                      <StockBrandIcon
                        symbol={stock.symbol}
                        monogram={stock.monogram}
                      />

                      {/* Ticker & company name */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[14px] font-semibold tracking-[-0.01em] text-[#20251F]">
                            {stock.symbol}
                          </span>
                          {activeTab === "active" && (
                            <span className="font-financial shrink-0 rounded-md bg-[#F3F5F0] px-1.5 py-0.5 text-[10px] font-medium text-[#777E77]">
                              {stock.volumeText}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-[12px] text-[#777E77]">
                          {stock.company}
                        </p>
                      </div>

                      {/* Price & muted percentage badge */}
                      <div className="shrink-0 text-right">
                        <div className="font-financial text-[14px] font-semibold text-[#20251F]">
                          {formatInrPrice(stock.price)}
                        </div>
                        <div className="mt-1 flex justify-end">
                          <span
                            className={cn(
                              "font-financial inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-medium",
                              isPositive
                                ? "bg-[#EBF4ED] text-[#2E6A40]"
                                : "bg-[#FBEFEF] text-[#B24644]"
                            )}
                          >
                            {isPositive ? (
                              <ArrowUpRight
                                className="size-3"
                                strokeWidth={2}
                              />
                            ) : (
                              <ArrowDownRight
                                className="size-3"
                                strokeWidth={2}
                              />
                            )}
                            {sign}
                            {stock.changePct.toFixed(2)}%
                          </span>
                        </div>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

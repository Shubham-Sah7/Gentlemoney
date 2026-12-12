"use client"

import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import {
  CategoryIcon,
  GentleMoneyLogo,
  StockBrandIcon,
} from "@/components/gentle-money/icons"
import { GainLine, Money, Sheet } from "@/components/gentle-money/gentle-parts"
import { AllocationRuler } from "@/components/gentle-money/portfolio/allocation-ruler"
import {
  ProfileAvatar,
  ProfilePhotoControls,
} from "@/components/gentle-money/profile-avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  formatInrCompact,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_OVERVIEW_SUMMARY,
  STOCK_HOLDINGS,
  type PortfolioAssetCategoryId,
  type PortfolioCategoryAllocation,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface PortfolioOverviewScreenProps {
  onSelectStocks: () => void
  selected: PortfolioAssetCategoryId | null
  onSelect: (id: PortfolioAssetCategoryId | null) => void
  showIosChrome?: boolean
  transitionClass?: string
  revealKey?: number
}

const SHARE_DOTS = 16

function ShareDots({ category }: { category: PortfolioCategoryAllocation }) {
  const filled = Math.max(1, Math.round((category.sharePct / 100) * SHARE_DOTS))
  return (
    <div className="flex items-center gap-[3px]" aria-hidden="true">
      {Array.from({ length: SHARE_DOTS }, (_, i) => (
        <span
          key={i}
          className="h-[6px] flex-1 rounded-full"
          style={{
            backgroundColor: i < filled ? category.barColor : "#DEE3D9",
          }}
        />
      ))}
    </div>
  )
}

function CategoryGain({ category }: { category: PortfolioCategoryAllocation }) {
  if (category.gain === 0) {
    return (
      <p className="font-financial text-[12.5px] text-[#5F675C]">No change</p>
    )
  }
  return (
    <p className="font-financial text-[12.5px] text-[#198038]">
      +{formatInrCompact(category.gain)} (+{category.returnPct.toFixed(1)}%)
    </p>
  )
}

function CategoryFigures({
  category,
}: {
  category: PortfolioCategoryAllocation
}) {
  return (
    <>
      <CategoryGain category={category} />
      <p className="font-financial mt-0.5 text-[12.5px] text-[#5F675C]">
        Invested {formatInrCompact(category.investedValue)}
      </p>
    </>
  )
}

export function PortfolioOverviewScreen({
  onSelectStocks,
  selected,
  onSelect,
  showIosChrome = false,
  transitionClass = "animate-gm-panel-in",
  revealKey = 0,
}: PortfolioOverviewScreenProps) {
  const active = PORTFOLIO_CATEGORIES.find((c) => c.id === selected)
  const shown = active
    ? {
        label: `${active.name}, current value`,
        value: active.currentValue,
        gain: active.gain,
        pct: active.returnPct,
        invested: active.investedValue,
      }
    : {
        label: "Total current value",
        value: PORTFOLIO_OVERVIEW_SUMMARY.currentValue,
        gain: PORTFOLIO_OVERVIEW_SUMMARY.totalGain,
        pct: PORTFOLIO_OVERVIEW_SUMMARY.overallReturnPct,
        invested: PORTFOLIO_OVERVIEW_SUMMARY.investedValue,
      }

  const [stocks, ...others] = PORTFOLIO_CATEGORIES
  const mark = (id: PortfolioAssetCategoryId) =>
    selected === id && "ring-2 ring-[#13261A]"

  return (
    <div
      className={cn("flex min-h-full flex-col bg-[#13261A]", transitionClass)}
    >
      <div
        className={cn(
          "sticky top-0 z-20 flex items-center justify-between bg-[#13261A] px-4 pb-2.5 text-white",
          showIosChrome ? "pt-[54px]" : "pt-3"
        )}
      >
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">
          Portfolio
        </h1>
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label="Profile account and photo options"
              className="-m-0.5 flex rounded-full p-0.5 transition-transform focus-visible:outline-2 focus-visible:outline-[#93D68F] active:scale-[0.95]"
            >
              <ProfileAvatar size="lg" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            sideOffset={8}
            className="w-60 rounded-[16px] border border-[#E6E9E2] bg-white p-3 shadow-[0_12px_30px_-8px_rgba(10,13,18,0.12)] ring-0"
          >
            <div className="flex items-center gap-2.5 pb-1">
              <ProfileAvatar size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-[#141A13]">
                  Shubham Sah
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-[#5F675C]">
                  <GentleMoneyLogo size={13} />
                  <span>Track. Learn. Grow.</span>
                </p>
              </div>
            </div>
            <div className="mt-2.5">
              <ProfilePhotoControls />
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Balance + allocation ruler */}
      <section
        aria-label="Portfolio value"
        className="px-4 pt-5 pb-7 text-white"
      >
        <div aria-live="polite">
          <p className="text-[14px] text-[#A3B5A4]">{shown.label}</p>
          <p className="mt-1 -ml-[3px] text-[50px] leading-[1.08] font-medium tracking-[-0.045em]">
            <Money value={shown.value} />
          </p>
          <div className="mt-2">
            <GainLine
              gain={formatInrCompact(shown.gain)}
              percent={`${shown.pct.toFixed(1)}%`}
              flat={shown.gain === 0}
              note={`on ${formatInrCompact(shown.invested)} invested`}
            />
          </div>
        </div>

        <div className="mt-6">
          <AllocationRuler
            key={revealKey}
            selected={selected}
            onSelect={onSelect}
          />
          <div className="mt-1.5 flex h-11 items-center justify-between text-[13px] text-[#A3B5A4]">
            {active ? (
              <>
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full"
                    style={{ backgroundColor: active.barColor }}
                  />
                  {active.sharePct.toFixed(1)}% of your portfolio
                </span>
                <button
                  type="button"
                  onClick={() => onSelect(null)}
                  className="h-11 rounded-full bg-white/10 px-4 text-white transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-[#93D68F]"
                >
                  Show total
                </button>
              </>
            ) : (
              <span>Drag to see each asset</span>
            )}
          </div>
        </div>
      </section>

      <Sheet className="pb-32">
        <h2 className="text-[19px] font-medium tracking-[-0.015em]">
          What you own
        </h2>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          {/* Stocks leads: half the money, and the only one that opens */}
          <button
            type="button"
            onClick={onSelectStocks}
            className={cn(
              "group col-span-2 rounded-[24px] bg-[#F4F6F1] p-4 text-left transition-[box-shadow,background-color] duration-200 hover:bg-[#EDF0E9] focus-visible:outline-2 focus-visible:outline-[#2F5D1E]",
              mark("stocks")
            )}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5 text-[15px] font-medium">
                <CategoryIcon category="stocks" className="size-9" />
                Stocks
              </span>
              <span className="flex items-center gap-1">
                {STOCK_HOLDINGS.map((h) => (
                  <StockBrandIcon
                    key={h.id}
                    symbol={h.symbol}
                    monogram={h.monogram}
                    className="size-8 rounded-[10px]"
                  />
                ))}
              </span>
            </div>

            <div className="mt-5 flex items-end justify-between gap-3">
              <div>
                <p className="mb-1.5 text-[12.5px] text-[#5F675C]">
                  Current value
                </p>
                <p className="mb-1 text-[30px] leading-none font-medium tracking-[-0.035em]">
                  {formatInrCompact(stocks.currentValue)}
                </p>
                <CategoryFigures category={stocks} />
              </div>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#13261A] text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="size-[18px]" weight="bold" />
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1">
                <ShareDots category={stocks} />
              </div>
              <span className="font-financial text-[12.5px] text-[#5F675C]">
                {stocks.sharePct.toFixed(1)}%
              </span>
            </div>
          </button>

          {others.map((cat) => {
            const isWide = cat.id === "gold"
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selected === cat.id}
                aria-label={`Show ${cat.name} in the balance`}
                onClick={() => onSelect(selected === cat.id ? null : cat.id)}
                className={cn(
                  "rounded-[24px] bg-[#F4F6F1] p-4 text-left transition-[box-shadow,background-color] duration-200 hover:bg-[#EDF0E9] focus-visible:outline-2 focus-visible:outline-[#2F5D1E]",
                  isWide && "col-span-2 flex items-center gap-3",
                  mark(cat.id)
                )}
              >
                {isWide ? (
                  <>
                    <CategoryIcon category={cat.id} className="size-9" />
                    <span className="flex-1">
                      <span className="block text-[15px] font-medium">
                        {cat.name}
                      </span>
                      <span className="font-financial text-[12.5px] text-[#5F675C]">
                        {cat.sharePct.toFixed(1)}%
                        <br />
                        Invested {formatInrCompact(cat.investedValue)}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="block text-[12.5px] text-[#5F675C]">
                        Current value
                      </span>
                      <span className="block text-[19px] font-medium tracking-[-0.025em]">
                        {formatInrCompact(cat.currentValue)}
                      </span>
                      <CategoryGain category={cat} />
                    </span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center justify-between">
                      <CategoryIcon category={cat.id} className="size-9" />
                      <span className="font-financial text-[12.5px] text-[#5F675C]">
                        {cat.sharePct.toFixed(1)}%
                      </span>
                    </span>
                    <p className="mt-3.5 text-[15px] font-medium">{cat.name}</p>
                    <p className="mt-1.5 text-[12.5px] text-[#5F675C]">
                      Current value
                    </p>
                    <p className="mt-0.5 mb-1 text-[22px] leading-tight font-medium tracking-[-0.03em]">
                      {formatInrCompact(cat.currentValue)}
                    </p>
                    <CategoryFigures category={cat} />
                    <div className="mt-3.5">
                      <ShareDots category={cat} />
                    </div>
                  </>
                )}
              </button>
            )
          })}
        </div>
        <p className="mt-5 text-center text-[12px] text-[#5F675C]">
          Sample figures, not live prices.
        </p>
      </Sheet>
    </div>
  )
}

"use client"

import * as React from "react"
import { ArrowLeft, ChevronRight } from "lucide-react"

import { CategoryIcon, GentleMoneyLogo } from "@/components/gentle-money/icons"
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
  type PortfolioAssetCategoryId,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface PortfolioOverviewScreenProps {
  onSelectStocks: () => void
  onOpenMarket: () => void
  showIosChrome?: boolean
  transitionClass?: string
}

function PortfolioDonutVisual({
  activeId,
  onHover,
}: {
  activeId: PortfolioAssetCategoryId | null
  onHover: (id: PortfolioAssetCategoryId | null) => void
}) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const size = 104
  const stroke = 9.5
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const gap = 2.5

  const dialTicks = React.useMemo(() => {
    return Array.from({ length: 24 }, (_, idx) => {
      const angle = (idx / 24) * Math.PI * 2
      const isMajor = idx % 6 === 0
      const rOuter = 50.5
      const rInner = isMajor ? 46.5 : 48
      return {
        x1: (size / 2 + Math.cos(angle) * rInner).toFixed(2),
        y1: (size / 2 + Math.sin(angle) * rInner).toFixed(2),
        x2: (size / 2 + Math.cos(angle) * rOuter).toFixed(2),
        y2: (size / 2 + Math.sin(angle) * rOuter).toFixed(2),
        isMajor,
      }
    })
  }, [])

  const segments = React.useMemo(() => {
    return PORTFOLIO_CATEGORIES.map((cat, index) => {
      const priorShare = PORTFOLIO_CATEGORIES.slice(0, index).reduce(
        (sum, item) => sum + item.sharePct,
        0
      )
      const offset = (priorShare / 100) * circumference
      const length = Math.max(0, (cat.sharePct / 100) * circumference - gap)
      return {
        ...cat,
        targetDashArray: `${length} ${circumference - length}`,
        dashOffset: -offset,
      }
    })
  }, [circumference])

  const highlighted = activeId
    ? PORTFOLIO_CATEGORIES.find((c) => c.id === activeId)
    : null

  return (
    <div className="flex items-center gap-3.5">
      <div className="relative size-[104px] shrink-0">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="size-full -rotate-90"
          role="img"
          aria-label="Portfolio asset allocation donut chart"
        >
          {/* Precision radial calibration ticks inspired by minimalist watch dials */}
          <g aria-hidden="true">
            {dialTicks.map((t, idx) => (
              <line
                key={idx}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.isMajor ? "#9CAF96" : "#DCE5D9"}
                strokeWidth={t.isMajor ? 1.25 : 0.9}
                strokeLinecap="round"
              />
            ))}
          </g>

          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#EEF2EB"
            strokeWidth={stroke}
          />
          {segments.map((seg, idx) => {
            const dimmed = activeId !== null && activeId !== seg.id
            return (
              <circle
                key={seg.id}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.barColor}
                strokeWidth={activeId === seg.id ? stroke + 2.5 : stroke}
                strokeDasharray={
                  mounted ? seg.targetDashArray : `0 ${circumference}`
                }
                strokeDashoffset={seg.dashOffset}
                strokeLinecap="round"
                opacity={dimmed ? 0.32 : 1}
                className="cursor-pointer"
                onMouseEnter={() => onHover(seg.id)}
                onMouseLeave={() => onHover(null)}
                onClick={() => onHover(activeId === seg.id ? null : seg.id)}
                style={{
                  transition: `stroke-dasharray 560ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 45}ms, stroke-width 180ms ease, opacity 180ms ease`,
                }}
              />
            )
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-financial text-[12px] font-semibold text-[#20251F] transition-all">
            {highlighted ? `${highlighted.sharePct.toFixed(1)}%` : "100%"}
          </span>
          <span className="text-[9.5px] font-medium text-[#777E77]">
            {highlighted ? highlighted.name.split(" ")[0] : "4 assets"}
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        {PORTFOLIO_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onMouseEnter={() => onHover(cat.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(cat.id)}
            onBlur={() => onHover(null)}
            onClick={() => onHover(activeId === cat.id ? null : cat.id)}
            className={cn(
              "flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1 text-left text-[12px] transition-colors",
              activeId === cat.id ? "bg-[#F0F4EC]" : "hover:bg-[#F7F8F5]"
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full transition-transform duration-150"
                style={{
                  backgroundColor: cat.barColor,
                  transform: activeId === cat.id ? "scale(1.25)" : "scale(1)",
                }}
              />
              <span className="truncate text-[#777E77]">{cat.name}</span>
            </span>
            <span className="font-financial shrink-0 font-semibold text-[#20251F]">
              {formatInrCompact(cat.currentValue)}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function PortfolioOverviewScreen({
  onSelectStocks,
  onOpenMarket,
  showIosChrome = false,
  transitionClass = "animate-gm-panel-in",
}: PortfolioOverviewScreenProps) {
  const [hoveredCategory, setHoveredCategory] =
    React.useState<PortfolioAssetCategoryId | null>(null)

  return (
    <div className={cn("flex flex-col bg-[#F7F8F5] pb-32", transitionClass)}>
      {/* Clean header + Frosted Botanical Hero Valuation Card */}
      <section
        aria-labelledby="portfolio-total-heading"
        className={cn("px-4 pb-4", showIosChrome ? "pt-[52px]" : "pt-3")}
      >
        <div className="relative flex items-center justify-between">
          <button
            type="button"
            onClick={onOpenMarket}
            aria-label="Back to Market Home"
            className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[#E9ECE6] bg-white pr-3 pl-2.5 text-[12px] font-medium text-[#20251F] shadow-[0_1px_3px_rgba(32,37,31,0.04)] transition-all hover:bg-[#FAFBF8] active:scale-[0.96]"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.85} />
            <span>Market</span>
          </button>

          <div className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#20251F] px-3 py-1.5 text-white shadow-[0_2px_10px_rgba(32,37,31,0.14)] select-none">
            <GentleMoneyLogo size={13} className="text-[#9EC490]" />
            <span className="font-display text-[12px] leading-none font-semibold tracking-[-0.015em]">
              Portfolio
            </span>
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label="Profile account and photo options"
                className="rounded-full transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.95]"
              >
                <ProfileAvatar size="sm" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              sideOffset={8}
              className="w-60 rounded-[15px] border border-[#E9ECE6] bg-white p-3 shadow-[0_12px_30px_-8px_rgba(32,37,31,0.12)] ring-0"
            >
              <div className="flex items-center gap-2.5 border-b border-[#EFF2EC] pb-2.5">
                <ProfileAvatar size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#20251F]">
                    Shubham Sah
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-[#777E77]">
                    <GentleMoneyLogo size={13} />
                    <span>Gentle Money · Track. Learn. Grow.</span>
                  </p>
                </div>
              </div>
              <div className="mt-2.5">
                <ProfilePhotoControls />
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Luminous Botanical Hero Valuation Card inspired by gentle.money */}
        <div className="animate-gm-rise relative mt-4">
          <div
            aria-hidden="true"
            className="absolute inset-y-3 -right-1.5 left-8 rounded-[20px] border border-[#E5EAE1] bg-[#EDF2EA]/70"
          />
          <div className="relative overflow-hidden rounded-[20px] border border-[#E3EAE0] bg-[radial-gradient(ellipse_90%_65%_at_75%_108%,rgba(145,173,131,0.34),rgba(235,244,237,0.22)_52%,rgba(255,255,255,1)_84%)] p-5 shadow-[0_8px_24px_-12px_rgba(49,91,55,0.12)]">
            <p
              id="portfolio-total-heading"
              className="text-[12.5px] font-medium text-[#4A5249]"
            >
              Current portfolio value
            </p>

            <p className="mt-2 flex items-start leading-none">
              <span className="mt-1 mr-1 font-display text-[19px] font-medium text-[#35633A]/75">
                ₹
              </span>
              <span className="font-financial font-display text-[38px] font-medium tracking-[-0.035em] text-[#35633A]">
                {formatInrCompact(
                  PORTFOLIO_OVERVIEW_SUMMARY.currentValue
                ).replace("₹", "")}
              </span>
              <span className="font-financial mt-1 ml-0.5 font-display text-[18px] font-normal text-[#35633A]/75">
                .00
              </span>
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              <span className="font-financial inline-flex items-center gap-1 rounded-full border border-[#E6ECE3] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#2E6A40] shadow-[0_1px_2px_rgba(32,37,31,0.03)]">
                <span aria-hidden="true" className="text-[8.5px]">
                  ▲
                </span>
                +{formatInrCompact(PORTFOLIO_OVERVIEW_SUMMARY.totalGain)}
              </span>
              <span className="font-financial inline-flex items-center gap-1 rounded-full border border-[#E6ECE3] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#2E6A40] shadow-[0_1px_2px_rgba(32,37,31,0.03)]">
                <span aria-hidden="true" className="text-[8.5px]">
                  ▲
                </span>
                +{PORTFOLIO_OVERVIEW_SUMMARY.overallReturnPct.toFixed(1)}%
                overall
              </span>
            </div>

            {/* Proportional 4-asset allocation micro bar */}
            <div className="mt-4">
              <div
                aria-hidden="true"
                className="flex h-1.5 w-full gap-0.5 overflow-hidden rounded-full"
              >
                {PORTFOLIO_CATEGORIES.map((cat) => (
                  <span
                    key={cat.id}
                    className="h-full rounded-full"
                    style={{
                      width: `${cat.sharePct}%`,
                      backgroundColor: cat.barColor,
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#E2EAE0]/80 pt-2.5">
                <span className="text-[12px] font-medium text-[#5A6358]">
                  Total invested value
                </span>
                <span className="font-financial text-[13.5px] font-semibold text-[#20251F]">
                  {formatInrCompact(PORTFOLIO_OVERVIEW_SUMMARY.investedValue)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-4 px-4">
        {/* Clean Distribution Card */}
        <section
          aria-label="Portfolio distribution"
          className="animate-gm-rise rounded-[17px] border border-[#E9ECE6] bg-white p-4"
          style={{ animationDelay: "50ms" }}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[13px] font-semibold text-[#20251F]">
              Portfolio distribution
            </span>
            <div className="flex -space-x-1">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <span
                  key={cat.id}
                  aria-hidden="true"
                  className="size-2.5 rounded-full ring-1 ring-white"
                  style={{ backgroundColor: cat.barColor }}
                />
              ))}
            </div>
          </div>

          <PortfolioDonutVisual
            activeId={hoveredCategory}
            onHover={setHoveredCategory}
          />
        </section>

        {/* Tinted-Header Group Card matching Gentle Money list container language */}
        <section
          aria-labelledby="category-breakdown-heading"
          className="animate-gm-rise"
          style={{ animationDelay: "95ms" }}
        >
          <div className="rounded-[20px] border border-[#E6ECE3] bg-gradient-to-b from-[#EAF2E6]/75 via-[#F3F6F1] to-[#F7F8F5] p-1.5">
            <div className="flex items-center justify-between px-3 py-2">
              <h2
                id="category-breakdown-heading"
                className="text-[12.5px] font-semibold text-[#2E6A40]"
              >
                Categories
              </h2>
              <span className="text-[11px] font-medium text-[#6C756B]">
                Invested vs. Current
              </span>
            </div>

            <div className="overflow-hidden rounded-[16px] border border-[#E9ECE6] bg-white shadow-[0_1px_4px_rgba(32,37,31,0.03)]">
              <ul className="divide-y divide-[#F0F3ED]">
                {PORTFOLIO_CATEGORIES.map((category) => {
                  const isStocks = category.id === "stocks"

                  const rowContent = (
                    <>
                      <CategoryIcon category={category.id} />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#20251F]">
                            {category.name}
                          </span>
                          <span className="font-financial text-[11px] text-[#777E77]">
                            · {category.sharePct.toFixed(0)}%
                          </span>
                        </div>
                        <p className="font-financial mt-0.5 truncate text-[12px] text-[#777E77]">
                          Invested {formatInrCompact(category.investedValue)}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-financial text-[14.5px] font-semibold text-[#20251F]">
                          {formatInrCompact(category.currentValue)}
                        </p>
                        <p className="font-financial mt-0.5 text-[11.5px] font-medium text-[#2E6A40]">
                          +{formatInrCompact(category.gain)} (+
                          {category.returnPct.toFixed(1)}%)
                        </p>
                      </div>

                      {isStocks && (
                        <ChevronRight
                          className="size-4 shrink-0 text-[#315B37] transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.85}
                        />
                      )}
                    </>
                  )

                  return (
                    <li key={category.id}>
                      {isStocks ? (
                        <button
                          type="button"
                          onClick={onSelectStocks}
                          className="group flex w-full items-center gap-3 px-4 py-3.5 text-left transition-all outline-none hover:bg-[#FAFBF8] focus-visible:ring-2 focus-visible:ring-[#91AD83] focus-visible:ring-inset active:scale-[0.99] active:bg-[#F3F6F0]"
                        >
                          {rowContent}
                        </button>
                      ) : (
                        <div className="flex w-full cursor-default items-center gap-3 px-4 py-3.5 text-left select-none">
                          {rowContent}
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
    </div>
  )
}

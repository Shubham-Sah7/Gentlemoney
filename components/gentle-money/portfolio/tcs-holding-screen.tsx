"use client"

import * as React from "react"
import { ArrowLeft, ArrowUpRight, ChevronRight, PencilLine } from "lucide-react"

import { PriceAlertIcon, StockBrandIcon } from "@/components/gentle-money/icons"
import {
  formatInrCompact,
  STOCK_HOLDINGS,
  TCS_PERFORMANCE_SERIES,
  type SavedPriceAlert,
  type TcsChartRange,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface TcsHoldingScreenProps {
  onBack: () => void
  onSetAlert: () => void
  onEditAlert: () => void
  savedAlert: SavedPriceAlert | null
  showIosChrome?: boolean
  transitionClass?: string
}

const CHART_RANGES: TcsChartRange[] = ["1W", "1M", "3M", "1Y"]

function TcsPerformanceChart({
  range,
  avgBuyPrice,
  alertTriggerPrice,
  onInspectPoint,
}: {
  range: TcsChartRange
  avgBuyPrice: number
  alertTriggerPrice?: number
  onInspectPoint: (pt: { label: string; price: number } | null) => void
}) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const points = TCS_PERFORMANCE_SERIES[range]
  const width = 326
  const height = 128
  const padX = 6
  const padTop = 14
  const padBottom = 20

  const values = [
    ...points.map((p) => p.price),
    avgBuyPrice,
    ...(alertTriggerPrice !== undefined ? [alertTriggerPrice] : []),
  ]
  const minVal = Math.min(...values) * 0.992
  const maxVal = Math.max(...values) * 1.006
  const span = maxVal - minVal || 1
  const innerW = width - padX * 2
  const innerH = height - padTop - padBottom

  const toY = (val: number) => padTop + (1 - (val - minVal) / span) * innerH

  const coords = points.map((pt, idx) => ({
    x:
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * innerW,
    y: toY(pt.price),
    label: pt.label,
    price: pt.price,
  }))

  let path = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i - 1] ?? coords[i]
    const p1 = coords[i]
    const p2 = coords[i + 1]
    const p3 = coords[i + 2] ?? p2
    const t = 0.2
    const cp1x = p1.x + (p2.x - p0.x) * t
    const cp1y = p1.y + (p2.y - p0.y) * t
    const cp2x = p2.x - (p3.x - p1.x) * t
    const cp2y = p2.y - (p3.y - p1.y) * t
    path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }

  const last = coords[coords.length - 1]
  const area = `${path} L ${last.x.toFixed(1)} ${(height - padBottom).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`

  const avgY = toY(avgBuyPrice)
  const alertY = alertTriggerPrice !== undefined ? toY(alertTriggerPrice) : null
  const activeCoord =
    activeIndex !== null ? (coords[activeIndex] ?? last) : last

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const relX = ((e.clientX - rect.left) / rect.width) * width
    let nearest = 0
    let bestDist = Infinity
    coords.forEach((c, idx) => {
      const dist = Math.abs(c.x - relX)
      if (dist < bestDist) {
        bestDist = dist
        nearest = idx
      }
    })
    setActiveIndex(nearest)
    onInspectPoint({
      label: coords[nearest].label,
      price: coords[nearest].price,
    })
  }

  const clearPointer = () => {
    setActiveIndex(null)
    onInspectPoint(null)
  }

  return (
    <svg
      key={range}
      viewBox={`0 0 ${width} ${height}`}
      className="w-full touch-none overflow-visible select-none"
      role="img"
      aria-label={`TCS ${range} interactive performance chart`}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={clearPointer}
    >
      <defs>
        <linearGradient id="tcs-area-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3F7D51" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#3F7D51" stopOpacity="0" />
        </linearGradient>
      </defs>

      <line
        x1={padX}
        x2={width - padX}
        y1={avgY}
        y2={avgY}
        stroke="#D4DDD0"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text
        x={padX}
        y={avgY - 4}
        fill="#777E77"
        fontSize="9.5"
        fontWeight="500"
      >
        Avg ₹4,000
      </text>

      {alertY !== null && alertTriggerPrice !== undefined && (
        <>
          <line
            x1={padX}
            x2={width - padX}
            y1={alertY}
            y2={alertY}
            stroke="#B24644"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="2.5 3"
          />
          <text
            x={width - padX}
            y={alertY + 11}
            textAnchor="end"
            fill="#B24644"
            fontSize="9.5"
            fontWeight="600"
          >
            Alert {formatInrCompact(alertTriggerPrice)}
          </text>
        </>
      )}

      <path
        d={area}
        fill="url(#tcs-area-grad)"
        className="animate-gm-area-in"
      />
      <path
        d={path}
        pathLength={1}
        fill="none"
        stroke="#315B37"
        strokeWidth="2"
        strokeLinecap="round"
        className="animate-gm-line-draw"
      />

      {/* Interactive Scrubbing Crosshair */}
      {activeIndex !== null && (
        <line
          x1={activeCoord.x}
          x2={activeCoord.x}
          y1={padTop}
          y2={height - padBottom}
          stroke="#91AD83"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
      )}

      <g className={activeIndex === null ? "animate-gm-dot-in" : undefined}>
        <circle
          cx={activeCoord.x}
          cy={activeCoord.y}
          r="5.5"
          fill="#315B37"
          fillOpacity="0.16"
          className="transition-all duration-75"
        />
        <circle
          cx={activeCoord.x}
          cy={activeCoord.y}
          r="2.9"
          fill="#315B37"
          className="transition-all duration-75"
        />
      </g>

      {coords.map((c, idx) => {
        if (
          idx !== 0 &&
          idx !== Math.floor(coords.length / 2) &&
          idx !== coords.length - 1
        ) {
          return null
        }
        return (
          <text
            key={`${c.label}-${idx}`}
            x={c.x}
            y={height - 3}
            textAnchor={
              idx === 0 ? "start" : idx === coords.length - 1 ? "end" : "middle"
            }
            fill="#777E77"
            fontSize="9.5"
          >
            {c.label}
          </text>
        )
      })}
    </svg>
  )
}

export function TcsHoldingScreen({
  onBack,
  onSetAlert,
  onEditAlert,
  savedAlert,
  showIosChrome = false,
  transitionClass = "animate-gm-push",
}: TcsHoldingScreenProps) {
  const [range, setRange] = React.useState<TcsChartRange>("3M")
  const [inspectedPoint, setInspectedPoint] = React.useState<{
    label: string
    price: number
  } | null>(null)
  const tcs = STOCK_HOLDINGS[0]

  return (
    <div className={cn("flex flex-col bg-[#F7F8F5] pb-32", transitionClass)}>
      {/* Clean header + Frosted TCS Hero Card */}
      <section
        className={cn("px-4 pb-4", showIosChrome ? "pt-[52px]" : "pt-3")}
      >
        <div className="relative flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Stocks Category"
            className="inline-flex h-8.5 items-center gap-1 rounded-full border border-[#E9ECE6] bg-white pr-3 pl-2.5 text-[12px] font-medium text-[#20251F] shadow-[0_1px_3px_rgba(32,37,31,0.04)] transition-all hover:bg-[#FAFBF8] active:scale-[0.96]"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.85} />
            <span>Stocks</span>
          </button>

          <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-[#20251F] px-3 py-1.5 font-display text-[12px] leading-none font-semibold tracking-[-0.015em] text-white shadow-[0_2px_10px_rgba(32,37,31,0.14)] select-none">
            {tcs.exchange} · Equity
          </span>

          <span className="w-16" aria-hidden="true" />
        </div>

        <div className="mt-4 overflow-hidden rounded-[20px] border border-[#E3EAE0] bg-[radial-gradient(ellipse_90%_65%_at_75%_108%,rgba(145,173,131,0.34),rgba(235,244,237,0.22)_52%,rgba(255,255,255,1)_84%)] p-4.5 shadow-[0_8px_24px_-12px_rgba(49,91,55,0.12)]">
          <div className="flex items-center gap-2.5">
            <StockBrandIcon
              symbol={tcs.symbol}
              monogram={tcs.monogram}
              className="size-10"
            />
            <div>
              <h1 className="text-[15.5px] leading-tight font-semibold tracking-[-0.015em] text-[#20251F]">
                {tcs.fullTitle}
              </h1>
              <p className="text-[11.5px] text-[#5A6358]">
                {inspectedPoint
                  ? `${inspectedPoint.label} reference`
                  : "Current market price"}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex items-baseline justify-between gap-2">
            <span className="flex items-start leading-none">
              <span className="mt-1 mr-1 font-display text-[17px] font-medium text-[#35633A]/75">
                ₹
              </span>
              <span className="font-financial font-display text-[34px] font-medium tracking-[-0.035em] text-[#35633A]">
                {formatInrCompact(
                  inspectedPoint?.price ?? tcs.currentPrice
                ).replace("₹", "")}
              </span>
              <span className="font-financial mt-1 ml-0.5 font-display text-[16px] font-normal text-[#35633A]/75">
                .00
              </span>
            </span>
            <span className="font-financial inline-flex items-center gap-1 rounded-full border border-[#E6ECE3] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#2E6A40] shadow-[0_1px_2px_rgba(32,37,31,0.03)]">
              <ArrowUpRight className="size-3.5" strokeWidth={2} />+
              {formatInrCompact(tcs.gain)} (+{tcs.returnPct.toFixed(0)}%)
            </span>
          </div>
        </div>
      </section>

      <div className="space-y-4 px-4">
        {/* Interactive Scrubbable Performance Chart */}
        <section className="animate-gm-rise rounded-[17px] border border-[#E9ECE6] bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-[#20251F]">
              {inspectedPoint
                ? `${inspectedPoint.label} · ${formatInrCompact(inspectedPoint.price)}`
                : "Performance"}
            </span>
            <div
              role="group"
              aria-label="TCS performance range"
              className="inline-flex items-center rounded-full bg-[#F4F6F2] p-0.5"
            >
              {CHART_RANGES.map((item) => {
                const active = item === range
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setRange(item)
                      setInspectedPoint(null)
                    }}
                    aria-pressed={active}
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-all active:scale-[0.95]",
                      active
                        ? "bg-white text-[#315B37] shadow-[0_1px_2px_rgba(32,37,31,0.06)]"
                        : "text-[#777E77] hover:text-[#20251F]"
                    )}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          </div>

          <TcsPerformanceChart
            range={range}
            avgBuyPrice={tcs.avgBuyPrice}
            alertTriggerPrice={savedAlert?.triggerPrice}
            onInspectPoint={setInspectedPoint}
          />
        </section>

        {/* Position Details Card */}
        <section
          className="animate-gm-rise overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white"
          style={{ animationDelay: "45ms" }}
        >
          <dl className="divide-y divide-[#F0F3ED] text-[13px]">
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-[#777E77]">Shares owned</dt>
              <dd className="font-financial font-semibold text-[#20251F]">
                {tcs.shares}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-[#777E77]">Average purchase price</dt>
              <dd className="font-financial font-semibold text-[#20251F]">
                {formatInrCompact(tcs.avgBuyPrice)}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-[#777E77]">Current market price</dt>
              <dd className="font-financial font-semibold text-[#20251F]">
                {formatInrCompact(tcs.currentPrice)}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-[#777E77]">Amount invested</dt>
              <dd className="font-financial font-semibold text-[#20251F]">
                {formatInrCompact(tcs.investedValue)}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-[#777E77]">Current value</dt>
              <dd className="font-financial font-semibold text-[#20251F]">
                {formatInrCompact(tcs.currentValue)}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-[#777E77]">Total gain</dt>
              <dd className="font-financial font-semibold text-[#2E6A40]">
                +{formatInrCompact(tcs.gain)} (+{tcs.returnPct.toFixed(0)}%)
              </dd>
            </div>
          </dl>
        </section>

        {/* Refined Price Alert Section */}
        <section
          aria-labelledby="price-alert-heading"
          className="animate-gm-rise rounded-[17px] border border-[#E9ECE6] bg-white p-4"
          style={{ animationDelay: "90ms" }}
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="price-alert-heading"
              className="text-[13px] font-semibold text-[#777E77]"
            >
              Price Alert
            </h2>
            {savedAlert && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF4ED] px-2.5 py-0.5 text-[11px] font-semibold text-[#2E6A40]">
                <span className="size-1.5 rounded-full bg-[#2E6A40]" />
                Active
              </span>
            )}
          </div>

          {!savedAlert ? (
            <div className="mt-3">
              <div className="flex items-start gap-3">
                <PriceAlertIcon active={false} />
                <div>
                  <p className="text-[14.5px] font-semibold text-[#20251F]">
                    Set a price alert
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#777E77]">
                    Get notified when TCS reaches your target price.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onSetAlert}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[14px] bg-[#315B37] px-4 text-[13.5px] font-semibold text-white transition-all hover:bg-[#284C2D] active:scale-[0.98]"
              >
                <span>Set Alert</span>
                <ChevronRight className="size-4" strokeWidth={1.9} />
              </button>
            </div>
          ) : (
            <div className="mt-3">
              <div className="flex items-start gap-3">
                <PriceAlertIcon active={true} />
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-semibold text-[#20251F]">
                    {savedAlert.dropPct}% drop · Trigger{" "}
                    <span className="font-financial text-[#315B37]">
                      {formatInrCompact(savedAlert.triggerPrice)}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[#777E77]">
                    Notify when TCS falls to{" "}
                    {formatInrCompact(savedAlert.triggerPrice)} or below
                    (reference {formatInrCompact(savedAlert.referencePrice)}).
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onEditAlert}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[14px] border border-[#DCE5D9] bg-[#F7F8F5] px-4 text-[13px] font-semibold text-[#315B37] transition-all hover:bg-[#EDF3EB] active:scale-[0.98]"
              >
                <PencilLine className="size-3.5" strokeWidth={1.85} />
                <span>Edit Alert</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

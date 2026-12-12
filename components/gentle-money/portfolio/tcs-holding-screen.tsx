"use client"

import * as React from "react"
import { CaretRight, PencilSimple } from "@phosphor-icons/react"

import { PriceAlertIcon, StockBrandIcon } from "@/components/gentle-money/icons"
import {
  formatInrCompact,
  STOCK_HOLDINGS,
  TCS_PERFORMANCE_SERIES,
  type SavedPriceAlert,
  type TcsChartRange,
} from "@/lib/portfolio-data"
import { buildSmoothPath } from "@/components/gentle-money/sparkline-chart"
import { playDialTick } from "@/lib/sound-fx"
import {
  GainLine,
  Money,
  ScreenBar,
  Sheet,
} from "@/components/gentle-money/gentle-parts"
import { cn } from "@/lib/utils"

interface TcsHoldingScreenProps {
  onBack: () => void
  range: TcsChartRange
  onRangeChange: (range: TcsChartRange) => void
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
  const { points, caption } = TCS_PERFORMANCE_SERIES[range]
  const gradientId = `tcs-area-${React.useId().replace(/:/g, "")}`
  // Full screen width; the inset keeps the first and last dates on screen
  const width = 390
  const height = 180
  const padX = 14
  const padTop = 14
  const floorY = height - 38

  // A far-off alert would flatten the price line, so it is only named in the key
  const base = [...points.map((p) => p.price), avgBuyPrice]
  const baseMin = Math.min(...base)
  const baseMax = Math.max(...base)
  const isAlertInView =
    alertTriggerPrice !== undefined &&
    alertTriggerPrice >= baseMin - (baseMax - baseMin) * 1.2
  const minVal = isAlertInView ? Math.min(baseMin, alertTriggerPrice) : baseMin
  const span = baseMax - minVal || 1
  const toY = (val: number) =>
    padTop + (1 - (val - minVal) / span) * (floorY - padTop)

  const stepX = (width - padX * 2) / (points.length - 1)
  const coords = points.map((pt, idx) => ({
    ...pt,
    x: padX + idx * stepX,
    y: toY(pt.price),
  }))

  const avgY = toY(avgBuyPrice)
  const lastIdx = coords.length - 1
  const focusedIdx = activeIndex ?? lastIdx
  const focused = coords[focusedIdx]
  const linePath = buildSmoothPath(coords)
  const areaPath = `${linePath} L ${coords[lastIdx].x} ${floorY + 8} L ${coords[0].x} ${floorY + 8} Z`
  // Wide labels at either end hug the margin instead of running off screen
  const hasWideTicks = points.length <= 5

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const relX = ((e.clientX - rect.left) / rect.width) * width
    const nearest = Math.min(
      lastIdx,
      Math.max(0, Math.round((relX - padX) / stepX))
    )
    if (nearest !== activeIndex) {
      playDialTick(
        Math.max(1, Math.round(((nearest + 1) / coords.length) * 18))
      )
    }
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
    <>
      <div className="font-financial mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[12.5px] text-[#A3B5A4]">
        <p>{caption}</p>
        <div className="flex items-center gap-4">
          <p className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-4 border-t border-dashed border-[#A3B5A4]"
            />
            Avg {formatInrCompact(avgBuyPrice)}
          </p>
          {alertTriggerPrice !== undefined && (
            <p className="flex items-center gap-1.5 text-[#FF9C94]">
              {isAlertInView && (
                <span
                  aria-hidden="true"
                  className="w-4 border-t-[1.5px] border-[#FF9C94]"
                />
              )}
              Alert {formatInrCompact(alertTriggerPrice)}
              {!isAlertInView && ", below chart"}
            </p>
          )}
        </div>
      </div>

      <svg
        key={range}
        viewBox={`0 0 ${width} ${height}`}
        className="-mx-4 block w-[calc(100%+2rem)] max-w-none touch-none select-none"
        role="img"
        aria-label={`TCS price line. ${caption}. ${points
          .map((p) => `${p.label}: ${formatInrCompact(p.price)}`)
          .join(", ")}`}
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={clearPointer}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93D68F" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#93D68F" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Average buy price */}
        <line
          x1={0}
          x2={width}
          y1={avgY}
          y2={avgY}
          stroke="#A3B5A4"
          strokeWidth="1"
          strokeDasharray="2.5 3"
        />

        {/* Alert price, solid so it differs from the dashed average */}
        {isAlertInView && (
          <line
            x1={0}
            x2={width}
            y1={toY(alertTriggerPrice)}
            y2={toY(alertTriggerPrice)}
            stroke="#FF9C94"
            strokeWidth="1.25"
          />
        )}

        {/* Same line, fill and end dot as the Market home graph */}
        <path
          d={areaPath}
          fill={`url(#${gradientId})`}
          className="animate-gm-area-in"
        />
        <path
          d={linePath}
          pathLength={1}
          fill="none"
          stroke="#93D68F"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-gm-line-draw"
        />
        {activeIndex !== null && (
          <line
            x1={focused.x}
            x2={focused.x}
            y1={focused.y}
            y2={floorY + 8}
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        )}
        <g className="animate-gm-dot-in">
          <circle
            cx={focused.x}
            cy={focused.y}
            r="7"
            fill="#93D68F"
            fillOpacity="0.25"
          />
          <circle cx={focused.x} cy={focused.y} r="3.5" fill="#FFFFFF" />
        </g>

        {/* Every point carries its own date */}
        {coords.map((pt, idx) => (
          <text
            key={`tick-${pt.label}`}
            textAnchor={
              !hasWideTicks || (idx > 0 && idx < lastIdx)
                ? "middle"
                : idx === 0
                  ? "start"
                  : "end"
            }
            fill={idx === focusedIdx ? "#FFFFFF" : "#A3B5A4"}
            fontSize="11"
            fontWeight={idx === focusedIdx ? 600 : 400}
          >
            <tspan x={pt.x} y={floorY + 21}>
              {pt.tick[0]}
            </tspan>
            <tspan x={pt.x} y={floorY + 35}>
              {pt.tick[1]}
            </tspan>
          </text>
        ))}
      </svg>
    </>
  )
}

export function TcsHoldingScreen({
  onBack,
  range,
  onRangeChange,
  onSetAlert,
  onEditAlert,
  savedAlert,
  showIosChrome = false,
  transitionClass = "animate-gm-push",
}: TcsHoldingScreenProps) {
  const [inspectedPoint, setInspectedPoint] = React.useState<{
    label: string
    price: number
  } | null>(null)
  const tcs = STOCK_HOLDINGS[0]

  const position = [
    { label: "Shares owned", value: String(tcs.shares) },
    { label: "Average buy price", value: formatInrCompact(tcs.avgBuyPrice) },
    { label: "Amount invested", value: formatInrCompact(tcs.investedValue) },
    { label: "Current value", value: formatInrCompact(tcs.currentValue) },
  ]

  return (
    <div
      className={cn("flex min-h-full flex-col bg-[#13261A]", transitionClass)}
    >
      <ScreenBar
        title={tcs.symbol}
        onBack={onBack}
        backLabel="Back to Stocks Category"
        showIosChrome={showIosChrome}
        right={<StockBrandIcon symbol={tcs.symbol} monogram={tcs.monogram} />}
      />

      <section aria-label="TCS price" className="px-4 pt-4 pb-6 text-white">
        <h1 className="text-[14px] text-[#A3B5A4]">
          {inspectedPoint
            ? `${tcs.company}, ${inspectedPoint.label}`
            : `${tcs.company} · ${tcs.exchange}`}
        </h1>
        <p className="mt-1 -ml-[3px] text-[46px] leading-[1.08] font-medium tracking-[-0.045em]">
          <Money value={inspectedPoint?.price ?? tcs.currentPrice} />
        </p>
        <div className="mt-2">
          <GainLine
            gain={formatInrCompact(tcs.gain)}
            percent={`${tcs.returnPct.toFixed(0)}%`}
            note={`on ${formatInrCompact(tcs.investedValue)} invested`}
          />
        </div>

        <div className="mt-5">
          <TcsPerformanceChart
            range={range}
            avgBuyPrice={tcs.avgBuyPrice}
            alertTriggerPrice={savedAlert?.triggerPrice}
            onInspectPoint={setInspectedPoint}
          />
        </div>

        <div
          role="group"
          aria-label="TCS performance range"
          className="mt-4 grid grid-cols-4 gap-1"
        >
          {CHART_RANGES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                onRangeChange(item)
                setInspectedPoint(null)
              }}
              aria-pressed={item === range}
              className={cn(
                "h-11 rounded-full text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#93D68F]",
                item === range
                  ? "bg-white/14 text-white"
                  : "text-[#A3B5A4] hover:text-white"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <Sheet className="pb-32">
        {/* Alert comes first so it is easy to find and edit */}
        <section
          aria-labelledby="price-alert-heading"
          className="rounded-[24px] bg-[#F4F6F1] p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="price-alert-heading"
              className="text-[13px] font-medium text-[#5F675C]"
            >
              Price Alert
            </h2>
            {savedAlert && (
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4E1] px-2.5 py-0.5 text-[12px] font-medium text-[#198038]">
                  <span className="size-1.5 rounded-full bg-[#198038]" />
                  Active
                </span>
              </div>
            )}
          </div>

          {!savedAlert ? (
            <div className="mt-3">
              <div className="flex items-start gap-3">
                <PriceAlertIcon active={false} />
                <div>
                  <p className="text-[14.5px] font-medium text-[#141A13]">
                    Set a price alert
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5F675C]">
                    Get notified when TCS reaches your target price.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onSetAlert}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#2F5D1E] px-4 text-[13.5px] font-semibold text-white transition-all hover:bg-[#264C18] active:scale-[0.98]"
              >
                <span>Set Alert</span>
                <CaretRight className="size-4" weight="bold" />
              </button>
            </div>
          ) : (
            <div className="mt-3">
              <div className="flex items-start gap-3">
                <PriceAlertIcon active={true} />
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-medium text-[#141A13]">
                    {savedAlert.dropPct}% drop · Trigger{" "}
                    <span className="font-financial text-[#2F5D1E]">
                      {formatInrCompact(savedAlert.triggerPrice)}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5F675C]">
                    Notify when TCS falls to{" "}
                    {formatInrCompact(savedAlert.triggerPrice)} or below
                    (reference {formatInrCompact(savedAlert.referencePrice)}).
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onEditAlert}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-white px-4 text-[14px] font-medium text-[#2F5D1E] transition-all hover:bg-[#EAF1E4] active:scale-[0.98]"
              >
                <PencilSimple className="size-3.5" weight="bold" />
                <span>Edit Alert</span>
              </button>
            </div>
          )}
        </section>

        <h2 className="mt-7 text-[19px] font-medium tracking-[-0.015em]">
          Your position
        </h2>
        <dl className="mt-3.5 grid grid-cols-2 gap-2.5">
          {position.map((item) => (
            <div key={item.label} className="rounded-[20px] bg-[#F4F6F1] p-4">
              <dt className="text-[13px] text-[#5F675C]">{item.label}</dt>
              <dd className="mt-1 text-[20px] font-medium tracking-[-0.025em]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Sheet>
    </div>
  )
}

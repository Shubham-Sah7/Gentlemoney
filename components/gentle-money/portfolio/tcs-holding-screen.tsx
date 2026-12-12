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
  const points = TCS_PERFORMANCE_SERIES[range]
  const width = 326
  const height = 132
  const padX = 6
  const padTop = 16
  const padBottom = 22
  const innerW = width - padX * 2
  const innerH = height - padTop - padBottom
  const floorY = height - padBottom

  // Build dense stepped columns while preserving exact milestone stops
  const barsData = React.useMemo(() => {
    const out: Array<{
      label: string
      price: number
      isMilestone: boolean
      milestoneIdx?: number
    }> = []
    points.forEach((pt, idx) => {
      out.push({
        label: pt.label,
        price: pt.price,
        isMilestone: true,
        milestoneIdx: idx,
      })
      const next = points[idx + 1]
      if (next) {
        const midPrice = Math.round((pt.price + next.price) / 2)
        out.push({
          label: pt.label,
          price: midPrice,
          isMilestone: false,
        })
      }
    })
    return out
  }, [points])

  const values = [
    ...barsData.map((b) => b.price),
    avgBuyPrice,
    ...(alertTriggerPrice !== undefined ? [alertTriggerPrice] : []),
  ]
  const minVal = Math.min(...values) * 0.985
  const maxVal = Math.max(...values) * 1.005
  const span = maxVal - minVal || 1
  const toY = (val: number) => padTop + (1 - (val - minVal) / span) * innerH

  const avgY = toY(avgBuyPrice)
  const alertY = alertTriggerPrice !== undefined ? toY(alertTriggerPrice) : null

  const slotW = innerW / barsData.length
  const barW = Math.max(12, Math.min(24, slotW * 0.74))

  const columns = barsData.map((bar, idx) => {
    const x = padX + idx * slotW + (slotW - barW) / 2
    const topY = toY(bar.price)
    const colH = Math.max(10, floorY - topY)
    return {
      ...bar,
      x,
      topY,
      colH,
      centerX: x + barW / 2,
    }
  })

  const defaultIdx = columns.length - 1
  const focusedIdx = activeIndex ?? defaultIdx
  const activeCol = columns[focusedIdx] ?? columns[defaultIdx]

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const relX = ((e.clientX - rect.left) / rect.width) * width
    let nearest = 0
    let bestDist = Infinity
    columns.forEach((col, idx) => {
      const dist = Math.abs(col.centerX - relX)
      if (dist < bestDist) {
        bestDist = dist
        nearest = idx
      }
    })
    if (nearest !== activeIndex) {
      playDialTick(
        Math.min(
          25,
          Math.max(1, Math.round(((nearest + 1) / columns.length) * 18))
        )
      )
    }
    setActiveIndex(nearest)
    onInspectPoint({
      label: columns[nearest].label,
      price: columns[nearest].price,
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
      aria-label={`TCS ${range} interactive stepped column performance chart`}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={clearPointer}
    >
      {/* Avg cost horizontal dotted baseline */}
      <line
        x1={padX}
        x2={width - padX}
        y1={avgY}
        y2={avgY}
        stroke="#6E8873"
        strokeWidth="1"
        strokeDasharray="2.5 3"
      />
      <text x={padX} y={avgY - 4} fill="#A3B5A4" fontSize="11" fontWeight="500">
        Avg ₹4,000
      </text>

      {/* Stepped column bars */}
      {columns.map((col, idx) => {
        const isSelected = activeIndex === idx
        const isLatest = activeIndex === null && idx === defaultIdx
        const isDimmed = activeIndex !== null && activeIndex !== idx
        const prevPrice = idx > 0 ? columns[idx - 1].price : col.price
        const isUpStep = col.price >= prevPrice

        const bodyColor =
          isSelected || isLatest ? "#FFFFFF" : isUpStep ? "#3C6B45" : "#2C4534"
        const capColor =
          isSelected || isLatest ? "#FFFFFF" : isUpStep ? "#93D68F" : "#7E9582"

        return (
          <g
            key={`${range}-${idx}`}
            opacity={isDimmed ? 0.45 : 1}
            className="animate-gm-bar-rise transition-opacity duration-150"
            style={{ animationDelay: `${idx * 24}ms` }}
          >
            {/* Column body */}
            <rect
              x={Number(col.x.toFixed(2))}
              y={Number(col.topY.toFixed(2))}
              width={Number(barW.toFixed(2))}
              height={Number(col.colH.toFixed(2))}
              rx="3"
              fill={bodyColor}
              className="transition-colors duration-150"
            />
            {/* Solid top cap */}
            <rect
              x={Number(col.x.toFixed(2))}
              y={Number(col.topY.toFixed(2))}
              width={Number(barW.toFixed(2))}
              height="3"
              rx="1.5"
              fill={capColor}
              className="transition-colors duration-150"
            />
          </g>
        )
      })}

      {/* Alert trigger target reference line */}
      {alertY !== null && alertTriggerPrice !== undefined && (
        <>
          <line
            x1={padX}
            x2={width - padX}
            y1={alertY}
            y2={alertY}
            stroke="#FF9C94"
            strokeOpacity="0.65"
            strokeWidth="1.1"
            strokeDasharray="2.5 3"
          />
          {/* Solid tag, so the price stays readable over the bars */}
          <rect
            x={width - padX - 80}
            y={alertY - 9}
            width={80}
            height={18}
            rx={9}
            fill="#FF9C94"
          />
          <text
            x={width - padX - 40}
            y={alertY + 4}
            textAnchor="middle"
            fill="#13261A"
            fontSize="11.5"
            fontWeight="600"
          >
            Alert {formatInrCompact(alertTriggerPrice)}
          </text>
        </>
      )}

      {/* Scrubbing hairline + active cap indicator */}
      {activeIndex !== null && (
        <>
          <line
            x1={activeCol.centerX}
            x2={activeCol.centerX}
            y1={padTop - 4}
            y2={floorY}
            stroke="#A9C088"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle
            cx={activeCol.centerX}
            cy={Math.max(4, activeCol.topY - 5)}
            r="2.5"
            fill="#FFFFFF"
          />
        </>
      )}

      {/* Milestone axis labels */}
      {columns.map((c, idx) => {
        if (!c.isMilestone) return null
        const mIdx = c.milestoneIdx ?? 0
        if (
          mIdx !== 0 &&
          mIdx !== Math.floor(points.length / 2) &&
          mIdx !== points.length - 1
        ) {
          return null
        }
        return (
          <text
            key={`${c.label}-${idx}`}
            x={c.centerX}
            y={height - 3}
            textAnchor={
              mIdx === 0
                ? "start"
                : mIdx === points.length - 1
                  ? "end"
                  : "middle"
            }
            fill="#A3B5A4"
            fontSize="11.5"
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

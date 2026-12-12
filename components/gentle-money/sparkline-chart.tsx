"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface SparklineChartProps {
  data: number[]
  positive: boolean
  baseline?: number
  height?: number
  width?: number
  showBaseline?: boolean
  showTerminalDot?: boolean
  className?: string
  ariaLabel?: string
}

/**
 * Generates smooth cubic Bezier path segments through plotted coordinates
 * so financial sparklines read cleanly without jagged polyline artifacts.
 */
export function buildSmoothPath(
  points: Array<{ x: number; y: number }>
): string {
  if (points.length === 0) return ""
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2

    const tension = 0.18
    const cp1x = p1.x + (p2.x - p0.x) * tension
    const cp1y = p1.y + (p2.y - p0.y) * tension
    const cp2x = p2.x - (p3.x - p1.x) * tension
    const cp2y = p2.y - (p3.y - p1.y) * tension

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
  }

  return path
}

export function SparklineChart({
  data,
  positive,
  baseline,
  height = 36,
  width = 140,
  showBaseline = true,
  showTerminalDot = true,
  className,
  ariaLabel,
}: SparklineChartProps) {
  const reactId = React.useId().replace(/:/g, "")
  const gradientId = `gm-spark-${reactId}`

  const { linePath, areaPath, baselineY, terminalPoint } = React.useMemo(() => {
    if (data.length === 0) {
      return {
        linePath: "",
        areaPath: "",
        baselineY: height / 2,
        terminalPoint: null as { x: number; y: number } | null,
      }
    }

    const padX = 3
    const padY = 4
    const innerWidth = width - padX * 2
    const innerHeight = height - padY * 2

    const values = baseline !== undefined ? [...data, baseline] : data
    const min = Math.min(...values)
    const max = Math.max(...values)
    const span = max - min || 1

    const coords = data.map((val, idx) => {
      const x =
        data.length === 1
          ? width / 2
          : padX + (idx / (data.length - 1)) * innerWidth
      const y = padY + (1 - (val - min) / span) * innerHeight
      return { x, y }
    })

    const computedBaseline = baseline ?? data[0]
    const computedBaselineY =
      padY + (1 - (computedBaseline - min) / span) * innerHeight

    const path = buildSmoothPath(coords)
    const first = coords[0]
    const last = coords[coords.length - 1]
    const area = `${path} L ${last.x.toFixed(2)} ${height} L ${first.x.toFixed(2)} ${height} Z`

    return {
      linePath: path,
      areaPath: area,
      baselineY: computedBaselineY,
      terminalPoint: last,
    }
  }, [data, baseline, height, width])

  const strokeColor = positive ? "var(--gm-pos-stroke)" : "var(--gm-neg-stroke)"
  const fillColor = positive ? "#3E9B4F" : "#D9544C"

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("w-full overflow-visible", className)}
      style={{ height }}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity="0.16" />
          <stop offset="100%" stopColor={fillColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {showBaseline && (
        <line
          x1={2}
          x2={width - 2}
          y1={baselineY}
          y2={baselineY}
          stroke="#D5DBCF"
          strokeWidth="1"
          strokeDasharray="2.5 3"
        />
      )}

      {areaPath && (
        <path
          d={areaPath}
          fill={`url(#${gradientId})`}
          className="animate-gm-area-in"
        />
      )}

      {linePath && (
        <path
          d={linePath}
          pathLength={1}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-gm-line-draw"
        />
      )}

      {showTerminalDot && terminalPoint && (
        <g className="animate-gm-dot-in">
          <circle
            cx={terminalPoint.x}
            cy={terminalPoint.y}
            r="4.25"
            fill={fillColor}
            fillOpacity="0.18"
          />
          <circle
            cx={terminalPoint.x}
            cy={terminalPoint.y}
            r="2.25"
            fill={strokeColor}
          />
        </g>
      )}
    </svg>
  )
}

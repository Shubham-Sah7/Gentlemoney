import * as React from "react"

import { formatIndianNumber, type SectorBreadthItem } from "@/lib/market-data"

const TICKS = 50

/** Dark strip between the two sheets: how much of the market is rising. */
export function MarketBreadthBand({
  sectors,
}: {
  sectors: SectorBreadthItem[]
}) {
  const up = sectors.reduce((sum, s) => sum + s.advancing, 0)
  const down = sectors.reduce((sum, s) => sum + s.declining, 0)
  const share = up / (up + down || 1)
  const upTicks = Math.round(share * TICKS)

  return (
    <section aria-label="Market breadth" className="px-4 pt-5 pb-5 text-white">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-medium">
          {Math.round(share * 100)}% of stocks are up
        </p>
        <p className="font-financial text-[13px] text-[#A3B5A4]">
          {formatIndianNumber(up, 0)} up · {formatIndianNumber(down, 0)} down
        </p>
      </div>
      <div className="mt-3 flex h-6 items-end" aria-hidden="true">
        {Array.from({ length: TICKS }, (_, i) => (
          <span key={i} className="flex h-full flex-1 items-end justify-center">
            <span
              className="animate-gm-bar-rise w-[3px] rounded-full"
              style={{
                height: i === upTicks - 1 || i === upTicks ? 24 : 16,
                backgroundColor: i < upTicks ? "#93D68F" : "#E5837B",
                animationDelay: `${i * 8}ms`,
              }}
            />
          </span>
        ))}
      </div>
    </section>
  )
}

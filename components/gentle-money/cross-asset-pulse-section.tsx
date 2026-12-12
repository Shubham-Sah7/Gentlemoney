"use client"

import * as React from "react"

import { CrossAssetIcon } from "@/components/gentle-money/icons"
import { SparklineChart } from "@/components/gentle-money/sparkline-chart"
import type { CrossAssetHighlight } from "@/lib/market-data"
import { cn } from "@/lib/utils"

interface CrossAssetPulseSectionProps {
  items: CrossAssetHighlight[]
}

export function CrossAssetPulseSection({ items }: CrossAssetPulseSectionProps) {
  return (
    <section aria-labelledby="asset-stacks-heading">
      <div className="mb-3 flex items-end justify-between px-4">
        <div>
          <h2
            id="asset-stacks-heading"
            className="text-[19px] font-medium tracking-[-0.015em] text-[#141A13]"
          >
            Beyond stocks
          </h2>
          <p className="mt-0.5 text-[12px] text-[#5F675C]">
            Commodities, currencies &amp; mutual funds
          </p>
        </div>
      </div>

      {/* Horizontal scroll section with non-clickable summary cards */}
      <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex w-[164px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[24px] bg-[#F4F6F1] p-4 text-left select-none"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <CrossAssetIcon id={item.id} />
              </div>
              <p className="mt-2.5 truncate text-[13.5px] font-medium text-[#141A13]">
                {item.name}
              </p>
              <p className="text-[11px] text-[#5F675C]">{item.subtitle}</p>
            </div>

            <div className="mt-3">
              <SparklineChart
                key={`${item.id}-${item.valueText}`}
                data={item.series}
                positive={item.isPositive}
                showBaseline={false}
                showTerminalDot={false}
                height={30}
                width={134}
              />
              <div className="mt-2 flex items-baseline justify-between gap-1">
                <span className="font-financial text-[13.5px] font-medium text-[#141A13]">
                  {item.valueText}
                </span>
                <span
                  className={cn(
                    "font-financial text-[11px] font-medium",
                    item.isPositive ? "text-[#198038]" : "text-[#C93A32]"
                  )}
                >
                  {item.deltaText}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

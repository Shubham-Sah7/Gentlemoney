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
            className="text-[18px] leading-snug font-semibold tracking-[-0.02em] text-[#20251F]"
          >
            Personalised Stacks
          </h2>
          <p className="mt-0.5 text-[12px] text-[#777E77]">
            Commodities, currencies &amp; mutual funds
          </p>
        </div>
      </div>

      {/* Horizontal scroll section with non-clickable summary cards */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex w-[164px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[17px] border border-[#E9ECE6] bg-white p-3.5 text-left shadow-[0_2px_12px_-4px_rgba(32,37,31,0.04)] select-none",
              item.isPositive
                ? "bg-[radial-gradient(ellipse_95%_60%_at_75%_110%,rgba(63,125,81,0.12),rgba(255,255,255,1)_72%)]"
                : "bg-[radial-gradient(ellipse_95%_60%_at_75%_110%,rgba(194,90,88,0.11),rgba(255,255,255,1)_72%)]"
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <CrossAssetIcon id={item.id} />
                <span className="text-[10px] font-medium tracking-wide text-[#777E77] uppercase">
                  {item.categoryLabel.split(" ")[0]}
                </span>
              </div>
              <p className="mt-2.5 truncate text-[13.5px] font-semibold text-[#20251F]">
                {item.name}
              </p>
              <p className="text-[11px] text-[#777E77]">{item.subtitle}</p>
            </div>

            <div className="mt-3">
              <SparklineChart
                data={item.series}
                positive={item.isPositive}
                showBaseline={false}
                showTerminalDot={false}
                height={26}
                width={134}
              />
              <div className="mt-2 flex items-baseline justify-between gap-1">
                <span className="font-financial text-[13.5px] font-semibold text-[#20251F]">
                  {item.valueText}
                </span>
                <span
                  className={cn(
                    "font-financial text-[11px] font-medium",
                    item.isPositive ? "text-[#2E6A40]" : "text-[#B24644]"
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

"use client"

import * as React from "react"

import { MARKET_CATEGORIES, type AssetCategoryId } from "@/lib/market-data"
import { cn } from "@/lib/utils"

interface AssetCategoryTabsProps {
  activeCategory: AssetCategoryId
  onChange?: (category: AssetCategoryId) => void
}

export function AssetCategoryTabs({ activeCategory }: AssetCategoryTabsProps) {
  return (
    <div className="relative bg-white">
      <div
        aria-label="Market asset categories"
        className="no-scrollbar flex items-center gap-5 overflow-x-auto px-4 pr-10"
      >
        {MARKET_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategory
          const isInteractive = category.id === "all"

          if (!isInteractive) {
            return (
              <span
                key={category.id}
                aria-disabled="true"
                className="relative shrink-0 cursor-default py-2 text-[14.5px] font-medium whitespace-nowrap text-[#5F675C]/75 select-none"
              >
                {category.label}
              </span>
            )
          }

          return (
            <div
              key={category.id}
              aria-current="page"
              className={cn(
                "relative shrink-0 py-2 text-[14.5px] font-medium whitespace-nowrap select-none",
                isActive ? "text-[#141A13]" : "text-[#5F675C]"
              )}
            >
              {category.label}
            </div>
          )
        })}
      </div>

      {/* Soft right fade over #FFFFFF tab bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 bottom-px w-10 bg-gradient-to-l from-white to-transparent"
      />
    </div>
  )
}

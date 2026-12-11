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
    <div className="relative border-b border-[#E9ECE6] bg-white">
      <div
        aria-label="Market asset categories"
        className="no-scrollbar flex items-center gap-6 overflow-x-auto px-4 pr-10"
      >
        {MARKET_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategory
          const isInteractive = category.id === "all"

          if (!isInteractive) {
            return (
              <span
                key={category.id}
                aria-disabled="true"
                className="relative shrink-0 cursor-default py-3 text-[13.5px] font-medium whitespace-nowrap text-[#777E77]/75 select-none"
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
                "relative shrink-0 py-3 text-[13.5px] font-semibold whitespace-nowrap select-none",
                isActive ? "text-[#315B37]" : "text-[#777E77]"
              )}
            >
              {category.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 bottom-0 h-[2.5px] rounded-full transition-all duration-200",
                  isActive ? "bg-[#315B37] opacity-100" : "opacity-0"
                )}
              />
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

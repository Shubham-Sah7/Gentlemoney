"use client"

import * as React from "react"

import { NavIcon } from "@/components/gentle-money/icons"
import { cn } from "@/lib/utils"

export type BottomNavTab = "market" | "news" | "portfolio" | "search"

interface BottomNavigationProps {
  activeTab: BottomNavTab
  onChange: (tab: BottomNavTab) => void
  showIosChrome?: boolean
}

const DOCK_ITEMS: Array<{
  id: BottomNavTab
  label: string
  interactive: boolean
}> = [
  { id: "market", label: "Market", interactive: true },
  { id: "news", label: "News", interactive: false },
  { id: "portfolio", label: "Portfolio", interactive: true },
  { id: "search", label: "Search", interactive: false },
]

export function BottomNavigation({
  activeTab,
  onChange,
  showIosChrome = false,
}: BottomNavigationProps) {
  const mainItems = DOCK_ITEMS.slice(0, 3)
  const searchItem = DOCK_ITEMS[3]

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
      {/* Soft fade behind the floating capsule so scrolled content clears cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F7F8F5] via-[#F7F8F5]/82 to-transparent"
      />

      <nav
        aria-label="Primary navigation"
        className={cn(
          "relative z-10 flex justify-center px-4 pt-2",
          showIosChrome ? "pb-[20px]" : "pb-4"
        )}
      >
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-[18px] border border-[#E9ECE6] bg-white/95 p-1.5 shadow-[0_10px_28px_-8px_rgba(32,37,31,0.14),0_2px_6px_-1px_rgba(32,37,31,0.05)] backdrop-blur-md">
          {mainItems.map((item) => {
            const isActive = item.id === activeTab

            if (!item.interactive) {
              return (
                <div
                  key={item.id}
                  aria-disabled="true"
                  aria-label={`${item.label} (unavailable)`}
                  className="inline-flex size-10 cursor-default items-center justify-center rounded-[13px] text-[#777E77]/42 select-none"
                >
                  <NavIcon tab={item.id} active={false} />
                </div>
              )
            }

            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
                title={item.label}
                onClick={() => onChange(item.id)}
                className={cn(
                  "inline-flex h-10 items-center justify-center rounded-[13px] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-[#91AD83]",
                  isActive
                    ? "bg-[#315B37] px-3.5 text-white shadow-[0_4px_12px_-3px_rgba(49,91,55,0.42)] active:scale-[0.97]"
                    : "px-2.5 text-[#20251F]/70 hover:bg-[#F3F5F1] hover:text-[#20251F] active:scale-[0.94]"
                )}
              >
                <span
                  className={cn(
                    "shrink-0 transition-transform duration-200 ease-out",
                    isActive ? "scale-100" : "scale-95"
                  )}
                >
                  <NavIcon tab={item.id} active={isActive} />
                </span>
                <span
                  aria-hidden={!isActive}
                  className={cn(
                    "grid overflow-hidden transition-[grid-template-columns,opacity,margin] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "ml-1.5 grid-cols-[1fr] opacity-100"
                      : "ml-0 grid-cols-[0fr] opacity-0"
                  )}
                >
                  <span className="min-w-0 overflow-hidden text-[12px] leading-none font-semibold tracking-[-0.015em] whitespace-nowrap">
                    {item.label}
                  </span>
                </span>
              </button>
            )
          })}

          <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-[#E9ECE6]" />

          {/* Unclickable Search glyph unified inside the dock for clean Dawn-inspired geometry */}
          <div
            aria-disabled="true"
            aria-label={`${searchItem.label} (unavailable)`}
            className="inline-flex size-10 cursor-default items-center justify-center rounded-[13px] text-[#777E77]/42 select-none"
          >
            <NavIcon tab="search" active={false} />
          </div>
        </div>
      </nav>
    </div>
  )
}

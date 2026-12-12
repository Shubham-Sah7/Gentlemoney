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
  { id: "portfolio", label: "Portfolio", interactive: true },
  { id: "news", label: "News", interactive: false },
  { id: "search", label: "Search", interactive: false },
]

export function BottomNavigation({
  activeTab,
  onChange,
  showIosChrome = false,
}: BottomNavigationProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
      {/* Clears scrolled content from behind the dock */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white via-white/85 to-transparent"
      />
      <nav
        aria-label="Primary navigation"
        className={cn(
          "relative flex justify-center px-4 pt-2",
          showIosChrome ? "pb-[22px]" : "pb-4"
        )}
      >
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#E8E8E6] bg-white p-1.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.16)]">
          {DOCK_ITEMS.map((item) => {
            const isActive = item.id === activeTab
            return (
              <button
                key={item.id}
                type="button"
                disabled={!item.interactive}
                aria-current={isActive ? "page" : undefined}
                aria-label={
                  item.interactive ? item.label : `${item.label} (unavailable)`
                }
                onClick={() => onChange(item.id)}
                className={cn(
                  "flex h-11 items-center justify-center gap-2 rounded-full text-[14px] font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#8A8A87] active:scale-[0.97] disabled:pointer-events-none",
                  isActive
                    ? "bg-[#F0F0EE] px-4.5 text-[#161616]"
                    : "w-12 text-[#161616] hover:bg-[#F7F7F6] disabled:text-[#B4B4B1]"
                )}
              >
                <NavIcon tab={item.id} />
                {isActive && <span>{item.label}</span>}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

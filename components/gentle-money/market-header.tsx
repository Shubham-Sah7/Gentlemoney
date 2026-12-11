"use client"

import * as React from "react"
import { Calendar, Check, ShieldCheck } from "lucide-react"

import { GentleMoneyLogo } from "@/components/gentle-money/icons"
import {
  ProfileAvatar,
  ProfilePhotoControls,
} from "@/components/gentle-money/profile-avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  MARKET_SESSIONS,
  type MarketSessionId,
  type MarketSessionSnapshot,
} from "@/lib/market-data"
import { cn } from "@/lib/utils"

interface MarketHeaderProps {
  activeSession: MarketSessionSnapshot
  onSelectSession: (sessionId: MarketSessionId) => void
  onOpenDesignSystem?: () => void
  showIosChrome?: boolean
}

export function MarketHeader({
  activeSession,
  onSelectSession,
  onOpenDesignSystem,
  showIosChrome = false,
}: MarketHeaderProps) {
  const [dateOpen, setDateOpen] = React.useState(false)

  return (
    <header
      className={cn(
        "bg-[radial-gradient(ellipse_95%_85%_at_50%_-15%,rgba(145,173,131,0.34),rgba(223,232,216,0.22)_58%,rgba(255,255,255,1)_100%)] px-4 pb-1.5",
        showIosChrome ? "h-[92px] pt-[50px]" : "h-13 pt-2"
      )}
    >
      <div className="relative flex h-full w-full items-center justify-between">
        {/* Left: Crisp circular editorial profile avatar matching Gentle Money header */}
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label="Account and workspace preferences"
              className="rounded-full transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.95]"
            >
              <ProfileAvatar size="md" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            sideOffset={8}
            className="w-64 rounded-[15px] border border-[#E9ECE6] bg-white p-3 shadow-[0_12px_30px_-8px_rgba(32,37,31,0.12)] ring-0"
          >
            <div className="flex items-center gap-2.5 border-b border-[#EFF2EC] pb-2.5">
              <ProfileAvatar size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-[#20251F]">
                  Shubham Sah
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-[#777E77]">
                  <GentleMoneyLogo size={13} />
                  <span>Gentle Money · Track. Learn. Grow.</span>
                </p>
              </div>
            </div>

            <div className="mt-2.5">
              <ProfilePhotoControls />
            </div>

            <div className="mt-2.5 space-y-1.5 text-[12px]">
              <div className="flex items-center justify-between rounded-xl bg-[#F7F8F5] px-2.5 py-2">
                <span className="text-[#777E77]">Currency</span>
                <span className="font-financial font-semibold text-[#20251F]">
                  INR (₹)
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F7F8F5] px-2.5 py-2">
                <span className="text-[#777E77]">Snapshot</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#315B37]">
                  <ShieldCheck className="size-3.5" strokeWidth={1.7} />
                  Sample EOD
                </span>
              </div>
            </div>

            {onOpenDesignSystem && (
              <button
                type="button"
                onClick={onOpenDesignSystem}
                className="mt-2.5 w-full rounded-xl border border-[#E9ECE6] bg-white px-3 py-2 text-center text-[12px] font-medium text-[#315B37] transition-colors hover:bg-[#F7F8F5]"
              >
                Inspect Design System →
              </button>
            )}
          </PopoverContent>
        </Popover>

        {/* Center: Signature dark pill brand lockup */}
        <div className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#20251F] px-3 py-1.5 text-white shadow-[0_2px_10px_rgba(32,37,31,0.14)] select-none">
          <GentleMoneyLogo size={14} className="text-[#9EC490]" />
          <span className="font-display text-[12px] leading-none font-semibold tracking-[-0.015em]">
            Gentle Money
          </span>
        </div>

        {/* Right: Symmetrical circular Calendar button matching left avatar */}
        <Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={`Select market session date (${activeSession.shortDate})`}
              title={activeSession.fullDate}
              className="flex size-9 items-center justify-center rounded-full border border-[#E9ECE6] bg-white text-[#20251F] shadow-[0_2px_6px_rgba(32,37,31,0.05)] transition-all hover:border-[#D4DDD0] hover:bg-[#FAFBF8] focus-visible:outline-2 focus-visible:outline-[#91AD83] active:scale-[0.95]"
            >
              <Calendar
                className="size-[17px] text-[#20251F]"
                strokeWidth={1.75}
              />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            sideOffset={8}
            className="w-60 rounded-[15px] border border-[#E9ECE6] bg-white p-2 shadow-[0_12px_30px_-8px_rgba(32,37,31,0.12)] ring-0"
          >
            <div className="px-2 py-1.5">
              <p className="text-[11px] font-semibold tracking-wide text-[#777E77] uppercase">
                Market Session Snapshot
              </p>
              <p className="mt-0.5 text-[11px] text-[#777E77]">
                Illustrative EOD figures for design preview
              </p>
            </div>
            <div className="mt-1 space-y-1">
              {MARKET_SESSIONS.map((session) => {
                const isSelected = session.id === activeSession.id
                return (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => {
                      onSelectSession(session.id)
                      setDateOpen(false)
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors",
                      isSelected
                        ? "bg-[#EDF3EB] text-[#315B37]"
                        : "text-[#20251F] hover:bg-[#F7F8F5]"
                    )}
                  >
                    <div>
                      <p className="text-[12.5px] font-medium">
                        {session.fullDate}
                      </p>
                      <p className="text-[11px] text-[#777E77]">
                        {session.sessionStatus}
                      </p>
                    </div>
                    {isSelected && (
                      <Check
                        className="size-4 text-[#315B37]"
                        strokeWidth={2}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}

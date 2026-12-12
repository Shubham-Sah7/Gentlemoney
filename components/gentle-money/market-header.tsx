"use client"

import * as React from "react"
import { CalendarBlank, Check, ShieldCheck } from "@phosphor-icons/react"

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
        "bg-white px-4 pb-1.5",
        showIosChrome ? "h-[100px] pt-[52px]" : "h-14 pt-2"
      )}
    >
      <div className="relative flex h-full w-full items-center justify-between">
        <span className="flex items-center gap-2 text-[17px] font-medium tracking-[-0.02em]">
          <GentleMoneyLogo size={24} />
          Gentle Money
        </span>

        <div className="flex items-center gap-2">
          {/* Session date */}
          <Popover open={dateOpen} onOpenChange={setDateOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label={`Select market session date (${activeSession.shortDate})`}
                title={activeSession.fullDate}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#F4F6F1] px-3.5 text-[13px] font-medium text-[#141A13] transition-all hover:bg-[#EDF0E9] focus-visible:ring-2 focus-visible:ring-[#A9C088] focus-visible:outline-none active:scale-[0.96]"
              >
                <CalendarBlank
                  className="size-3.5 text-[#2F5D1E]"
                  weight="bold"
                />
                <span className="font-financial">
                  {activeSession.shortDate.replace(/\s*'26$/, "")}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              sideOffset={8}
              className="w-60 rounded-[16px] border border-[#E6E9E2] bg-white p-2 shadow-[0_12px_30px_-8px_rgba(10,13,18,0.12)] ring-0"
            >
              <div className="px-2 py-1.5">
                <p className="text-[11px] font-medium tracking-wide text-[#5F675C] uppercase">
                  Market Session Snapshot
                </p>
                <p className="mt-0.5 text-[11px] text-[#5F675C]">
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
                        "flex w-full items-center justify-between rounded-[8px] px-2.5 py-2 text-left transition-colors",
                        isSelected
                          ? "bg-[#EAF1E4] text-[#2F5D1E]"
                          : "text-[#141A13] hover:bg-[#F4F6F1]"
                      )}
                    >
                      <div>
                        <p className="text-[12.5px] font-medium">
                          {session.fullDate}
                        </p>
                        <p className="text-[11px] text-[#5F675C]">
                          {session.sessionStatus}
                        </p>
                      </div>
                      {isSelected && (
                        <Check
                          className="size-4 text-[#2F5D1E]"
                          weight="bold"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </PopoverContent>
          </Popover>
          {/* Account */}
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label="Account and workspace preferences"
                className="flex rounded-full transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#A9C088] active:scale-[0.95]"
              >
                <ProfileAvatar size="lg" />
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              sideOffset={8}
              className="w-64 rounded-[16px] border border-[#E6E9E2] bg-white p-3 shadow-[0_12px_30px_-8px_rgba(10,13,18,0.12)] ring-0"
            >
              <div className="flex items-center gap-2.5 pb-1">
                <ProfileAvatar size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-[#141A13]">
                    Shubham Sah
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-[#5F675C]">
                    <GentleMoneyLogo size={13} />
                    <span>Track. Learn. Grow.</span>
                  </p>
                </div>
              </div>

              <div className="mt-2.5">
                <ProfilePhotoControls />
              </div>

              <div className="mt-2.5 space-y-1.5 text-[12px]">
                <div className="flex items-center justify-between rounded-[8px] bg-[#F4F6F1] px-2.5 py-2">
                  <span className="text-[#5F675C]">Currency</span>
                  <span className="font-financial font-medium text-[#141A13]">
                    INR (₹)
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] bg-[#F4F6F1] px-2.5 py-2">
                  <span className="text-[#5F675C]">Snapshot</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#2F5D1E]">
                    <ShieldCheck className="size-3.5" weight="bold" />
                    Sample EOD
                  </span>
                </div>
              </div>

              {onOpenDesignSystem && (
                <button
                  type="button"
                  onClick={onOpenDesignSystem}
                  className="mt-2.5 w-full rounded-[8px] border border-[#E6E9E2] bg-white px-3 py-2 text-center text-[12px] font-medium text-[#2F5D1E] transition-colors hover:bg-[#F4F6F1]"
                >
                  Inspect Design System →
                </button>
              )}
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  )
}

"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface IPhoneMockupProps {
  children: React.ReactNode
  scale?: number
  /** Colour of the status bar glyphs, opposite to the screen top. */
  statusTone?: "dark" | "light"
  className?: string
}

/**
 * Precision iPhone 16 Pro studio hardware frame with exact 390 x 844
 * inner screen viewport, brushed titanium chamfer, side buttons,
 * transparent Dynamic Island status bar, and bottom Home Indicator.
 */
export function IPhoneMockup({
  children,
  scale = 1,
  statusTone = "dark",
  className,
}: IPhoneMockupProps) {
  const outerWidth = 416
  const outerHeight = 870

  return (
    <div
      className={cn("relative shrink-0 select-none", className)}
      style={{
        width: Math.round(outerWidth * scale),
        height: Math.round(outerHeight * scale),
      }}
    >
      <div
        className="relative origin-top-left transition-transform duration-300 ease-out"
        style={{
          width: outerWidth,
          height: outerHeight,
          transform: `scale(${scale})`,
        }}
      >
        {/* Physical Left Side Buttons (Action + Volume Up + Volume Down) */}
        <div
          aria-hidden="true"
          className="absolute top-[118px] -left-[3px] h-[26px] w-[3.5px] rounded-l-sm bg-gradient-to-b from-[#D2D5CE] via-[#8F948B] to-[#C2C6BE]"
        />
        <div
          aria-hidden="true"
          className="absolute top-[164px] -left-[3px] h-[52px] w-[3.5px] rounded-l-sm bg-gradient-to-b from-[#D2D5CE] via-[#8F948B] to-[#C2C6BE]"
        />
        <div
          aria-hidden="true"
          className="absolute top-[228px] -left-[3px] h-[52px] w-[3.5px] rounded-l-sm bg-gradient-to-b from-[#D2D5CE] via-[#8F948B] to-[#C2C6BE]"
        />

        {/* Physical Right Side Power Button */}
        <div
          aria-hidden="true"
          className="absolute top-[186px] -right-[3px] h-[74px] w-[3.5px] rounded-r-sm bg-gradient-to-b from-[#D2D5CE] via-[#8F948B] to-[#C2C6BE]"
        />

        {/* Brushed Titanium Outer Rim + Studio Shadow */}
        <div className="h-full w-full rounded-[46px] bg-gradient-to-b from-[#D6D9D2] via-[#9BA097] to-[#BFC3BA] p-[3px] shadow-[0_42px_90px_-24px_rgba(22,27,21,0.28),0_16px_34px_-14px_rgba(22,27,21,0.16),0_2px_6px_rgba(22,27,21,0.08)]">
          {/* Dark Precision Glass Bezel */}
          <div className="relative h-full w-full rounded-[43px] bg-[#141613] p-[10px] ring-1 ring-white/25 ring-inset">
            {/* Subtle top speaker slit on bezel */}
            <div
              aria-hidden="true"
              className="absolute top-[5px] left-1/2 h-[2.5px] w-11 -translate-x-1/2 rounded-full bg-[#242723]"
            />

            {/* Exact 390 x 844 Viewport */}
            <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[34px] bg-[#13261A] ring-1 ring-black/20">
              {/* Transparent iOS Status Bar & Dynamic Island over app canvas */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[48px] items-center justify-between px-7 pt-1 transition-colors duration-300",
                  statusTone === "light" ? "text-white" : "text-[#141A13]"
                )}
              >
                <span className="text-[14px] font-semibold tracking-[-0.02em]">
                  9:41
                </span>

                {/* Dynamic Island with subtle camera optic */}
                <div className="relative flex h-[28px] w-[104px] items-center justify-end rounded-full bg-[#0E0F0E] pr-2.5 shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.08)]">
                  <div className="flex size-[10px] items-center justify-center rounded-full bg-[#171E2C] ring-1 ring-[#273145]">
                    <div className="size-[4px] rounded-full bg-[#3A5A8C]/60" />
                  </div>
                </div>

                {/* Cellular · Wi-Fi · Battery */}
                <div className="flex items-center gap-1.5">
                  <svg
                    viewBox="0 0 16 11"
                    className="h-[10px] w-[15px]"
                    fill="currentColor"
                  >
                    <rect x="0" y="7" width="2.6" height="4" rx="0.8" />
                    <rect x="4" y="5" width="2.6" height="6" rx="0.8" />
                    <rect x="8" y="2.5" width="2.6" height="8.5" rx="0.8" />
                    <rect x="12" y="0" width="2.6" height="11" rx="0.8" />
                  </svg>
                  <svg
                    viewBox="0 0 15 11"
                    className="h-[10px] w-[14px]"
                    fill="none"
                  >
                    <path
                      d="M1.2 3.6C4.7 0.6 10.3 0.6 13.8 3.6M3.5 6.1C5.7 4.2 9.3 4.2 11.5 6.1M5.9 8.6C6.8 7.8 8.2 7.8 9.1 8.6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="7.5" cy="10.2" r="1" fill="currentColor" />
                  </svg>
                  <svg
                    viewBox="0 0 24 12"
                    className="h-[11px] w-[22px]"
                    fill="none"
                  >
                    <rect
                      x="0.75"
                      y="1"
                      width="19.5"
                      height="10"
                      rx="3"
                      stroke="currentColor"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="2.2"
                      y="2.4"
                      width="16.6"
                      height="7.2"
                      rx="1.8"
                      fill="currentColor"
                    />
                    <path
                      d="M21.5 4.2V7.8C22.2 7.5 22.6 6.8 22.6 6C22.6 5.2 22.2 4.5 21.5 4.2Z"
                      fill="currentColor"
                      fillOpacity="0.45"
                    />
                  </svg>
                </div>
              </div>

              {/* App Screen Content */}
              <div className="h-full w-full select-auto">{children}</div>

              {/* Authentic iOS Home Indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-[7px] z-40 flex justify-center"
              >
                <div className="h-[4.5px] w-[132px] rounded-full bg-[#20251F]/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import {
  Briefcase,
  Check,
  ChevronsUpDown,
  GitBranch,
  Maximize2,
  Palette,
  RotateCcw,
  Smartphone,
} from "lucide-react"

import type { BottomNavTab } from "@/components/gentle-money/bottom-navigation"
import { DesignSystemShowcase } from "@/components/gentle-money/design-system-showcase"
import { GentleMoneyLogo } from "@/components/gentle-money/icons"
import { IPhoneMockup } from "@/components/gentle-money/iphone-mockup"
import { MarketHomeScreen } from "@/components/gentle-money/market-home-screen"
import type { PortfolioStep } from "@/components/gentle-money/portfolio/portfolio-journey"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type WorkspaceMode = "portfolio" | "market" | "design-system"
type MockupZoom = "fit" | "100"

const PORTFOLIO_FLOW_ITEMS: Array<{
  step: PortfolioStep
  label: string
  hint: string
}> = [
  {
    step: "overview",
    label: "1. Portfolio Overview",
    hint: "₹10,62,000 · Distribution",
  },
  {
    step: "stocks",
    label: "2. Stocks Category",
    hint: "3 holdings · ₹5,40,000",
  },
  {
    step: "tcs",
    label: "3. TCS Holding Detail",
    hint: "₹4,160 · Chart & Alert",
  },
  { step: "alert-setup", label: "4. Alert Setup", hint: "5% drop · ₹3,952" },
  { step: "alert-saved", label: "5. Alert Saved", hint: "Active confirmation" },
  {
    step: "alert-failed",
    label: "6. Alert Save Failed",
    hint: "Error & retry state",
  },
]

export function AppWorkspaceShell() {
  const [mode, setMode] = React.useState<WorkspaceMode>("portfolio")
  const [mobileNav, setMobileNav] = React.useState<BottomNavTab>("portfolio")
  const [portfolioStep, setPortfolioStep] =
    React.useState<PortfolioStep>("overview")
  const [zoomMode, setZoomMode] = React.useState<MockupZoom>("fit")
  const [fitScale, setFitScale] = React.useState<number>(0.88)
  const [introPlaybackKey, setIntroPlaybackKey] = React.useState<number>(0)

  React.useEffect(() => {
    const computeScale = () => {
      const availableH = window.innerHeight - 148
      const ratio = availableH / 870
      const clamped = Math.min(1, Math.max(0.72, Number(ratio.toFixed(2))))
      setFitScale(clamped)
    }

    computeScale()
    window.addEventListener("resize", computeScale)
    return () => window.removeEventListener("resize", computeScale)
  }, [])

  const handleDesktopSelect = (nextMode: WorkspaceMode) => {
    setMode(nextMode)
    if (nextMode === "portfolio") setMobileNav("portfolio")
    if (nextMode === "market") setMobileNav("market")
  }

  const handleMobileNavChange = (nextNav: BottomNavTab) => {
    setMobileNav(nextNav)
    if (nextNav === "portfolio") setMode("portfolio")
    else if (nextNav === "market") setMode("market")
  }

  const handleFlowJump = (target: "market" | PortfolioStep) => {
    if (target === "market") {
      setMode("market")
      setMobileNav("market")
      return
    }
    setMode("portfolio")
    setMobileNav("portfolio")
    setPortfolioStep(target)
  }

  const activeFlowLabel =
    mode === "market"
      ? "Market Home"
      : (PORTFOLIO_FLOW_ITEMS.find((item) => item.step === portfolioStep)
          ?.label ?? "1. Portfolio Overview")

  const effectiveScale = zoomMode === "100" ? 1 : fitScale

  return (
    <div className="min-h-dvh w-full bg-[#ECEEE8]">
      {/* Mobile-native experience (< 640px): full-bleed native canvas without simulated hardware */}
      <div className="mx-auto flex h-dvh w-full max-w-[390px] flex-col sm:hidden">
        <MarketHomeScreen initialNav="portfolio" showIosChrome={false} />
      </div>

      {/* Desktop / Tablet presentation (>= 640px): studio iPhone 16 Pro hardware showcase */}
      <div className="hidden min-h-dvh flex-col sm:flex">
        <header className="sticky top-0 z-30 border-b border-[#E4E7DF] bg-[#F6F7F3]/90 backdrop-blur-xs">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
            <div className="flex items-center gap-2.5">
              <GentleMoneyLogo size={26} />
              <div>
                <span className="font-display text-[14.5px] font-semibold tracking-[-0.02em] text-[#20251F]">
                  Gentle Money
                </span>
                <span className="ml-2 hidden text-[12px] text-[#777E77] md:inline">
                  Track. Learn. Grow. · 390 × 844
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {mode !== "design-system" && (
                <div
                  role="group"
                  aria-label="Mockup viewport scale"
                  className="hidden items-center gap-0.5 rounded-full border border-[#E4E7DF] bg-[#ECEEE8] p-0.5 md:inline-flex"
                >
                  <button
                    type="button"
                    onClick={() => setZoomMode("fit")}
                    aria-pressed={zoomMode === "fit"}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                      zoomMode === "fit"
                        ? "bg-white font-semibold text-[#20251F] shadow-[0_1px_2px_rgba(32,37,31,0.06)]"
                        : "text-[#777E77] hover:text-[#20251F]"
                    )}
                  >
                    <Maximize2 className="size-3" strokeWidth={1.75} />
                    Fit
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomMode("100")}
                    aria-pressed={zoomMode === "100"}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                      zoomMode === "100"
                        ? "bg-white font-semibold text-[#20251F] shadow-[0_1px_2px_rgba(32,37,31,0.06)]"
                        : "text-[#777E77] hover:text-[#20251F]"
                    )}
                  >
                    1:1
                  </button>
                </div>
              )}

              <div
                role="tablist"
                aria-label="Workspace view"
                className="inline-flex items-center gap-1 rounded-full border border-[#E4E7DF] bg-[#ECEEE8] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "portfolio"}
                  onClick={() => handleDesktopSelect("portfolio")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all",
                    mode === "portfolio"
                      ? "bg-white font-semibold text-[#315B37] shadow-[0_1px_2px_rgba(32,37,31,0.06)]"
                      : "text-[#777E77] hover:text-[#20251F]"
                  )}
                >
                  <Briefcase className="size-3.5" strokeWidth={1.7} />
                  Portfolio Review
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "market"}
                  onClick={() => handleDesktopSelect("market")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all",
                    mode === "market"
                      ? "bg-white font-semibold text-[#315B37] shadow-[0_1px_2px_rgba(32,37,31,0.06)]"
                      : "text-[#777E77] hover:text-[#20251F]"
                  )}
                >
                  <Smartphone className="size-3.5" strokeWidth={1.7} />
                  Market Home
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "design-system"}
                  onClick={() => handleDesktopSelect("design-system")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all",
                    mode === "design-system"
                      ? "bg-white font-semibold text-[#315B37] shadow-[0_1px_2px_rgba(32,37,31,0.06)]"
                      : "text-[#777E77] hover:text-[#20251F]"
                  )}
                >
                  <Palette className="size-3.5" strokeWidth={1.7} />
                  Design System
                </button>
              </div>
            </div>
          </div>
        </header>

        {mode !== "design-system" ? (
          <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-5">
            {/* Top-right controls outside the mobile mockup: Replay Intro + Flow dropdown */}
            <div className="z-20 mb-3 flex items-center gap-2 self-end lg:absolute lg:top-5 lg:right-6 lg:mb-0">
              <button
                type="button"
                onClick={() => setIntroPlaybackKey((prev) => prev + 1)}
                aria-label="Replay Gentle Money logo intro"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DDE2D7] bg-white/95 px-3 text-[12px] font-medium text-[#20251F] shadow-[0_4px_14px_-4px_rgba(32,37,31,0.08)] transition-all hover:border-[#C9D2C2] hover:bg-white active:scale-[0.97]"
              >
                <RotateCcw
                  className="size-3.5 text-[#315B37]"
                  strokeWidth={1.8}
                />
                <span>Intro</span>
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Jump to screen in user flow"
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-[#DDE2D7] bg-white/95 px-3.5 text-[12px] font-medium text-[#20251F] shadow-[0_4px_14px_-4px_rgba(32,37,31,0.08)] transition-all hover:border-[#C9D2C2] hover:bg-white active:scale-[0.98]"
                  >
                    <GitBranch
                      className="size-3.5 text-[#315B37]"
                      strokeWidth={1.8}
                    />
                    <span className="text-[#777E77]">Flow</span>
                    <span className="font-semibold text-[#20251F]">
                      {activeFlowLabel}
                    </span>
                    <ChevronsUpDown
                      className="size-3.5 text-[#777E77]"
                      strokeWidth={1.75}
                    />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="!w-64 min-w-64 rounded-[16px] border border-[#E4E7DF] bg-white p-1.5 shadow-[0_16px_36px_-10px_rgba(32,37,31,0.16)] ring-0"
                >
                  <DropdownMenuLabel className="px-2.5 py-1 text-[10.5px] font-semibold tracking-wider text-[#777E77] uppercase">
                    Market
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => handleFlowJump("market")}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-[12.5px] focus:bg-[#EFF2EC]",
                      mode === "market"
                        ? "bg-[#EDF3EB] text-[#315B37]"
                        : "text-[#20251F]"
                    )}
                  >
                    <div>
                      <p className="font-semibold">Market Home</p>
                      <p className="text-[11px] text-[#777E77]">
                        All Assets · Indices · Stocks
                      </p>
                    </div>
                    {mode === "market" && (
                      <Check
                        className="size-3.5 text-[#315B37]"
                        strokeWidth={2}
                      />
                    )}
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="my-1.5 bg-[#F0F3ED]" />

                  <DropdownMenuLabel className="px-2.5 py-1 text-[10.5px] font-semibold tracking-wider text-[#777E77] uppercase">
                    Portfolio Review Flow
                  </DropdownMenuLabel>
                  {PORTFOLIO_FLOW_ITEMS.map((item) => {
                    const isSelected =
                      mode === "portfolio" && portfolioStep === item.step
                    return (
                      <DropdownMenuItem
                        key={item.step}
                        onClick={() => handleFlowJump(item.step)}
                        className={cn(
                          "flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-[12.5px] focus:bg-[#EFF2EC]",
                          isSelected
                            ? "bg-[#EDF3EB] text-[#315B37]"
                            : "text-[#20251F]"
                        )}
                      >
                        <div>
                          <p className="font-semibold">{item.label}</p>
                          <p className="text-[11px] text-[#777E77]">
                            {item.hint}
                          </p>
                        </div>
                        {isSelected && (
                          <Check
                            className="size-3.5 text-[#315B37]"
                            strokeWidth={2}
                          />
                        )}
                      </DropdownMenuItem>
                    )
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Subtle studio ambient stage behind iPhone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.72)_0%,rgba(236,238,232,0)_70%)]"
            />

            <IPhoneMockup scale={effectiveScale} className="relative z-10">
              <MarketHomeScreen
                controlledNav={mobileNav}
                onNavChange={handleMobileNavChange}
                controlledPortfolioStep={portfolioStep}
                onPortfolioStepChange={setPortfolioStep}
                onOpenDesignSystem={() => handleDesktopSelect("design-system")}
                showIosChrome={true}
                introPlaybackKey={introPlaybackKey}
              />
            </IPhoneMockup>

            <p className="relative z-10 mt-3.5 text-center text-[11.5px] text-[#777E77]">
              iPhone Viewport · 390 × 844 · Use the top-right Flow dropdown or
              navigate directly inside the app
            </p>
          </div>
        ) : (
          <DesignSystemShowcase
            onBackToPrototype={() => handleDesktopSelect("portfolio")}
          />
        )}
      </div>
    </div>
  )
}

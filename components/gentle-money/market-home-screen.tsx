"use client"

import * as React from "react"

import { AssetCategoryTabs } from "@/components/gentle-money/asset-category-tabs"
import {
  BottomNavigation,
  type BottomNavTab,
} from "@/components/gentle-money/bottom-navigation"
import { CrossAssetPulseSection } from "@/components/gentle-money/cross-asset-pulse-section"
import {
  DetailDrawer,
  type DetailSelection,
} from "@/components/gentle-money/detail-drawer"
import { LogoIntroOverlay } from "@/components/gentle-money/logo-intro-overlay"
import { MarketHeader } from "@/components/gentle-money/market-header"
import { MarketIntelligenceSection } from "@/components/gentle-money/market-intelligence-section"
import { MarketOverviewSection } from "@/components/gentle-money/market-overview-section"
import {
  PortfolioJourney,
  type PortfolioStep,
} from "@/components/gentle-money/portfolio/portfolio-journey"
import { StocksInFocusSection } from "@/components/gentle-money/stocks-in-focus-section"
import {
  MARKET_SESSIONS,
  type MarketCapFilter,
  type MarketSessionId,
  type StockFocusTab,
  type TimeframeId,
} from "@/lib/market-data"

interface MarketHomeScreenProps {
  initialNav?: BottomNavTab
  controlledNav?: BottomNavTab
  onNavChange?: (nav: BottomNavTab) => void
  controlledPortfolioStep?: PortfolioStep
  onPortfolioStepChange?: (step: PortfolioStep) => void
  onOpenDesignSystem?: () => void
  showIosChrome?: boolean
  introPlaybackKey?: number
}

export function MarketHomeScreen({
  initialNav = "portfolio",
  controlledNav,
  onNavChange,
  controlledPortfolioStep,
  onPortfolioStepChange,
  onOpenDesignSystem,
  showIosChrome = false,
  introPlaybackKey = 0,
}: MarketHomeScreenProps) {
  const [sessionId, setSessionId] = React.useState<MarketSessionId>("dec-10")
  const [timeframe, setTimeframe] = React.useState<TimeframeId>("1D")
  const [focusTab, setFocusTab] = React.useState<StockFocusTab>("gainers")
  const [marketCap, setMarketCap] = React.useState<MarketCapFilter>("large")
  const [internalNav, setInternalNav] = React.useState<BottomNavTab>(initialNav)
  const [portfolioBottomNavVisible, setPortfolioBottomNavVisible] =
    React.useState(true)
  const [drawerSelection, setDrawerSelection] =
    React.useState<DetailSelection>(null)

  const activeNav = controlledNav ?? internalNav
  const setActiveNav = React.useCallback(
    (nextNav: BottomNavTab) => {
      if (nextNav !== "market" && nextNav !== "portfolio") {
        return
      }
      if (controlledNav === undefined) {
        setInternalNav(nextNav)
      }
      onNavChange?.(nextNav)
    },
    [controlledNav, onNavChange]
  )

  const activeSession = React.useMemo(
    () =>
      MARKET_SESSIONS.find((item) => item.id === sessionId) ??
      MARKET_SESSIONS[0],
    [sessionId]
  )

  const showBottomNav = activeNav !== "portfolio" || portfolioBottomNavVisible

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#F7F8F5] text-[#20251F]">
      {/* Market Top Chrome */}
      {activeNav === "market" && (
        <div className="shrink-0 bg-white">
          <MarketHeader
            activeSession={activeSession}
            onSelectSession={setSessionId}
            onOpenDesignSystem={onOpenDesignSystem}
            showIosChrome={showIosChrome}
          />
          <AssetCategoryTabs activeCategory="all" />
        </div>
      )}

      {/* Portfolio Review Journey stays mounted so state & saved alerts persist across tab switches */}
      <div
        className={
          activeNav === "portfolio"
            ? "animate-gm-panel-in flex min-h-0 flex-1 flex-col"
            : "hidden"
        }
      >
        <PortfolioJourney
          onOpenMarket={() => setActiveNav("market")}
          onBottomNavVisibilityChange={setPortfolioBottomNavVisible}
          showIosChrome={showIosChrome}
          controlledStep={controlledPortfolioStep}
          onStepChange={onPortfolioStepChange}
        />
      </div>

      {/* Market Home Scrollable Canvas */}
      {activeNav === "market" && (
        <main className="animate-gm-panel-in no-scrollbar flex-1 overflow-y-auto pt-5 pb-32">
          <div className="space-y-6">
            <MarketOverviewSection
              indices={activeSession.indices}
              timeframe={timeframe}
              sessionDateLabel={activeSession.shortDate}
              onTimeframeChange={setTimeframe}
              onSelectIndex={(item) =>
                setDrawerSelection({ type: "index", item, timeframe })
              }
            />

            <StocksInFocusSection
              stocks={activeSession.stocks}
              activeTab={focusTab}
              onTabChange={setFocusTab}
              marketCap={marketCap}
              onMarketCapChange={setMarketCap}
              onSelectStock={(item) =>
                setDrawerSelection({ type: "stock", item })
              }
            />

            <MarketIntelligenceSection
              sectors={activeSession.sectors}
              listedStocksTotal={activeSession.listedStocksTotal}
              totalMarketCapText={activeSession.totalMarketCapText}
            />

            <CrossAssetPulseSection items={activeSession.crossAssets} />

            <footer className="px-4 pt-1 pb-2 text-center">
              <p className="text-[11px] leading-relaxed text-[#777E77]">
                {activeSession.fullDate} · {activeSession.sessionStatus}.
                Illustrative financial data for design preview — not live market
                quotes.
              </p>
            </footer>
          </div>
        </main>
      )}

      {/* Refined 3+1 Floating Bottom Navigation */}
      {showBottomNav && (
        <BottomNavigation
          activeTab={activeNav}
          onChange={setActiveNav}
          showIosChrome={showIosChrome}
        />
      )}

      {/* Scoped Mobile Detail Drawer */}
      <DetailDrawer
        selection={drawerSelection}
        onClose={() => setDrawerSelection(null)}
      />

      {/* Animated Botanical Rosette Brand Intro */}
      <LogoIntroOverlay key={introPlaybackKey} />
    </div>
  )
}

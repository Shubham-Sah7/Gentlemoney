"use client"

import * as React from "react"

import { AlertFailedScreen } from "@/components/gentle-money/portfolio/alert-failed-screen"
import { AlertSavedScreen } from "@/components/gentle-money/portfolio/alert-saved-screen"
import { AlertSetupScreen } from "@/components/gentle-money/portfolio/alert-setup-screen"
import { PortfolioOverviewScreen } from "@/components/gentle-money/portfolio/portfolio-overview-screen"
import { StocksCategoryScreen } from "@/components/gentle-money/portfolio/stocks-category-screen"
import { TcsHoldingScreen } from "@/components/gentle-money/portfolio/tcs-holding-screen"
import {
  calculateTriggerPrice,
  STOCK_HOLDINGS,
  type PortfolioAssetCategoryId,
  type PortfolioHoldingId,
  type SavedPriceAlert,
  type TcsChartRange,
} from "@/lib/portfolio-data"

export type PortfolioStep =
  | "overview"
  | "stocks"
  | "tcs"
  | "alert-setup"
  | "alert-saved"
  | "alert-failed"

type NavDirection = "forward" | "back" | "fade"

const STEP_ORDER: Record<PortfolioStep, number> = {
  overview: 1,
  stocks: 2,
  tcs: 3,
  "alert-setup": 4,
  "alert-saved": 5,
  "alert-failed": 6,
}

interface PortfolioJourneyProps {
  onBottomNavVisibilityChange?: (visible: boolean) => void
  showIosChrome?: boolean
  controlledStep?: PortfolioStep
  onStepChange?: (step: PortfolioStep) => void
  revealKey?: number
}

export function PortfolioJourney({
  onBottomNavVisibilityChange,
  showIosChrome = false,
  controlledStep,
  onStepChange,
  revealKey = 0,
}: PortfolioJourneyProps) {
  const [internalStep, setInternalStep] =
    React.useState<PortfolioStep>("overview")
  const [direction, setDirection] = React.useState<NavDirection>("fade")
  const [savedAlert, setSavedAlert] = React.useState<SavedPriceAlert | null>(
    null
  )
  const [draftDropPct, setDraftDropPct] = React.useState<number>(5)
  const [simulateFailure, setSimulateFailure] = React.useState<boolean>(false)
  const [isSaving, setIsSaving] = React.useState<boolean>(false)

  // Screen state lives here so going back returns people to what they left
  const [selectedCategory, setSelectedCategory] =
    React.useState<PortfolioAssetCategoryId | null>(null)
  const [expandedHolding, setExpandedHolding] =
    React.useState<PortfolioHoldingId | null>(null)
  const [tcsRange, setTcsRange] = React.useState<TcsChartRange>("3M")

  const step = controlledStep ?? internalStep
  const prevStepRef = React.useRef<PortfolioStep>(step)
  const scrollContainerRef = React.useRef<HTMLDivElement>(null)
  const scrollPositionsRef = React.useRef<
    Partial<Record<PortfolioStep, number>>
  >({})
  const isReturningRef = React.useRef(false)

  const showBottomNav =
    step === "overview" || step === "stocks" || step === "tcs"

  React.useEffect(() => {
    onBottomNavVisibilityChange?.(showBottomNav)
  }, [showBottomNav, onBottomNavVisibilityChange])

  React.useLayoutEffect(() => {
    if (prevStepRef.current !== step) {
      prevStepRef.current = step
      scrollContainerRef.current?.scrollTo({
        top: isReturningRef.current
          ? (scrollPositionsRef.current[step] ?? 0)
          : 0,
      })
      isReturningRef.current = false
    }
  }, [step])

  const navigate = React.useCallback(
    (nextStep: PortfolioStep, explicitDir?: NavDirection) => {
      const inferredDir =
        explicitDir ??
        (STEP_ORDER[nextStep] >= STEP_ORDER[step] ? "forward" : "back")
      setDirection(inferredDir)
      isReturningRef.current = inferredDir === "back"
      scrollPositionsRef.current[step] =
        scrollContainerRef.current?.scrollTop ?? 0
      if (controlledStep === undefined) {
        setInternalStep(nextStep)
      }
      onStepChange?.(nextStep)
    },
    [controlledStep, onStepChange, step]
  )

  const transitionClass =
    direction === "forward"
      ? "animate-gm-push"
      : direction === "back"
        ? "animate-gm-pop"
        : "animate-gm-panel-in"

  const buildAlertFromDraft = React.useCallback(
    (pct: number): SavedPriceAlert => {
      const tcs = STOCK_HOLDINGS[0]
      return {
        symbol: "TCS",
        referencePrice: tcs.currentPrice,
        dropPct: pct,
        triggerPrice: calculateTriggerPrice(tcs.currentPrice, pct),
        updatedAtLabel: "Active now",
      }
    },
    []
  )

  const handleOpenAlertSetup = () => {
    if (savedAlert) {
      setDraftDropPct(savedAlert.dropPct)
    } else if (!draftDropPct) {
      setDraftDropPct(5)
    }
    navigate("alert-setup", "forward")
  }

  const commitAlertSave = (shouldFail: boolean) => {
    setIsSaving(true)
    window.setTimeout(() => {
      setIsSaving(false)
      if (shouldFail) {
        navigate("alert-failed", "forward")
        return
      }

      setSavedAlert(buildAlertFromDraft(draftDropPct))
      navigate("alert-saved", "forward")
    }, 280)
  }

  const handleRetryFromFailure = () => {
    setSimulateFailure(false)
    commitAlertSave(false)
  }

  // Supports jumping directly to Alert Saved via external flow dropdown
  const displayedSavedAlert =
    savedAlert ??
    (step === "alert-saved" ? buildAlertFromDraft(draftDropPct) : null)

  return (
    <div
      ref={scrollContainerRef}
      className="no-scrollbar w-full flex-1 overflow-x-hidden overflow-y-auto bg-[#13261A]"
    >
      {step === "overview" && (
        <PortfolioOverviewScreen
          onSelectStocks={() => navigate("stocks", "forward")}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          showIosChrome={showIosChrome}
          transitionClass={transitionClass}
          revealKey={revealKey}
        />
      )}

      {step === "stocks" && (
        <StocksCategoryScreen
          onBack={() => navigate("overview", "back")}
          onSelectTcs={() => navigate("tcs", "forward")}
          expandedId={expandedHolding}
          onExpand={setExpandedHolding}
          savedAlert={savedAlert}
          showIosChrome={showIosChrome}
          transitionClass={transitionClass}
        />
      )}

      {step === "tcs" && (
        <TcsHoldingScreen
          onBack={() => navigate("stocks", "back")}
          range={tcsRange}
          onRangeChange={setTcsRange}
          onSetAlert={handleOpenAlertSetup}
          onEditAlert={handleOpenAlertSetup}
          savedAlert={savedAlert}
          showIosChrome={showIosChrome}
          transitionClass={transitionClass}
        />
      )}

      {step === "alert-setup" && (
        <AlertSetupScreen
          dropPct={draftDropPct}
          isEditing={savedAlert !== null}
          simulateFailure={simulateFailure}
          isSaving={isSaving}
          onChangeDropPct={setDraftDropPct}
          onToggleSimulateFailure={setSimulateFailure}
          onSave={() => commitAlertSave(simulateFailure)}
          onCancel={() => navigate("tcs", "back")}
          showIosChrome={showIosChrome}
          transitionClass={transitionClass}
        />
      )}

      {step === "alert-saved" && displayedSavedAlert && (
        <AlertSavedScreen
          alert={displayedSavedAlert}
          onViewHolding={() => {
            if (!savedAlert) setSavedAlert(displayedSavedAlert)
            navigate("tcs", "back")
          }}
          onEditAlert={() => {
            if (!savedAlert) setSavedAlert(displayedSavedAlert)
            setDraftDropPct(displayedSavedAlert.dropPct)
            navigate("alert-setup", "back")
          }}
          showIosChrome={showIosChrome}
          transitionClass={transitionClass}
        />
      )}

      {step === "alert-failed" && (
        <AlertFailedScreen
          pendingDropPct={draftDropPct}
          activeAlert={savedAlert}
          isRetrying={isSaving}
          onRetry={handleRetryFromFailure}
          onCancel={() => navigate("alert-setup", "back")}
          showIosChrome={showIosChrome}
          transitionClass={transitionClass}
        />
      )}
    </div>
  )
}

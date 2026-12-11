/**
 * Gentle Money — Portfolio Review Experience Data & Calculations
 * All figures follow the Portfolio Review assignment specification consistently.
 */

export type PortfolioAssetCategoryId =
  | "stocks"
  | "mutual-funds"
  | "fixed-deposits"
  | "gold"

export type PortfolioHoldingId = "tcs" | "hdfc-bank" | "reliance"

export type TcsChartRange = "1W" | "1M" | "3M" | "1Y"

export interface PortfolioSummary {
  investedValue: number
  currentValue: number
  totalGain: number
  overallReturnPct: number
}

export interface PortfolioCategoryAllocation {
  id: PortfolioAssetCategoryId
  name: string
  subtitle: string
  investedValue: number
  currentValue: number
  gain: number
  returnPct: number
  sharePct: number
  barColor: string
  clickableLabel?: string
}

export interface PortfolioStockHolding {
  id: PortfolioHoldingId
  symbol: string
  monogram: string
  company: string
  fullTitle: string
  exchange: "NSE"
  shares: number
  avgBuyPrice: number
  currentPrice: number
  investedValue: number
  currentValue: number
  gain: number
  returnPct: number
  badgeClass: string
}

export interface SavedPriceAlert {
  symbol: "TCS"
  referencePrice: number
  dropPct: number
  triggerPrice: number
  updatedAtLabel: string
}

export const PORTFOLIO_OVERVIEW_SUMMARY: PortfolioSummary = {
  investedValue: 1_000_000,
  currentValue: 1_062_000,
  totalGain: 62_000,
  overallReturnPct: 6.2,
}

export const PORTFOLIO_CATEGORIES: PortfolioCategoryAllocation[] = [
  {
    id: "stocks",
    name: "Stocks",
    subtitle: "3 NSE equities",
    investedValue: 500_000,
    currentValue: 540_000,
    gain: 40_000,
    returnPct: 8.0,
    sharePct: 50.8,
    barColor: "#315B37",
    clickableLabel: "View holdings",
  },
  {
    id: "mutual-funds",
    name: "Mutual Funds",
    subtitle: "Core equity & flexi cap",
    investedValue: 255_000,
    currentValue: 270_000,
    gain: 15_000,
    returnPct: 5.9,
    sharePct: 25.4,
    barColor: "#7FA26F",
  },
  {
    id: "fixed-deposits",
    name: "Fixed Deposits",
    subtitle: "Cumulative term deposits",
    investedValue: 195_000,
    currentValue: 200_000,
    gain: 5_000,
    returnPct: 2.6,
    sharePct: 18.8,
    barColor: "#BAC6B5",
  },
  {
    id: "gold",
    name: "Gold",
    subtitle: "Sovereign & digital gold",
    investedValue: 50_000,
    currentValue: 52_000,
    gain: 2_000,
    returnPct: 4.0,
    sharePct: 4.9,
    barColor: "#C5A358",
  },
]

export const STOCKS_CATEGORY_SUMMARY = {
  investedValue: 500_000,
  currentValue: 540_000,
  totalGain: 40_000,
  returnPct: 8.0,
}

export const STOCK_HOLDINGS: PortfolioStockHolding[] = [
  {
    id: "tcs",
    symbol: "TCS",
    monogram: "TC",
    company: "Tata Consultancy Services",
    fullTitle: "Tata Consultancy Services (TCS)",
    exchange: "NSE",
    shares: 50,
    avgBuyPrice: 4000,
    currentPrice: 4160,
    investedValue: 200_000,
    currentValue: 208_000,
    gain: 8_000,
    returnPct: 4.0,
    badgeClass: "bg-[#EEF1F5] text-[#2B4360] border-[#DDE3EC]",
  },
  {
    id: "hdfc-bank",
    symbol: "HDFC Bank",
    monogram: "HB",
    company: "HDFC Bank Ltd.",
    fullTitle: "HDFC Bank Ltd.",
    exchange: "NSE",
    shares: 100,
    avgBuyPrice: 1500,
    currentPrice: 1700,
    investedValue: 150_000,
    currentValue: 170_000,
    gain: 20_000,
    returnPct: 13.3,
    badgeClass: "bg-[#EEF3EC] text-[#315B37] border-[#DCE5D9]",
  },
  {
    id: "reliance",
    symbol: "Reliance Industries",
    monogram: "RI",
    company: "Reliance Industries Ltd.",
    fullTitle: "Reliance Industries Ltd.",
    exchange: "NSE",
    shares: 100,
    avgBuyPrice: 1500,
    currentPrice: 1620,
    investedValue: 150_000,
    currentValue: 162_000,
    gain: 12_000,
    returnPct: 8.0,
    badgeClass: "bg-[#F4F1EA] text-[#5B492E] border-[#E7E1D5]",
  },
]

export const TCS_PERFORMANCE_SERIES: Record<
  TcsChartRange,
  Array<{ label: string; price: number }>
> = {
  "1W": [
    { label: "Mon", price: 4095 },
    { label: "Tue", price: 4118 },
    { label: "Wed", price: 4104 },
    { label: "Thu", price: 4142 },
    { label: "Fri", price: 4160 },
  ],
  "1M": [
    { label: "W1", price: 3988 },
    { label: "W2", price: 4035 },
    { label: "W3", price: 4072 },
    { label: "W4", price: 4050 },
    { label: "W5", price: 4115 },
    { label: "Now", price: 4160 },
  ],
  "3M": [
    { label: "Sep", price: 3910 },
    { label: "Oct", price: 3965 },
    { label: "Oct Mid", price: 4020 },
    { label: "Nov", price: 3992 },
    { label: "Nov Mid", price: 4088 },
    { label: "Dec", price: 4160 },
  ],
  "1Y": [
    { label: "Q1", price: 3780 },
    { label: "Q2", price: 3860 },
    { label: "Q3", price: 3945 },
    { label: "Avg", price: 4000 },
    { label: "Nov", price: 4090 },
    { label: "Dec", price: 4160 },
  ],
}

export const ALERT_DROP_PRESETS = [3, 5, 10] as const

export function calculateTriggerPrice(
  referencePrice: number,
  dropPct: number
): number {
  const raw = referencePrice * (1 - dropPct / 100)
  return Math.round(raw * 100) / 100
}

/**
 * Formats INR amounts using Indian numbering (lakhs/crores), omitting
 * trailing .00 for whole rupee figures while preserving paise when non-zero.
 */
export function formatInrCompact(value: number): string {
  const abs = Math.abs(value)
  const isWhole = Math.abs(abs - Math.round(abs)) < 0.001
  const formatted = (isWhole ? Math.round(abs) : abs).toLocaleString("en-IN", {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  })
  return `${value < 0 ? "-" : ""}₹${formatted}`
}

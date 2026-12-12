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
    barColor: "#5FB56A",
    clickableLabel: "View holdings",
  },
  {
    id: "mutual-funds",
    name: "Mutual Funds",
    subtitle: "Core equity & flexi cap",
    investedValue: 250_000,
    currentValue: 270_000,
    gain: 20_000,
    returnPct: 8.0,
    sharePct: 25.4,
    barColor: "#C7DE8F",
  },
  {
    id: "fixed-deposits",
    name: "Fixed Deposits",
    subtitle: "Cumulative term deposits",
    investedValue: 200_000,
    currentValue: 200_000,
    gain: 0,
    returnPct: 0,
    sharePct: 18.8,
    barColor: "#8DB4F7",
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
    barColor: "#F2C14E",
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
    badgeClass: "bg-[#EEF3EC] text-[#2F5D1E] border-[#DEE3D9]",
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

export interface TcsPricePoint {
  /** Full period name, shown above the price while a point is pressed. */
  label: string
  /** The two lines of text under the point. */
  tick: [string, string]
  price: number
}

/** Sample history ending Thu 10 Dec 2026. Each point is one whole period. */
export const TCS_PERFORMANCE_SERIES: Record<
  TcsChartRange,
  { caption: string; points: TcsPricePoint[] }
> = {
  "1W": {
    caption: "Daily price, last 5 trading days",
    points: [
      { label: "Fri 4 Dec", tick: ["Fri", "4 Dec"], price: 4095 },
      { label: "Mon 7 Dec", tick: ["Mon", "7 Dec"], price: 4118 },
      { label: "Tue 8 Dec", tick: ["Tue", "8 Dec"], price: 4104 },
      { label: "Wed 9 Dec", tick: ["Wed", "9 Dec"], price: 4142 },
      { label: "Thu 10 Dec", tick: ["Thu", "10 Dec"], price: 4160 },
    ],
  },
  "1M": {
    caption: "Weekly price, last 4 weeks",
    points: [
      { label: "week to 19 Nov", tick: ["19", "Nov"], price: 4035 },
      { label: "week to 26 Nov", tick: ["26", "Nov"], price: 4072 },
      { label: "week to 3 Dec", tick: ["3", "Dec"], price: 4050 },
      { label: "week to 10 Dec", tick: ["10", "Dec"], price: 4160 },
    ],
  },
  "3M": {
    caption: "Weekly price, last 12 weeks",
    points: [
      { label: "week to 24 Sep", tick: ["24", "Sep"], price: 3938 },
      { label: "week to 1 Oct", tick: ["1", "Oct"], price: 3965 },
      { label: "week to 8 Oct", tick: ["8", "Oct"], price: 3980 },
      { label: "week to 15 Oct", tick: ["15", "Oct"], price: 4020 },
      { label: "week to 22 Oct", tick: ["22", "Oct"], price: 4035 },
      { label: "week to 29 Oct", tick: ["29", "Oct"], price: 4006 },
      { label: "week to 5 Nov", tick: ["5", "Nov"], price: 3992 },
      { label: "week to 12 Nov", tick: ["12", "Nov"], price: 3988 },
      { label: "week to 19 Nov", tick: ["19", "Nov"], price: 4035 },
      { label: "week to 26 Nov", tick: ["26", "Nov"], price: 4072 },
      { label: "week to 3 Dec", tick: ["3", "Dec"], price: 4050 },
      { label: "week to 10 Dec", tick: ["10", "Dec"], price: 4160 },
    ],
  },
  "1Y": {
    caption: "Monthly price, Jan to Dec",
    points: [
      { label: "January 2026", tick: ["Jan", "’26"], price: 3780 },
      { label: "February 2026", tick: ["Feb", "’26"], price: 3815 },
      { label: "March 2026", tick: ["Mar", "’26"], price: 3860 },
      { label: "April 2026", tick: ["Apr", "’26"], price: 3842 },
      { label: "May 2026", tick: ["May", "’26"], price: 3895 },
      { label: "June 2026", tick: ["Jun", "’26"], price: 3945 },
      { label: "July 2026", tick: ["Jul", "’26"], price: 3920 },
      { label: "August 2026", tick: ["Aug", "’26"], price: 3905 },
      { label: "September 2026", tick: ["Sep", "’26"], price: 3938 },
      { label: "October 2026", tick: ["Oct", "’26"], price: 4006 },
      { label: "November 2026", tick: ["Nov", "’26"], price: 4072 },
      { label: "December 2026", tick: ["Dec", "’26"], price: 4160 },
    ],
  },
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

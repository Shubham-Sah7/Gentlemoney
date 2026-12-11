/**
 * Gentle Money Visual Design System — Canonical Tokens & Rules
 * Single source of truth used across UI components and the Design System spec view.
 */

export type ColorToken = {
  name: string
  token: string
  hex: string
  usage: string
  contrastNote?: string
}

export const COLOR_PALETTE: ColorToken[] = [
  {
    name: "Canvas Background",
    token: "--gm-bg",
    hex: "#F7F8F5",
    usage: "Primary app canvas, subtle muted surface behind cards",
  },
  {
    name: "Primary Green",
    token: "--gm-green",
    hex: "#315B37",
    usage: "Active navigation indicator, primary pills, key brand accents",
    contrastNote: "7.8:1 on #FFFFFF",
  },
  {
    name: "Secondary Sage",
    token: "--gm-sage",
    hex: "#91AD83",
    usage: "Profile badge tint, secondary chart accents, focus rings",
  },
  {
    name: "Dark Text",
    token: "--gm-ink",
    hex: "#20251F",
    usage: "Headings, index values, tickers, primary financial numerals",
    contrastNote: "14.4:1 on #F7F8F5",
  },
  {
    name: "Secondary Text",
    token: "--gm-muted",
    hex: "#777E77",
    usage: "Company names, timestamps, labels, inactive nav items",
    contrastNote: "4.6:1 on #FFFFFF",
  },
  {
    name: "Card Surface",
    token: "--gm-surface",
    hex: "#FFFFFF",
    usage: "Index cards, stock discovery container, sector intelligence card",
  },
  {
    name: "Hairline Border",
    token: "--gm-border",
    hex: "#E9ECE6",
    usage: "1px card boundaries replacing heavy shadows and dark dividers",
  },
  {
    name: "Positive Movement",
    token: "--gm-pos",
    hex: "#2E6A40",
    usage:
      "Muted green gains, advancing stocks, upward sparklines (#EBF4ED fill)",
  },
  {
    name: "Negative Movement",
    token: "--gm-neg",
    hex: "#B24644",
    usage:
      "Muted red declines, declining stocks, downward sparklines (#FBEFEF fill)",
  },
]

export const TYPOGRAPHY_SCALE = [
  {
    role: "Hero Wealth Display",
    spec: "Plus Jakarta Sans · 36px SemiBold (600) · -0.035em",
    sample: "₹10,62,000.00",
    classes:
      "font-display font-financial text-[28px] font-semibold tracking-[-0.035em] text-[#20251F]",
  },
  {
    role: "Section Heading",
    spec: "Plus Jakarta Sans · 18px SemiBold (600) · -0.02em",
    sample: "Market Overview",
    classes:
      "font-display text-[17px] font-semibold tracking-[-0.015em] text-[#20251F]",
  },
  {
    role: "Index Value",
    spec: "Plus Jakarta Sans · 18–21px SemiBold (600) · Tabular",
    sample: "24,618.40",
    classes:
      "font-display font-financial text-[18px] font-semibold tracking-[-0.02em] text-[#20251F]",
  },
  {
    role: "Row Primary / Ticker",
    spec: "Inter · 14px SemiBold (600) · -0.01em",
    sample: "BAJAJHLDNG",
    classes: "text-[14px] font-semibold tracking-[-0.01em] text-[#20251F]",
  },
  {
    role: "Financial Price",
    spec: "Inter · 14px SemiBold (600) · Tabular Nums",
    sample: "₹11,833.00",
    classes: "text-[14px] font-semibold text-[#20251F] font-financial",
  },
  {
    role: "Supporting Description",
    spec: "Inter · 12px Regular (400) · #777E77",
    sample: "Bajaj Holdings & Investment Ltd.",
    classes: "text-[12px] font-normal text-[#777E77]",
  },
  {
    role: "Movement Pill & Micro Label",
    spec: "Inter · 11.5px Medium (500) · Tabular Nums",
    sample: "+3.58%  ·  666 stocks",
    classes: "text-[11.5px] font-medium text-[#2E6A40] font-financial",
  },
]

export const SPACING_SCALE = [
  { token: "0.5x", px: "4px", usage: "Micro label-to-value gap inside rows" },
  {
    token: "1x",
    px: "8px",
    usage: "Chip gaps, icon-to-text gap, compact card stack",
  },
  {
    token: "1.5x",
    px: "12px",
    usage: "Grid gutter between 2-col index cards, row vertical pad",
  },
  {
    token: "2x",
    px: "16px",
    usage: "Screen horizontal margin, card internal padding",
  },
  {
    token: "3x",
    px: "24px",
    usage: "Rhythmic vertical spacing between screen sections",
  },
  {
    token: "4x",
    px: "32px",
    usage: "Drawer padding & breathing room above floating dock",
  },
]

export const RADIUS_SCALE = [
  {
    name: "Control / CTA",
    px: "14px",
    usage: "Buttons, summary tiles, filter chips",
  },
  {
    name: "Index Sub-card",
    px: "16px",
    usage: "NIFTY 50, SENSEX, NIFTY BANK, NIFTY 500",
  },
  {
    name: "Primary Card",
    px: "17px",
    usage: "Grouped holdings, categories, alert cards",
  },
  {
    name: "Drawer & Bottom Dock",
    px: "20px",
    usage: "Detail drawer and floating bottom navigation",
  },
]

export const DESIGN_GUARDRAILS = {
  do: [
    "Use 1px #E9ECE6 borders on #FFFFFF cards over #F7F8F5 canvas",
    "Enforce tabular numerals on every price, index, count, and % delta",
    "Keep positive (#2E6A40) and negative (#B24644) indicators calm and editorial",
    "Reserve horizontal scrolling strictly for category tabs and asset stacks",
    "Maintain 104px bottom clearance so the floating dock never hides rows",
  ],
  avoid: [
    "Purple gradients or decorative ambient status-bar glows",
    "Heavy frosted glassmorphism blurring underlying text",
    "Generic 3D glossy icons or AI-generated illustrations",
    "Card-inside-card nesting or heavy drop shadows",
    "Oversized display numerals that break mobile 390px scannability",
  ],
}

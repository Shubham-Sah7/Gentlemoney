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
    hex: "#F4F6F1",
    usage: "Tiles and controls that sit on a white sheet",
  },
  {
    name: "Forest",
    token: "--gm-forest",
    hex: "#13261A",
    usage: "Portfolio screen tops, market breadth band, selected chips",
    contrastNote: "16:1 with #FFFFFF",
  },
  {
    name: "Primary Green",
    token: "--gm-green",
    hex: "#2F5D1E",
    usage: "Main buttons, text links, focus outlines",
    contrastNote: "7.8:1 on #FFFFFF",
  },
  {
    name: "Secondary Sage",
    token: "--gm-sage",
    hex: "#A9C088",
    usage: "Profile badge tint, secondary chart accents, focus rings",
  },
  {
    name: "Dark Text",
    token: "--gm-ink",
    hex: "#141A13",
    usage: "Headings, index values, tickers, primary financial numerals",
    contrastNote: "16.3:1 on #F4F6F1",
  },
  {
    name: "Secondary Text",
    token: "--gm-muted",
    hex: "#5F675C",
    usage: "Company names, timestamps, labels, inactive nav items",
    contrastNote: "6.7:1 on #FFFFFF",
  },
  {
    name: "Sheet Surface",
    token: "--gm-surface",
    hex: "#FFFFFF",
    usage: "Market Home background and the sheets over forest",
  },
  {
    name: "Hairline Border",
    token: "--gm-border",
    hex: "#E6E9E2",
    usage: "Popover edges and logo outlines",
  },
  {
    name: "Positive Movement",
    token: "--gm-pos",
    hex: "#198038",
    usage:
      "Muted green gains, advancing stocks, upward sparklines (#E6F4E1 fill)",
  },
  {
    name: "Negative Movement",
    token: "--gm-neg",
    hex: "#C93A32",
    usage:
      "Muted red declines, declining stocks, downward sparklines (#FBEDEB fill)",
  },
]

export const TYPOGRAPHY_SCALE = [
  {
    role: "Hero Wealth Display",
    spec: "Figtree · 46–50px Medium (500) · -0.045em · faded decimals",
    sample: "₹10,62,000.00",
    classes: "font-display text-[40px] font-medium tracking-[-0.045em]",
  },
  {
    role: "Section Heading",
    spec: "Figtree · 19px Medium (500) · -0.015em",
    sample: "What you own",
    classes:
      "font-display text-[19px] font-medium tracking-[-0.015em] text-[#141A13]",
  },
  {
    role: "Index Value",
    spec: "Figtree · 20–30px Medium (500) · -0.03em",
    sample: "24,618.40",
    classes:
      "font-display text-[22px] font-medium tracking-[-0.02em] text-[#141A13]",
  },
  {
    role: "Row Primary / Ticker",
    spec: "Figtree · 15px Medium (500) · -0.01em",
    sample: "BAJAJHLDNG",
    classes: "text-[15px] font-medium tracking-[-0.01em] text-[#141A13]",
  },
  {
    role: "Financial Price",
    spec: "Figtree · 15px Medium (500) · Tabular Nums",
    sample: "₹11,833.00",
    classes: "text-[15px] font-medium text-[#141A13] font-financial",
  },
  {
    role: "Supporting Description",
    spec: "Figtree · 13px Regular (400) · #5F675C",
    sample: "Bajaj Holdings & Investment Ltd.",
    classes: "text-[13px] font-normal text-[#5F675C]",
  },
  {
    role: "Movement & Small Label",
    spec: "Figtree · 12.5px Medium (500) · Tabular Nums",
    sample: "+3.58%  ·  666 stocks",
    classes: "text-[12.5px] font-medium text-[#198038] font-financial",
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
    name: "Logo / Icon Tile",
    px: "10px",
    usage: "Stock logos and category icons",
  },
  {
    name: "Index Chip",
    px: "16px",
    usage: "Index switcher, rows, popovers",
  },
  {
    name: "Detail Tile",
    px: "20px",
    usage: "Position details and alert summaries",
  },
  {
    name: "Asset Tile",
    px: "24px",
    usage: "Asset, sector and cross-market tiles",
  },
  {
    name: "Screen Sheet",
    px: "32px",
    usage: "White sheets that meet the forest background",
  },
  {
    name: "Button",
    px: "Full",
    usage: "Buttons, filters, presets and the dock",
  },
]

export const DESIGN_GUARDRAILS = {
  do: [
    "Lead each screen with one large number, then a white sheet over forest",
    "Enforce tabular numerals on every price, index, count, and % delta",
    "Keep positive (#198038) and negative (#C93A32) indicators calm and editorial",
    "Reserve horizontal scrolling strictly for category tabs and asset stacks",
    "Maintain 104px bottom clearance so the floating dock never hides rows",
  ],
  avoid: [
    "Gradients or glows behind numbers",
    "Heavy frosted glassmorphism blurring underlying text",
    "Generic 3D glossy icons or AI-generated illustrations",
    "Card-inside-card nesting or heavy drop shadows",
    "More than one oversized number on a screen",
  ],
}

"use client"

import * as React from "react"
import Image from "next/image"
import {
  ArrowsLeftRight,
  Bank,
  Bell,
  BellRinging,
  Briefcase,
  Car,
  CaretDown,
  CaretUp,
  ChartLineUp,
  ChartPieSlice,
  Coins,
  Cpu,
  CurrencyDollar,
  Factory,
  Lightning,
  MagnifyingGlass,
  Newspaper,
  Pill,
  TrendUp,
  TShirt,
  Vault,
  type Icon,
} from "@phosphor-icons/react"

import type { BottomNavTab } from "@/components/gentle-money/bottom-navigation"
import type { MarketIndexItem, SectorIconKey } from "@/lib/market-data"
import type { PortfolioAssetCategoryId } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface BrandLogoConfig {
  src: string
  fit: "cover" | "contain"
  clipCircle?: boolean
}

/**
 * Official stock and index emblems sourced from Groww CDN and stored
 * locally in public/logos for zero-latency, offline-safe rendering.
 */
const STOCK_LOGO_MAP: Record<string, BrandLogoConfig> = {
  TCS: { src: "/logos/TCS.webp", fit: "cover" },
  HDFCBANK: { src: "/logos/HDFCBANK.webp", fit: "cover" },
  "HDFC BANK": { src: "/logos/HDFCBANK.webp", fit: "cover" },
  RELIANCE: { src: "/logos/RELIANCE.webp", fit: "contain" },
  "RELIANCE INDUSTRIES": { src: "/logos/RELIANCE.webp", fit: "contain" },
  BAJAJHLDNG: { src: "/logos/BAJAJHLDNG.webp", fit: "cover" },
  ADANIENSOL: { src: "/logos/ADANIENSOL.webp", fit: "contain" },
  TRENT: { src: "/logos/TRENT.webp", fit: "cover" },
  BEL: { src: "/logos/BEL.webp", fit: "contain" },
  INFY: { src: "/logos/INFY.webp", fit: "cover" },
  INDUSINDBK: { src: "/logos/INDUSINDBK.webp", fit: "cover" },
  DIXON: { src: "/logos/DIXON.webp", fit: "contain" },
  PERSISTENT: { src: "/logos/PERSISTENT.webp", fit: "contain" },
  SUZLON: { src: "/logos/SUZLON.webp", fit: "contain" },
  COFORGE: { src: "/logos/COFORGE.webp", fit: "cover" },
  KALYANKJIL: { src: "/logos/KALYANKJIL.webp", fit: "cover" },
  KPIL: { src: "/logos/KPIL.webp", fit: "cover" },
  WELSPUNLIV: {
    src: "/logos/WELSPUNLIV.webp",
    fit: "cover",
    clipCircle: true,
  },
  TANLA: { src: "/logos/TANLA.webp", fit: "cover" },
  RBLBANK: { src: "/logos/RBLBANK.webp", fit: "contain" },
}

/**
 * Official Gentle Money 6-petal rosette mark from gentle.money.
 */
export function GentleMoneyLogo({
  size = 28,
  variant = "mark",
  rotationDeg = 0,
  className,
}: {
  size?: number
  variant?: "mark" | "badge"
  rotationDeg?: number
  className?: string
}) {
  const rosette = (
    <svg
      viewBox="0 0 46 48"
      className={variant === "badge" ? "size-[62%]" : "size-full"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M44.9325 30.9127L43.7498 26.7353C43.257 24.994 43.2461 23.1585 43.7189 21.4119L44.9225 16.9634C45.88 13.424 43.6772 9.80795 39.9958 8.87452L35.6364 7.76938C33.8193 7.30833 32.1593 6.40017 30.8196 5.13379L27.4096 1.90903C24.6967 -0.656829 20.3337 -0.633297 17.6507 1.9622L14.474 5.03444C13.1497 6.31563 11.5005 7.24209 9.68889 7.72232L5.07537 8.94511C1.40488 9.91777 -0.755293 13.5574 0.244016 17.0863L1.42667 21.2646C1.91951 23.0059 1.93041 24.8414 1.45753 26.588L0.254 31.0365C-0.703558 34.5759 1.49928 38.1919 5.18066 39.1254L9.54004 40.2305C11.3571 40.6916 13.0172 41.5997 14.3569 42.8661L17.7669 46.0909C20.4798 48.6567 24.8428 48.6332 27.5258 46.0386L30.7025 42.9663C32.0268 41.6851 33.6759 40.7587 35.4876 40.2785L40.1011 39.0548C43.7716 38.0813 45.9318 34.4416 44.9325 30.9136V30.9127ZM32.6712 28.4837C31.6682 28.2693 30.9739 29.4206 31.6655 30.1501L37.1095 35.8893C37.4208 36.2179 37.3555 36.7356 36.9707 36.9822C34.118 38.8116 31.1509 40.4702 28.0867 41.9492L27.0674 42.4417C26.6508 42.643 26.1462 42.4373 26.0064 42.0111L23.5866 34.6273C23.278 33.686 21.893 33.6842 21.5808 34.6238L19.1274 42.0207C18.9867 42.4443 18.4875 42.6482 18.0727 42.4512C14.9968 40.9931 12.0161 39.3555 9.14976 37.5461L8.19674 36.9447C7.80736 36.699 7.74019 36.1769 8.05514 35.8475L13.5046 30.1431C14.1989 29.4162 13.5082 28.2623 12.5044 28.4732L4.60703 30.1309C4.15503 30.2259 3.72117 29.9122 3.69122 29.4685C3.46794 26.181 3.45524 22.8839 3.65401 19.5955L3.72027 18.5017C3.7475 18.0555 4.18407 17.7382 4.6388 17.835L12.508 19.5145C13.511 19.7289 14.2053 18.5776 13.5137 17.8481L8.06967 12.1089C7.75835 11.7803 7.8237 11.2626 8.20854 11.0159C11.0612 9.18653 14.0283 7.52796 17.0925 6.04806L18.1118 5.55563C18.5284 5.3543 19.033 5.55999 19.1728 5.98618L21.5926 13.37C21.9012 14.3113 23.2862 14.313 23.5984 13.3735L26.0518 5.97659C26.1925 5.55301 26.6917 5.34907 27.1065 5.54604C30.1833 7.00415 33.1622 8.64181 36.0276 10.4503L36.9825 11.0525C37.3718 11.2983 37.439 11.8204 37.1241 12.1498L31.6746 17.8542C30.9803 18.581 31.671 19.735 32.6748 19.5241L40.5722 17.8664C41.0242 17.7714 41.458 18.0851 41.488 18.5288C41.7113 21.8163 41.724 25.1134 41.5252 28.4009L41.4589 29.4947C41.4317 29.9409 40.9951 30.2582 40.5404 30.1614L32.6712 28.4819V28.4837Z"
      />
    </svg>
  )

  const rotationStyle: React.CSSProperties | undefined =
    rotationDeg !== 0
      ? { transform: `rotate(${rotationDeg}deg)` }
      : { transform: "rotate(0deg)" }

  if (variant === "badge") {
    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-[9px] border border-[#E6E9E2] bg-white text-[#2F5D1E] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          className
        )}
        style={{ width: size, height: size, ...rotationStyle }}
        aria-hidden="true"
      >
        {rosette}
      </span>
    )
  }

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center text-[#2F5D1E] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
        className
      )}
      style={{ width: size, height: size, ...rotationStyle }}
      aria-hidden="true"
    >
      {rosette}
    </span>
  )
}

export function StockBrandIcon({
  symbol,
  monogram,
  className,
}: {
  symbol: string
  monogram: string
  className?: string
}) {
  const [imgError, setImgError] = React.useState(false)
  const key = symbol.trim().toUpperCase()
  const logo = STOCK_LOGO_MAP[key]

  if (logo && !imgError) {
    return (
      <span
        className={cn(
          "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#E6E9E2] bg-white",
          className
        )}
      >
        {logo.clipCircle ? (
          <span className="size-[82%] overflow-hidden rounded-full">
            <Image
              src={logo.src}
              alt={`${symbol} logo`}
              width={40}
              height={40}
              unoptimized
              onError={() => setImgError(true)}
              className="size-full scale-[1.12] object-cover"
            />
          </span>
        ) : (
          <Image
            src={logo.src}
            alt={`${symbol} logo`}
            width={40}
            height={40}
            unoptimized
            onError={() => setImgError(true)}
            className={cn(
              "size-full",
              logo.fit === "cover" ? "object-cover" : "object-contain p-1.5"
            )}
          />
        )}
      </span>
    )
  }

  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[#E6E9E2] bg-white text-[11.5px] font-medium tracking-wide text-[#2F5D1E]",
        className
      )}
    >
      {monogram}
    </span>
  )
}

function NsePrismCrest() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="size-[19px]"
      fill="none"
      aria-hidden="true"
    >
      <polygon points="14,3 19.5,6.8 14,10.5 8.5,6.8" fill="#E35D25" />
      <polygon points="19.5,6.8 24,13 18.2,14.2 14,10.5" fill="#F29B2E" />
      <polygon points="24,13 21.5,20.5 16.5,17.2 18.2,14.2" fill="#2A398D" />
      <polygon points="21.5,20.5 14,24.5 14,18.2 16.5,17.2" fill="#D43B32" />
      <polygon points="14,24.5 6.5,20.5 11.5,17.2 14,18.2" fill="#1E2B6B" />
      <polygon points="6.5,20.5 4,13 9.8,14.2 11.5,17.2" fill="#F29B2E" />
      <polygon points="4,13 8.5,6.8 14,10.5 9.8,14.2" fill="#C9332B" />
      <polygon
        points="14,10.5 18.2,14.2 16.5,17.2 11.5,17.2 9.8,14.2"
        fill="#FFFFFF"
      />
    </svg>
  )
}

export function ExchangeMark({
  exchange,
  indexId,
}: {
  exchange: "NSE" | "BSE"
  indexId?: MarketIndexItem["id"]
}) {
  const [imgError, setImgError] = React.useState(false)

  const isFullBleed = indexId === "nifty-bank"
  const src =
    indexId === "sensex" || exchange === "BSE"
      ? "/logos/GIDXBSESN.png"
      : indexId === "nifty-bank"
        ? "/logos/NIFTYBANK.png"
        : indexId === "nifty-500"
          ? "/logos/NSE.png"
          : "/logos/GIDXNIFTY.png"

  if (!imgError) {
    return (
      <span
        className="relative inline-flex size-7.5 shrink-0 items-center justify-center overflow-hidden rounded-[9px] border border-[#E6E9E2] bg-white"
        aria-hidden="true"
      >
        <Image
          src={src}
          alt=""
          width={30}
          height={30}
          unoptimized
          onError={() => setImgError(true)}
          className={cn(
            "size-full",
            isFullBleed ? "object-cover" : "object-contain p-1"
          )}
        />
      </span>
    )
  }

  if (indexId === "sensex" || exchange === "BSE") {
    return (
      <span
        className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-[9px] border border-[#E6E9E2] bg-white"
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 28" className="size-5" fill="none">
          <path
            d="M4.5 15.2H8.4C9.5 15.2 10.2 14.6 10.2 13.7C10.2 13 9.7 12.5 8.8 12.4C9.5 12.1 9.9 11.6 9.9 10.9C9.9 10 9.2 9.4 8.1 9.4H4.5V15.2ZM5.9 11.8V10.5H7.7C8.2 10.5 8.5 10.7 8.5 11.1C8.5 11.5 8.2 11.8 7.7 11.8H5.9ZM5.9 14.1V12.8H7.9C8.5 12.8 8.8 13.1 8.8 13.5C8.8 13.9 8.5 14.1 7.9 14.1H5.9Z"
            fill="#1D4E9E"
          />
          <path
            d="M11 13.5C11.1 14.6 12 15.3 13.5 15.3C15.1 15.3 16 14.6 16 13.5C16 12.4 15.2 12 13.8 11.7C12.8 11.5 12.5 11.3 12.5 10.9C12.5 10.5 12.9 10.3 13.5 10.3C14.1 10.3 14.5 10.6 14.6 11.1H15.9C15.8 10 14.9 9.3 13.5 9.3C12 9.3 11.1 10 11.1 11C11.1 12.1 11.9 12.5 13.3 12.8C14.3 13 14.6 13.2 14.6 13.6C14.6 14 14.2 14.3 13.5 14.3C12.8 14.3 12.4 14 12.3 13.5H11Z"
            fill="#1D4E9E"
          />
          <path
            d="M17.1 15.2H21.6V14.1H18.5V12.8H21.1V11.7H18.5V10.5H21.5V9.4H17.1V15.2Z"
            fill="#1D4E9E"
          />
          <path d="M21 6.2L23.8 7.8L21.7 9.6L21 6.2Z" fill="#DF3B2E" />
          <path
            d="M4.5 18.2H23.5"
            stroke="#1D4E9E"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeOpacity="0.25"
          />
        </svg>
      </span>
    )
  }

  return (
    <span
      className="relative inline-flex size-7.5 shrink-0 items-center justify-center rounded-[9px] border border-[#E6E9E2] bg-white"
      aria-hidden="true"
    >
      <NsePrismCrest />
    </span>
  )
}

/**
 * Tile colors mirror each category's allocation-bar color, so the icon doubles
 * as the chart legend.
 */
const CATEGORY_ICONS: Record<
  PortfolioAssetCategoryId,
  { Glyph: Icon; tile: string }
> = {
  stocks: { Glyph: ChartLineUp, tile: "bg-[#5FB56A] text-[#13261A]" },
  "mutual-funds": {
    Glyph: ChartPieSlice,
    tile: "bg-[#C7DE8F] text-[#13261A]",
  },
  "fixed-deposits": { Glyph: Vault, tile: "bg-[#8DB4F7] text-[#13261A]" },
  gold: { Glyph: Coins, tile: "bg-[#F2C14E] text-[#13261A]" },
}

export function CategoryIcon({
  category,
  className,
}: {
  category: PortfolioAssetCategoryId
  className?: string
}) {
  const { Glyph, tile } = CATEGORY_ICONS[category]

  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px]",
        tile,
        className
      )}
    >
      <Glyph className="size-5" aria-hidden="true" />
    </span>
  )
}

export function CrossAssetIcon({ id }: { id: string }) {
  const [mfError, setMfError] = React.useState(false)
  const tile =
    "inline-flex size-9 shrink-0 items-center justify-center rounded-[11px]"

  if (id.includes("gold")) {
    return (
      <span className={cn(tile, "bg-[#F7EED8] text-[#8A6516]")}>
        <Coins className="size-[18px]" weight="bold" aria-hidden="true" />
      </span>
    )
  }

  if (id.includes("silver")) {
    return (
      <span className={cn(tile, "bg-[#EBEEF0] text-[#52606B]")}>
        <Coins className="size-[18px]" weight="bold" aria-hidden="true" />
      </span>
    )
  }

  if (id.includes("usd")) {
    return (
      <span className={cn(tile, "bg-[#EAF1E4] text-[#2F5D1E]")}>
        <CurrencyDollar
          className="size-[18px]"
          weight="bold"
          aria-hidden="true"
        />
      </span>
    )
  }

  // Parag Parikh official mutual fund logo with glyph fallback
  if (!mfError) {
    return (
      <span
        className={cn(
          tile,
          "relative overflow-hidden border border-[#E6E9E2] bg-white"
        )}
      >
        <Image
          src="/logos/PPFAS.png"
          alt="Parag Parikh Flexi Cap Fund"
          width={36}
          height={36}
          unoptimized
          onError={() => setMfError(true)}
          className="size-full object-contain p-1"
        />
      </span>
    )
  }

  return (
    <span className={cn(tile, "bg-[#EAF1E4] text-[#2F5D1E]")}>
      <ChartPieSlice className="size-[18px]" weight="bold" aria-hidden="true" />
    </span>
  )
}

export function PriceAlertIcon({ active }: { active: boolean }) {
  const Glyph = active ? BellRinging : Bell

  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px]",
        active ? "bg-[#2F5D1E] text-white" : "bg-[#EAF1E4] text-[#2F5D1E]"
      )}
    >
      <Glyph
        className="size-5"
        weight={active ? "fill" : "bold"}
        aria-hidden="true"
      />
    </span>
  )
}

const NAV_ICONS: Record<BottomNavTab, Icon> = {
  market: TrendUp,
  news: Newspaper,
  portfolio: Briefcase,
  search: MagnifyingGlass,
}

export function NavIcon({
  tab,
  className,
}: {
  tab: BottomNavTab
  active?: boolean
  className?: string
}) {
  const Glyph = NAV_ICONS[tab]

  return (
    <Glyph
      className={cn("size-5", className)}
      weight="regular"
      aria-hidden="true"
    />
  )
}

const SECTOR_ICONS: Record<SectorIconKey, Icon> = {
  finance: Bank,
  trading: ArrowsLeftRight,
  textile: TShirt,
  "capital-goods": Factory,
  it: Cpu,
  pharma: Pill,
  auto: Car,
  energy: Lightning,
}

export function SectorIcon({ sector }: { sector: SectorIconKey }) {
  const Glyph = SECTOR_ICONS[sector]

  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#2F5D1E]">
      <Glyph className="size-5" aria-hidden="true" />
    </span>
  )
}

/** Small up/down marker used beside gains, losses and breadth counts. */
export function MoveCaret({
  direction,
  className,
}: {
  direction: "up" | "down"
  className?: string
}) {
  const Glyph = direction === "up" ? CaretUp : CaretDown
  return (
    <Glyph
      className={cn("size-2.5 shrink-0", className)}
      weight="fill"
      aria-hidden="true"
    />
  )
}

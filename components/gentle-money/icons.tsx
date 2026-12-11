"use client"

import * as React from "react"
import Image from "next/image"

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
  className,
}: {
  size?: number
  variant?: "mark" | "badge"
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

  if (variant === "badge") {
    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-[11px] border border-[#DCE5D9] bg-[#F2F6EE] text-[#2F4A1E] shadow-[0_1px_2px_rgba(32,37,31,0.04)]",
          className
        )}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {rosette}
      </span>
    )
  }

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center text-[#2F4A1E]",
        className
      )}
      style={{ width: size, height: size }}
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
          "relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#E9ECE6] bg-white shadow-[0_1px_2px_rgba(32,37,31,0.04)]",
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
        "flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[#DCE5D9] bg-[#EDF3EB] text-[11.5px] font-semibold tracking-wide text-[#315B37]",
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

  const src =
    indexId === "sensex" || exchange === "BSE"
      ? "/logos/GIDXBSESN.png"
      : indexId === "nifty-bank"
        ? "/logos/GIDXNIFTYBANK.png"
        : indexId === "nifty-500"
          ? "/logos/NSE.png"
          : "/logos/GIDXNIFTY.png"

  if (!imgError) {
    return (
      <span
        className="relative inline-flex size-7.5 shrink-0 items-center justify-center overflow-hidden rounded-[9px] border border-[#E9ECE6] bg-white shadow-[0_1px_2px_rgba(32,37,31,0.03)]"
        aria-hidden="true"
      >
        <Image
          src={src}
          alt=""
          width={30}
          height={30}
          unoptimized
          onError={() => setImgError(true)}
          className="size-full object-contain p-1"
        />
      </span>
    )
  }

  if (indexId === "sensex" || exchange === "BSE") {
    return (
      <span
        className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-[9px] border border-[#E9ECE6] bg-white shadow-[0_1px_2px_rgba(32,37,31,0.03)]"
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
      className="relative inline-flex size-7.5 shrink-0 items-center justify-center rounded-[9px] border border-[#E9ECE6] bg-white shadow-[0_1px_2px_rgba(32,37,31,0.03)]"
      aria-hidden="true"
    >
      <NsePrismCrest />
    </span>
  )
}

export function CategoryIcon({
  category,
  className,
}: {
  category: PortfolioAssetCategoryId
  className?: string
}) {
  if (category === "stocks") {
    return (
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[#DCE7D7] bg-[#F2F7F0] shadow-[0_1px_2px_rgba(32,37,31,0.03)]",
          className
        )}
      >
        <svg
          viewBox="0 0 32 32"
          className="size-[23px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Solid multi-tone ascending bars + upward trajectory */}
          <rect
            x="6"
            y="17.5"
            width="4.5"
            height="8.5"
            rx="1.4"
            fill="#9CC08E"
          />
          <rect
            x="13.75"
            y="13.5"
            width="4.5"
            height="12.5"
            rx="1.4"
            fill="#699B62"
          />
          <rect
            x="21.5"
            y="9.5"
            width="4.5"
            height="16.5"
            rx="1.4"
            fill="#315B37"
          />
          <path
            d="M6.5 13.5L13 8.5L17.3 10.7L25 5.2"
            stroke="#224427"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.2 5.2H25V9"
            stroke="#224427"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    )
  }

  if (category === "mutual-funds") {
    return (
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[#DCE6DA] bg-[#F1F6F2] shadow-[0_1px_2px_rgba(32,37,31,0.03)]",
          className
        )}
      >
        <svg
          viewBox="0 0 32 32"
          className="size-[23px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Main three-quarter pie fund core */}
          <path d="M14.5 17.5V8A9.5 9.5 0 1 0 24 17.5H14.5Z" fill="#3B6B56" />
          {/* Subtle inner sector depth */}
          <path
            d="M14.5 17.5L7.8 24.2A9.5 9.5 0 0 0 24 17.5H14.5Z"
            fill="#2E5443"
          />
          {/* Popped-out growth allocation wedge */}
          <path d="M17 15V6.5A8.5 8.5 0 0 1 25.5 15H17Z" fill="#7FB378" />
        </svg>
      </span>
    )
  }

  if (category === "fixed-deposits") {
    return (
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[#E1E5DF] bg-[#F3F5F3] shadow-[0_1px_2px_rgba(32,37,31,0.03)]",
          className
        )}
      >
        <svg
          viewBox="0 0 32 32"
          className="size-[23px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Solid matte vault housing */}
          <rect x="6" y="6.5" width="20" height="19" rx="4.2" fill="#465650" />
          {/* Left hinge accents */}
          <rect x="4.8" y="10" width="2.2" height="3.5" rx="1" fill="#313E39" />
          <rect
            x="4.8"
            y="18.5"
            width="2.2"
            height="3.5"
            rx="1"
            fill="#313E39"
          />
          {/* Inner recessed door plane */}
          <rect
            x="8.8"
            y="9.2"
            width="14.4"
            height="13.6"
            rx="2.3"
            fill="#63766F"
          />
          {/* Vault dial wheel & locking core */}
          <circle cx="16" cy="16" r="4.3" fill="#F4F6F3" />
          <circle cx="16" cy="16" r="1.9" fill="#315B37" />
          <path
            d="M16 11.7V13.2M16 18.8V20.3M11.7 16H13.2M18.8 16H20.3"
            stroke="#465650"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    )
  }

  // Gold — beveled stacked bullion bars + 4-point gleam
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[#EFE3C4] bg-[#FCF7EA] shadow-[0_1px_2px_rgba(32,37,31,0.03)]",
        className
      )}
    >
      <svg
        viewBox="0 0 32 32"
        className="size-[23px]"
        fill="none"
        aria-hidden="true"
      >
        {/* Bottom bullion bar */}
        <path d="M6 23.5L8 17.5H24L26 23.5H6Z" fill="#C68E1E" />
        <path d="M8 17.5H24L22.5 19.6H9.5L8 17.5Z" fill="#EFC558" />
        {/* Top stacked bullion bar */}
        <path d="M10.2 15.8L11.8 10.6H20.2L21.8 15.8H10.2Z" fill="#DFAA32" />
        <path d="M11.8 10.6H20.2L19.1 12.4H12.9L11.8 10.6Z" fill="#F8DE88" />
        {/* Crisp 4-point metallic glint */}
        <path
          d="M25.2 5.2C25.4 7.3 25.9 7.8 28 8C25.9 8.2 25.4 8.7 25.2 10.8C25 8.7 24.5 8.2 22.4 8C24.5 7.8 25 7.3 25.2 5.2Z"
          fill="#D4951A"
        />
      </svg>
    </span>
  )
}

export function CrossAssetIcon({ id }: { id: string }) {
  const [mfError, setMfError] = React.useState(false)

  if (id.includes("gold")) {
    return (
      <span className="inline-flex size-8 items-center justify-center rounded-[10px] border border-[#EFE3C4] bg-[#FCF7EA]">
        <svg
          viewBox="0 0 28 28"
          className="size-5"
          fill="none"
          aria-hidden="true"
        >
          <path d="M5 21L6.8 15.5H21.2L23 21H5Z" fill="#C68E1E" />
          <path d="M6.8 15.5H21.2L19.8 17.5H8.2L6.8 15.5Z" fill="#EFC558" />
          <path d="M8.8 14L10.3 9.2H17.7L19.2 14H8.8Z" fill="#DFAA32" />
          <path d="M10.3 9.2H17.7L16.7 10.9H11.3L10.3 9.2Z" fill="#F8DE88" />
          <path
            d="M22.2 4.5C22.4 6.3 22.8 6.7 24.6 6.9C22.8 7.1 22.4 7.5 22.2 9.3C22 7.5 21.6 7.1 19.8 6.9C21.6 6.7 22 6.3 22.2 4.5Z"
            fill="#D4951A"
          />
        </svg>
      </span>
    )
  }

  if (id.includes("silver")) {
    return (
      <span className="inline-flex size-8 items-center justify-center rounded-[10px] border border-[#DFE4EA] bg-[#F3F6F9]">
        <svg
          viewBox="0 0 28 28"
          className="size-5"
          fill="none"
          aria-hidden="true"
        >
          <path d="M5 20.5L7 15H21L23 20.5H5Z" fill="#64748B" />
          <path d="M7 15H21L19.6 17H8.4L7 15Z" fill="#CBD5E1" />
          <path d="M8.8 13.6L10.4 9H17.6L19.2 13.6H8.8Z" fill="#94A3B8" />
          <path d="M10.4 9H17.6L16.6 10.7H11.4L10.4 9Z" fill="#E2E8F0" />
          <path
            d="M22.2 5C22.4 6.5 22.7 6.8 24.2 7C22.7 7.2 22.4 7.5 22.2 9C22 7.5 21.7 7.2 20.2 7C21.7 6.8 22 6.5 22.2 5Z"
            fill="#64748B"
          />
        </svg>
      </span>
    )
  }

  if (id.includes("usd")) {
    return (
      <span className="inline-flex size-8 items-center justify-center rounded-[10px] border border-[#DCE4EE] bg-[#F1F5FB]">
        <svg
          viewBox="0 0 28 28"
          className="size-5"
          fill="none"
          aria-hidden="true"
        >
          {/* Back USD slate-blue coin */}
          <circle cx="10.2" cy="11.2" r="6.4" fill="#2A588A" />
          <path
            d="M10.2 7.5V14.9M11.8 9.2C11.8 8.5 11.1 8.1 10.2 8.1C9.2 8.1 8.6 8.6 8.6 9.3C8.6 10.1 9.4 10.4 10.3 10.7C11.2 11 11.9 11.3 11.9 12.1C11.9 12.9 11.2 13.4 10.2 13.4C9.2 13.4 8.5 12.9 8.4 12.2"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Front INR forest-green coin */}
          <circle
            cx="17.2"
            cy="16.4"
            r="6.8"
            fill="#315B37"
            stroke="#F1F5FB"
            strokeWidth="1.5"
          />
          <path
            d="M14.7 13.6H19.6M14.7 15.6H19.6M15.4 13.6C16.9 13.6 18 14.3 18 15.5C18 16.8 16.9 17.5 15.1 17.5L18.4 20.1"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    )
  }

  // Parag Parikh official mutual fund turtle logo with vector fallback
  if (!mfError) {
    return (
      <span className="relative inline-flex size-8 items-center justify-center overflow-hidden rounded-[10px] border border-[#E9ECE6] bg-white">
        <Image
          src="/logos/PPFAS.png"
          alt="Parag Parikh Flexi Cap Fund"
          width={32}
          height={32}
          unoptimized
          onError={() => setMfError(true)}
          className="size-full object-contain p-1"
        />
      </span>
    )
  }

  return (
    <span className="inline-flex size-8 items-center justify-center rounded-[10px] border border-[#DCE7D7] bg-[#EDF3EB]">
      <svg
        viewBox="0 0 28 28"
        className="size-5"
        fill="none"
        aria-hidden="true"
      >
        <path d="M14 21V11A7 7 0 1 0 21 18H14Z" fill="#315B37" />
        <path d="M15.8 16.2V9.8A6.4 6.4 0 0 1 22.2 16.2H15.8Z" fill="#7FB378" />
      </svg>
    </span>
  )
}

export function PriceAlertIcon({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px]",
        active ? "bg-[#EBF4ED] text-[#2E6A40]" : "bg-[#EDF3EB] text-[#315B37]"
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-[19px]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6.8 10.5C6.8 7.6 9.1 5.3 12 5.3C14.9 5.3 17.2 7.6 17.2 10.5V14.2L18.8 16.4H5.2L6.8 14.2V10.5Z"
          fill={active ? "#315B37" : "#91AD83"}
          fillOpacity={active ? 0.16 : 0.22}
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M10.2 18.2C10.5 19.1 11.2 19.6 12 19.6C12.8 19.6 13.5 19.1 13.8 18.2"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        {active && (
          <circle
            cx="17.5"
            cy="6.5"
            r="2.5"
            fill="#2E6A40"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
        )}
      </svg>
    </span>
  )
}

export function NavIcon({
  tab,
  active,
}: {
  tab: BottomNavTab
  active: boolean
}) {
  if (tab === "market") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4.2 17.5L9.4 11.8L13.3 14.8L19.8 7.5V18.5C19.8 19.3 19.1 20 18.3 20H5.7C4.8 20 4.2 19.3 4.2 18.5V17.5Z"
          fill="currentColor"
          fillOpacity={active ? 0.24 : 0.08}
        />
        <path
          d="M4.2 15.8L9.4 10.6L13.3 13.7L19.8 6.8"
          stroke="currentColor"
          strokeWidth={active ? 2 : 1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.6 6.8H19.8V11"
          stroke="currentColor"
          strokeWidth={active ? 2 : 1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="19.8"
          cy="6.8"
          r={active ? 1.5 : 0}
          fill={active ? "#91AD83" : "none"}
        />
      </svg>
    )
  }

  if (tab === "news") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="4.5"
          y="5.2"
          width="15"
          height="13.6"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.65"
        />
        <path
          d="M8.2 9.4H15.8M8.2 12.6H15.8M8.2 15.6H12.4"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (tab === "portfolio") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3.8"
          y="7.8"
          width="16.4"
          height="11.6"
          rx="3"
          fill="currentColor"
          fillOpacity={active ? 0.24 : 0.08}
          stroke="currentColor"
          strokeWidth={active ? 1.9 : 1.7}
        />
        <path
          d="M8.8 7.8V6.2C8.8 5.1 9.7 4.2 10.8 4.2H13.2C14.3 4.2 15.2 5.1 15.2 6.2V7.8"
          stroke="currentColor"
          strokeWidth={active ? 1.9 : 1.7}
          strokeLinecap="round"
        />
        <path
          d="M4.2 12.6C7.6 13.8 16.4 13.8 19.8 12.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity={active ? 0.65 : 0.45}
          strokeLinecap="round"
        />
        <rect
          x="10.8"
          y="11.8"
          width="2.4"
          height="2.2"
          rx="0.8"
          fill={active ? "#91AD83" : "currentColor"}
          fillOpacity={active ? 1 : 0.5}
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="10.8"
        cy="10.8"
        r="6"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M15.4 15.4L19.4 19.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SectorIcon({ sector }: { sector: SectorIconKey }) {
  const frameClass =
    sector === "energy"
      ? "border-[#EFE3C4] bg-[#FCF7EA]"
      : sector === "finance"
        ? "border-[#DCE7D7] bg-[#F2F7F0]"
        : sector === "pharma"
          ? "border-[#DCE8DF] bg-[#F1F7F3]"
          : sector === "textile"
            ? "border-[#E3E5DF] bg-[#F4F5F2]"
            : "border-[#E1E6DF] bg-[#F3F6F2]"

  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px] border shadow-[0_1px_2px_rgba(32,37,31,0.03)]",
        frameClass
      )}
    >
      {sector === "finance" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Sculpted classical institution pediment & fluted columns */}
          <path d="M4.5 11.5L14 5.5L23.5 11.5H4.5Z" fill="#315B37" />
          <rect
            x="6"
            y="11.8"
            width="16"
            height="1.8"
            rx="0.6"
            fill="#234328"
          />
          <rect
            x="7"
            y="14.2"
            width="2.8"
            height="6.2"
            rx="0.8"
            fill="#6F9D67"
          />
          <rect
            x="12.6"
            y="14.2"
            width="2.8"
            height="6.2"
            rx="0.8"
            fill="#93B78B"
          />
          <rect
            x="18.2"
            y="14.2"
            width="2.8"
            height="6.2"
            rx="0.8"
            fill="#6F9D67"
          />
          <rect x="4.5" y="21" width="19" height="2.4" rx="1" fill="#315B37" />
        </svg>
      )}

      {sector === "trading" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Solid bidirectional trade execution bars */}
          <path
            d="M5 9.2H18.5V6.5L23.5 10.6L18.5 14.7V12H5V9.2Z"
            fill="#315B37"
          />
          <path
            d="M23 16.5H9.5V13.8L4.5 17.9L9.5 22V19.3H23V16.5Z"
            fill="#7FB078"
          />
        </svg>
      )}

      {sector === "textile" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Layered woven fabric swatches */}
          <rect
            x="5.5"
            y="9.5"
            width="12.5"
            height="12.5"
            rx="3"
            fill="#88A58C"
          />
          <rect
            x="10"
            y="6"
            width="12.5"
            height="12.5"
            rx="3"
            fill="#3E5C50"
            stroke="#F4F5F2"
            strokeWidth="1.2"
          />
          <path
            d="M13 9.8H19.5M13 12.6H19.5M13 15.4H16.8"
            stroke="#DDE7DF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {sector === "capital-goods" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Solid multi-tone industrial plant & sawtooth roofline */}
          <rect x="19" y="5.5" width="3.8" height="8" rx="1" fill="#7EA279" />
          <path
            d="M4.8 22V11.8L11 14.8V11.8L17.2 14.8V10.5H23.2V22H4.8Z"
            fill="#3C5447"
          />
          <rect
            x="7.5"
            y="16.5"
            width="3.2"
            height="3"
            rx="0.7"
            fill="#A6C49D"
          />
          <rect
            x="13"
            y="16.5"
            width="3.2"
            height="3"
            rx="0.7"
            fill="#A6C49D"
          />
          <rect
            x="18.5"
            y="16.5"
            width="2.4"
            height="5.5"
            rx="0.6"
            fill="#6F946C"
          />
        </svg>
      )}

      {sector === "it" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Solid silicon processor die with pins */}
          <path
            d="M11 4.2V6.8M17 4.2V6.8M11 21.2V23.8M17 21.2V23.8M4.2 11H6.8M4.2 17H6.8M21.2 11H23.8M21.2 17H23.8"
            stroke="#739075"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <rect
            x="7.2"
            y="7.2"
            width="13.6"
            height="13.6"
            rx="3"
            fill="#315B37"
          />
          <rect
            x="10.4"
            y="10.4"
            width="7.2"
            height="7.2"
            rx="1.6"
            fill="#89B482"
          />
        </svg>
      )}

      {sector === "pharma" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="6" y="6" width="16" height="16" rx="4.5" fill="#3B6E52" />
          <path
            d="M14 9.5V18.5M9.5 14H18.5"
            stroke="#F4F8F5"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      )}

      {sector === "auto" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="14" cy="14" r="9.2" fill="#3E4C46" />
          <circle cx="14" cy="14" r="5.8" fill="#DCE4DB" />
          <path
            d="M14 8.2V14M9 17.2L14 14M19 17.2L14 14"
            stroke="#3E4C46"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="14" cy="14" r="2.1" fill="#315B37" />
        </svg>
      )}

      {sector === "energy" && (
        <svg
          viewBox="0 0 28 28"
          className="size-[22px]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15.4 4.5L7.5 15.2H13.4L12.6 23.5L20.5 12.8H14.6L15.4 4.5Z"
            fill="#D4951A"
          />
          <path
            d="M13.4 15.2L12.6 23.5L20.5 12.8H14.6L13.4 15.2Z"
            fill="#315B37"
          />
        </svg>
      )}
    </span>
  )
}

"use client"

import * as React from "react"
import {
  Palette,
  Check,
  Copy,
  ShieldCheck,
  XCircle,
} from "@phosphor-icons/react"

import {
  CategoryIcon,
  ExchangeMark,
  GentleMoneyLogo,
  StockBrandIcon,
} from "@/components/gentle-money/icons"
import { SparklineChart } from "@/components/gentle-money/sparkline-chart"
import {
  COLOR_PALETTE,
  DESIGN_GUARDRAILS,
  RADIUS_SCALE,
  SPACING_SCALE,
  TYPOGRAPHY_SCALE,
} from "@/lib/design-system"
import { cn } from "@/lib/utils"

interface DesignSystemShowcaseProps {
  onBackToPrototype?: () => void
}

export function DesignSystemShowcase({
  onBackToPrototype,
}: DesignSystemShowcaseProps) {
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null)

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      window.setTimeout(() => setCopiedHex(null), 1400)
    } catch {
      // Clipboard may be unavailable in restricted contexts; ignore silently
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-6 pb-16 sm:px-6">
      {/* System Overview Header */}
      <section className="rounded-[16px] border border-[#E6E9E2] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <GentleMoneyLogo size={26} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1E4] px-3 py-1 text-[11.5px] font-semibold text-[#2F5D1E]">
                <Palette className="size-3.5" weight="bold" />
                Gentle Money · Track. Learn. Grow.
              </span>
            </div>
            <h1 className="mt-3 text-[24px] font-semibold tracking-[-0.02em] text-[#141A13]">
              One number first, details below
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#5F675C]">
              Market Home opens on white and Portfolio opens on forest (
              <code className="text-[#141A13]">#13261A</code>), so you always
              know which one you are in. Each leads with a single large number,
              and white sheets carry the detail.
            </p>
          </div>

          {onBackToPrototype && (
            <button
              type="button"
              onClick={onBackToPrototype}
              className="rounded-[10px] bg-[#2F5D1E] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#264C18]"
            >
              Open Market Home (390×844)
            </button>
          )}
        </div>
      </section>

      {/* 1. Color Palette */}
      <section className="space-y-3">
        <div>
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#141A13]">
            1. Color Palette
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#5F675C]">
            Click any swatch to copy its exact Hex token.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COLOR_PALETTE.map((item) => {
            const isCopied = copiedHex === item.hex
            return (
              <button
                key={item.token}
                type="button"
                onClick={() => handleCopy(item.hex)}
                className="group flex items-start gap-3.5 rounded-[16px] border border-[#E6E9E2] bg-white p-4 text-left transition-colors hover:border-[#CBD2C5]"
              >
                <div
                  className="size-12 shrink-0 rounded-[8px] border border-[#E6E9E2]"
                  style={{ backgroundColor: item.hex }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13.5px] font-semibold text-[#141A13]">
                      {item.name}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F6F1] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#2F5D1E]">
                      {isCopied ? (
                        <>
                          <Check className="size-3" weight="bold" />
                          Copied
                        </>
                      ) : (
                        <>
                          {item.hex}
                          <Copy
                            className="size-2.5 opacity-60 group-hover:opacity-100"
                            weight="bold"
                          />
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-snug text-[#5F675C]">
                    {item.usage}
                  </p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-[#5F675C]">
                    {item.token}
                    {item.contrastNote ? ` · ${item.contrastNote}` : ""}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* 2. Typography Scale */}
      <section className="space-y-3">
        <div>
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#141A13]">
            2. Typography &amp; Financial Numerals
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#5F675C]">
            <strong className="font-medium text-[#141A13]">Figtree</strong>{" "}
            throughout. Prices and changes in lists use{" "}
            <code>tabular-nums</code> so the digits line up.
          </p>
        </div>

        <div className="overflow-hidden rounded-[20px] border border-[#E6E9E2] bg-white">
          <div className="space-y-1 p-2">
            {TYPOGRAPHY_SCALE.map((row) => (
              <div
                key={row.role}
                className="flex flex-col justify-between gap-2 rounded-[8px] px-3 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#141A13]">
                    {row.role}
                  </p>
                  <p className="font-mono text-[11px] text-[#5F675C]">
                    {row.spec}
                  </p>
                </div>
                <div className={cn("sm:text-right", row.classes)}>
                  {row.sample}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 8-Point Grid, Radii & Chart Language */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 8-pt Spacing & Radii */}
        <section className="space-y-3">
          <div>
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#141A13]">
              3. 8-Point Spacing &amp; Corner Radii
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#5F675C]">
              Corners grow with the size of the surface, up to 32px on sheets.
            </p>
          </div>

          <div className="space-y-5 rounded-[16px] border border-[#E6E9E2] bg-white p-5">
            <div className="space-y-2.5">
              {SPACING_SCALE.map((s) => (
                <div
                  key={s.token}
                  className="flex items-center justify-between gap-3 text-[12px]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 font-mono text-[11px] font-semibold text-[#2F5D1E]">
                      {s.px}
                    </span>
                    <div
                      className="h-2.5 rounded-full bg-[#A9C088]/70"
                      style={{ width: s.px }}
                    />
                  </div>
                  <span className="flex-1 text-right text-[#5F675C]">
                    {s.usage}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <p className="mb-2.5 text-[12px] font-semibold text-[#141A13]">
                Corner sizes
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {RADIUS_SCALE.map((r) => (
                  <div
                    key={r.name}
                    className="border border-[#E6E9E2] bg-[#F4F6F1] px-5 py-3"
                    style={{ borderRadius: r.px === "Full" ? 999 : r.px }}
                  >
                    <p className="text-[12px] font-semibold text-[#141A13]">
                      {r.name}
                    </p>
                    <p className="font-mono text-[11px] font-medium text-[#2F5D1E]">
                      {r.px}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#5F675C]">
                      {r.usage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Chart & Indicator Language */}
        <section className="space-y-3">
          <div>
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#141A13]">
              4. Chart &amp; Indicator Grammar
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#5F675C]">
              Smooth spline sparklines with previous-close baselines and dotted
              advance/decline rows.
            </p>
          </div>

          <div className="space-y-4 rounded-[20px] border border-[#E6E9E2] bg-white p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[16px] border border-[#E6E9E2] bg-[#F9FAF7] p-3.5">
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="font-semibold text-[#5F675C]">Positive</span>
                  <span className="font-financial rounded-full bg-[#E6F4E1] px-1.5 py-0.5 font-medium text-[#198038]">
                    +0.58%
                  </span>
                </div>
                <div className="mt-3">
                  <SparklineChart
                    data={[100, 102, 101, 104, 106, 105, 108, 111]}
                    positive={true}
                    baseline={101}
                    height={44}
                    width={140}
                  />
                </div>
              </div>

              <div className="rounded-[16px] border border-[#E6E9E2] bg-[#F9FAF7] p-3.5">
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="font-semibold text-[#5F675C]">Negative</span>
                  <span className="font-financial rounded-full bg-[#FBEDEB] px-1.5 py-0.5 font-medium text-[#C93A32]">
                    -0.35%
                  </span>
                </div>
                <div className="mt-3">
                  <SparklineChart
                    data={[110, 111, 109, 107, 108, 105, 104, 103]}
                    positive={false}
                    baseline={109}
                    height={44}
                    width={140}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#E6E9E2] bg-[#F9FAF7] p-3.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[#141A13]">
                  Sector Advance / Decline Bar
                </span>
                <span className="font-financial text-[11px] text-[#5F675C]">
                  246 up · 317 down
                </span>
              </div>
              <div
                className="mt-2.5 flex items-center gap-1"
                aria-hidden="true"
              >
                {Array.from({ length: 10 }, (_, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "h-1.5 flex-1 rounded-full",
                      idx < 4 ? "bg-[#3E9B4F]" : "bg-[#F6CFCF]"
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-[16px] border border-[#E6E9E2] bg-[#F9FAF7] p-3.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[#141A13]">
                  Brand &amp; Asset Mark Squircles
                </span>
                <span className="text-[11px] text-[#5F675C]">
                  Logos + asset tiles
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <GentleMoneyLogo size={36} />
                <GentleMoneyLogo size={38} variant="badge" />
                <StockBrandIcon symbol="TCS" monogram="TCS" />
                <StockBrandIcon symbol="HDFCBANK" monogram="HDFC" />
                <StockBrandIcon symbol="RELIANCE" monogram="RIL" />
                <ExchangeMark exchange="NSE" indexId="nifty-50" />
                <ExchangeMark exchange="BSE" indexId="sensex" />
                <CategoryIcon category="stocks" />
                <CategoryIcon category="mutual-funds" />
                <CategoryIcon category="fixed-deposits" />
                <CategoryIcon category="gold" />
              </div>
            </div>

            <p className="text-[12px] leading-relaxed text-[#5F675C]">
              Logos keep their own colours. Each asset class keeps one colour
              everywhere: its icon, its dots and its part of the portfolio
              ruler.
            </p>
          </div>
        </section>
      </div>

      {/* 4. Guardrails */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[20px] border border-[#E6E9E2] bg-white p-5">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#2F5D1E]">
            <ShieldCheck className="size-4" weight="bold" />
            Design System Principles (Do)
          </div>
          <ul className="mt-3 space-y-2 text-[12.5px] text-[#141A13]">
            {DESIGN_GUARDRAILS.do.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#2F5D1E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[20px] border border-[#E6E9E2] bg-white p-5">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#C93A32]">
            <XCircle className="size-4" weight="bold" />
            Visual Anti-Patterns (Avoid)
          </div>
          <ul className="mt-3 space-y-2 text-[12.5px] text-[#5F675C]">
            {DESIGN_GUARDRAILS.avoid.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#D9544C]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

"use client"

import * as React from "react"
import { Check, Copy, ShieldCheck, Sparkles, XCircle } from "lucide-react"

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
      <section className="rounded-[18px] border border-[#E9ECE6] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <GentleMoneyLogo size={26} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3EB] px-3 py-1 text-[11.5px] font-semibold text-[#315B37]">
                <Sparkles className="size-3.5" strokeWidth={1.75} />
                Gentle Money · Track. Learn. Grow.
              </span>
            </div>
            <h1 className="mt-3 text-[24px] font-semibold tracking-[-0.02em] text-[#20251F]">
              Calm, High-Trust Financial Intelligence
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#777E77]">
              A botanical wealth-management aesthetic pairing crisp alabaster
              canvases (<code className="text-[#20251F]">#F7F8F5</code>), deep
              forest green hierarchy (
              <code className="text-[#20251F]">#315B37</code>), tabular
              financial typography, and 1px hairline separation on an 8-point
              spatial grid.
            </p>
          </div>

          {onBackToPrototype && (
            <button
              type="button"
              onClick={onBackToPrototype}
              className="rounded-2xl bg-[#315B37] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#284C2D]"
            >
              Open Market Home (390×844)
            </button>
          )}
        </div>
      </section>

      {/* 1. Color Palette */}
      <section className="space-y-3">
        <div>
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#20251F]">
            1. Color Palette
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#777E77]">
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
                className="group flex items-start gap-3.5 rounded-[18px] border border-[#E9ECE6] bg-white p-4 text-left transition-colors hover:border-[#D4DDD0]"
              >
                <div
                  className="size-12 shrink-0 rounded-xl border border-[#E9ECE6]"
                  style={{ backgroundColor: item.hex }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13.5px] font-semibold text-[#20251F]">
                      {item.name}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F7F8F5] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#315B37]">
                      {isCopied ? (
                        <>
                          <Check className="size-3" strokeWidth={2} />
                          Copied
                        </>
                      ) : (
                        <>
                          {item.hex}
                          <Copy
                            className="size-2.5 opacity-60 group-hover:opacity-100"
                            strokeWidth={1.75}
                          />
                        </>
                      )}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-snug text-[#777E77]">
                    {item.usage}
                  </p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-[#777E77]">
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
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#20251F]">
            2. Typography &amp; Financial Numerals
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#777E77]">
            Paired{" "}
            <strong className="font-medium text-[#20251F]">
              Plus Jakarta Sans
            </strong>{" "}
            for display headings and statement balances with{" "}
            <strong className="font-medium text-[#20251F]">Inter</strong> (
            <code>tabular-nums</code>) for crisp dense rows and deltas.
          </p>
        </div>

        <div className="overflow-hidden rounded-[20px] border border-[#E9ECE6] bg-white">
          <div className="divide-y divide-[#F0F3ED]">
            {TYPOGRAPHY_SCALE.map((row) => (
              <div
                key={row.role}
                className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#20251F]">
                    {row.role}
                  </p>
                  <p className="font-mono text-[11px] text-[#777E77]">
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
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#20251F]">
              3. 8-Point Spacing &amp; Corner Radii
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#777E77]">
              Tight 14–20px squircle geometry with 1px hairline borders instead
              of heavy shadows.
            </p>
          </div>

          <div className="space-y-5 rounded-[18px] border border-[#E9ECE6] bg-white p-5">
            <div className="space-y-2.5">
              {SPACING_SCALE.map((s) => (
                <div
                  key={s.token}
                  className="flex items-center justify-between gap-3 text-[12px]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 font-mono text-[11px] font-semibold text-[#315B37]">
                      {s.px}
                    </span>
                    <div
                      className="h-2.5 rounded-full bg-[#91AD83]/70"
                      style={{ width: s.px }}
                    />
                  </div>
                  <span className="flex-1 text-right text-[#777E77]">
                    {s.usage}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#F0F3ED] pt-4">
              <p className="mb-2.5 text-[12px] font-semibold text-[#20251F]">
                Radius Tokens (14–20px)
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {RADIUS_SCALE.map((r) => (
                  <div
                    key={r.name}
                    className="border border-[#E9ECE6] bg-[#F7F8F5] p-3"
                    style={{ borderRadius: r.px }}
                  >
                    <p className="text-[12px] font-semibold text-[#20251F]">
                      {r.name}
                    </p>
                    <p className="font-mono text-[11px] font-medium text-[#315B37]">
                      {r.px}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#777E77]">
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
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#20251F]">
              4. Chart &amp; Indicator Grammar
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#777E77]">
              Muted green and muted red strokes with dotted previous-close
              reference baselines.
            </p>
          </div>

          <div className="space-y-4 rounded-[20px] border border-[#E9ECE6] bg-white p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[18px] border border-[#E9ECE6] bg-[#FAFBF8] p-3.5">
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="font-semibold text-[#777E77]">Positive</span>
                  <span className="font-financial rounded-full bg-[#EBF4ED] px-1.5 py-0.5 font-medium text-[#2E6A40]">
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

              <div className="rounded-[18px] border border-[#E9ECE6] bg-[#FAFBF8] p-3.5">
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="font-semibold text-[#777E77]">Negative</span>
                  <span className="font-financial rounded-full bg-[#FBEFEF] px-1.5 py-0.5 font-medium text-[#B24644]">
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

            <div className="rounded-[18px] border border-[#E9ECE6] bg-[#FAFBF8] p-3.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[#20251F]">
                  Sector Advance / Decline Bar
                </span>
                <span className="font-financial text-[11px] text-[#777E77]">
                  ▲ 246 · ▼ 317
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F5E4E4]">
                <div className="h-full w-[44%] rounded-full bg-[#438254]" />
              </div>
            </div>

            <div className="rounded-[16px] border border-[#E9ECE6] bg-[#FAFBF8] p-3.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[#20251F]">
                  Brand &amp; Asset Mark Squircles
                </span>
                <span className="text-[11px] text-[#777E77]">
                  Crests + 12px squircles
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

            <p className="text-[12px] leading-relaxed text-[#777E77]">
              Architectural botanical brand mark, unclipped real-stock squircle
              emblems, and crisp NSE/BSE index crests maintain visual authority
              across Market Home and Portfolio Review.
            </p>
          </div>
        </section>
      </div>

      {/* 4. Guardrails */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[20px] border border-[#E9ECE6] bg-white p-5">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#315B37]">
            <ShieldCheck className="size-4" strokeWidth={1.8} />
            Design System Principles (Do)
          </div>
          <ul className="mt-3 space-y-2 text-[12.5px] text-[#20251F]">
            {DESIGN_GUARDRAILS.do.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#315B37]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[20px] border border-[#E9ECE6] bg-white p-5">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#B24644]">
            <XCircle className="size-4" strokeWidth={1.8} />
            Visual Anti-Patterns (Avoid)
          </div>
          <ul className="mt-3 space-y-2 text-[12.5px] text-[#777E77]">
            {DESIGN_GUARDRAILS.avoid.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#C25A58]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { DesignSystemShowcase } from "@/components/gentle-money/design-system-showcase"

export default function DesignSystemPage() {
  return (
    <div className="min-h-dvh bg-[#F2F3EF]">
      <header className="sticky top-0 z-20 border-b border-[#E9ECE6] bg-[#F7F8F5]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#315B37] hover:underline"
          >
            <ArrowLeft className="size-4" strokeWidth={1.75} />
            Back to Market Home
          </Link>
          <span className="text-[12px] text-[#777E77]">
            Gentle Money · Design System
          </span>
        </div>
      </header>
      <DesignSystemShowcase />
    </div>
  )
}

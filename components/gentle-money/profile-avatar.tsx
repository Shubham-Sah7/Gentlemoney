"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowCounterClockwise, Camera } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

const STORAGE_KEY = "gm.profilePhotoDataUrl"
const CHANGE_EVENT = "gm-profile-photo-change"
const DEFAULT_AVATAR_SRC = "/profile-photo.jpg"

function readStoredPhoto(): string | null {
  if (typeof window === "undefined") return null
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function subscribeProfilePhoto(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {}
  window.addEventListener(CHANGE_EVENT, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

export function useProfilePhoto() {
  const customSrc = React.useSyncExternalStore(
    subscribeProfilePhoto,
    readStoredPhoto,
    () => null
  )

  const updatePhoto = React.useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== "string") return
      try {
        window.localStorage.setItem(STORAGE_KEY, reader.result)
      } catch {
        // Ignore storage quota errors cleanly
      }
      window.dispatchEvent(new Event(CHANGE_EVENT))
    }
    reader.readAsDataURL(file)
  }, [])

  const resetPhoto = React.useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors cleanly
    }
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }, [])

  return {
    src: customSrc ?? DEFAULT_AVATAR_SRC,
    isCustom: customSrc !== null,
    updatePhoto,
    resetPhoto,
  }
}

export function ProfileAvatar({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const { src } = useProfilePhoto()
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null)
  const failed = failedSrc === src

  const dimensions =
    size === "sm" ? "size-8" : size === "lg" ? "size-10" : "size-9"

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-white bg-[#E6E9E2] ring-1 ring-[#DEE3D9]",
        dimensions,
        className
      )}
    >
      {!failed ? (
        <Image
          src={src}
          alt="Shubham Sah profile portrait"
          width={80}
          height={80}
          unoptimized
          onError={() => setFailedSrc(src)}
          className="size-full object-cover"
        />
      ) : (
        <span className="text-[11.5px] font-medium tracking-wide text-[#2F5D1E]">
          SS
        </span>
      )}
    </span>
  )
}

export function ProfilePhotoControls({
  onChanged,
}: {
  onChanged?: () => void
}) {
  const { isCustom, updatePhoto, resetPhoto } = useProfilePhoto()
  const inputRef = React.useRef<HTMLInputElement>(null)

  return (
    <div className="flex items-center gap-1.5">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label="Upload profile photo"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) {
            updatePhoto(file)
            onChanged?.()
          }
          e.target.value = ""
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[#E6E9E2] bg-[#F4F6F1] px-2.5 py-1.5 text-[11.5px] font-medium text-[#141A13] transition-colors hover:border-[#CBD2C5] hover:bg-[#EDF0E9]"
      >
        <Camera className="size-3.5 text-[#2F5D1E]" weight="bold" />
        <span>{isCustom ? "Change photo" : "Upload your photo"}</span>
      </button>

      {isCustom && (
        <button
          type="button"
          onClick={resetPhoto}
          aria-label="Reset to default portrait"
          title="Reset portrait"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-[#E6E9E2] bg-white text-[#5F675C] transition-colors hover:bg-[#F4F6F1] hover:text-[#141A13]"
        >
          <ArrowCounterClockwise className="size-3.5" weight="bold" />
        </button>
      )}
    </div>
  )
}

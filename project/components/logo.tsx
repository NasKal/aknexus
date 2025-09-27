"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

interface LogoProps {
  variant?: "glyph" | "wordmark"
  mode?: "light" | "dark"
  className?: string
  width?: number
  height?: number
}

export function Logo({
  variant = "wordmark",
  mode = "light",
  className,
  width,
  height,
}: LogoProps) {
  // Using the light SVG for all variants and modes
  const src = "/ak-nexus-wordmark-light.svg"

  // Default sizes - adjust if you want larger/smaller
  const size =
    variant === "wordmark"
      ? { width: width ?? 80, height: height ?? 15 }
      : { width: width ?? 32, height: height ?? 32 }

  return (
    <Image
      src={src}
      alt="AK Nexus"
      {...size}
      priority
      className={cn("select-none", className)}
    />
  )
}

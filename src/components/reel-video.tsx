"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type ReelVideoProps = {
  src: string
  label: string
  className?: string
}

export default function ReelVideo({ src, label, className }: ReelVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [pinnedControls, setPinnedControls] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const showControls = pinnedControls || hovered || focused

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (reduceMotion) {
      setPinnedControls(true)
      return
    }

    video.play().catch(() => {
      setPinnedControls(true)
    })
  }, [])

  return (
    <video
      ref={videoRef}
      className={cn("reel-video object-cover", className)}
      src={src}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      controls={showControls}
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  )
}

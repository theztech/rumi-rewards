"use client"

import { useEffect } from "react"
import { keepScreenAwake } from "@/lib/screen-wake-lock"

export function useScreenWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || !window.isSecureContext) return
    return keepScreenAwake(document, navigator.wakeLock)
  }, [active])
}

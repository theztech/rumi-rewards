"use client"
import { useSyncExternalStore } from "react"
function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback)
  window.addEventListener("offline", callback)
  return () => {
    window.removeEventListener("online", callback)
    window.removeEventListener("offline", callback)
  }
}
export function useOffline() {
  return useSyncExternalStore(
    subscribeOnline,
    () => !navigator.onLine,
    () => false
  )
}
function subscribeDevice(callback: () => void) {
  const query = window.matchMedia("(display-mode: standalone)")
  query.addEventListener("change", callback)
  window.addEventListener("appinstalled", callback)
  return () => {
    query.removeEventListener("change", callback)
    window.removeEventListener("appinstalled", callback)
  }
}
function snapshot() {
  const installed =
    window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
  const ios =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  return `${installed ? "installed" : "browser"}:${ios ? "ios" : "other"}:${window.isSecureContext ? "secure" : "insecure"}:${/CriOS/.test(navigator.userAgent) ? "chrome" : "other"}`
}
export function useDevice() {
  const value = useSyncExternalStore(
    subscribeDevice,
    snapshot,
    () => "browser:other:pending:other"
  )
  return {
    installed: value.startsWith("installed"),
    ios: value.split(":")[1] === "ios",
    security: value.split(":")[2],
    iosChrome:
      value.split(":")[1] === "ios" && value.split(":")[3] === "chrome",
  }
}

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)")
  query.addEventListener("change", callback)
  return () => query.removeEventListener("change", callback)
}
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  )
}

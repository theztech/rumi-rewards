// Keep one request in flight and release even if it resolves after QR dismissal.
export function keepScreenAwake(
  page: Pick<
    Document,
    "visibilityState" | "addEventListener" | "removeEventListener"
  >,
  wakeLock: Pick<WakeLock, "request"> | undefined
): () => void {
  if (!wakeLock || typeof wakeLock.request !== "function") return () => {}

  let stopped = false
  let pending = false
  let revision = 0
  let current: WakeLockSentinel | null = null

  function release() {
    const held = current
    current = null
    if (held) void held.release().catch(() => {})
  }

  async function acquire() {
    if (stopped || pending || current || page.visibilityState !== "visible")
      return
    pending = true
    const requestedAt = revision
    try {
      const held = await wakeLock!.request("screen")
      if (
        stopped ||
        requestedAt !== revision ||
        page.visibilityState !== "visible"
      ) {
        await held.release()
      } else if (!held.released) {
        current = held
        held.addEventListener(
          "release",
          () => {
            if (current === held) current = null
          },
          { once: true }
        )
      }
    } catch {
      // Unsupported policies, battery saving, and user denial are normal fallbacks.
    } finally {
      pending = false
      if (!stopped && requestedAt !== revision) void acquire()
    }
  }

  function visibilityChanged() {
    revision++
    if (page.visibilityState === "visible") void acquire()
    else release()
  }

  page.addEventListener("visibilitychange", visibilityChanged)
  void acquire()
  return () => {
    stopped = true
    page.removeEventListener("visibilitychange", visibilityChanged)
    release()
  }
}

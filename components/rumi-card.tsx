"use client"
import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { usePrefersReducedMotion } from "./use-device"
import { useScreenWakeLock } from "./use-screen-wake-lock"
import Image from "next/image"
import { ArrowUpRight, Check, RotateCcw, QrCode, Maximize2 } from "lucide-react"
import { MembershipDialog } from "./membership-dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { getRewardSummary } from "@/lib/reward-state"
import { demoMembership } from "@/lib/demo-membership"

export function RumiCard({ ar }: { ar: boolean }) {
  const reducedMotion = usePrefersReducedMotion()
  const [flipped, setFlipped] = useState(false)
  useScreenWakeLock(flipped)
  const cardContainer = useRef<HTMLElement>(null)
  const frontButton = useRef<HTMLButtonElement>(null)
  const backButton = useRef<HTMLButtonElement>(null)
  const interacted = useRef(false)
  useEffect(() => {
    if (!interacted.current) return
    // Keep focus on the card while the newly active 3D face becomes visible.
    cardContainer.current?.focus({ preventScroll: true })
    let focusFrame = 0
    const frame = requestAnimationFrame(() => {
      focusFrame = requestAnimationFrame(() =>
        (flipped ? backButton : frontButton).current?.focus({
          preventScroll: true,
        })
      )
    })
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(focusFrame)
    }
  }, [flipped])
  function flip() {
    interacted.current = true
    setFlipped((value) => !value)
  }
  const t = (arabic: string, english: string) => (ar ? arabic : english)
  const format = (value: number) =>
    new Intl.NumberFormat(ar ? "ar-JO" : "en-GB").format(value)
  const memberSince = new Intl.DateTimeFormat(ar ? "ar-JO" : "en-GB", {
    month: "long",
    year: "numeric",
    calendar: "gregory",
    timeZone: "UTC",
  }).format(new Date(`${demoMembership.memberSince}T00:00:00Z`))
  const { available, next } = getRewardSummary(
    demoMembership.rewards,
    demoMembership.points
  )
  const remaining = next ? next.points - demoMembership.points : 0
  const progress = next ? (demoMembership.points / next.points) * 100 : 100
  return (
    <motion.section
      ref={cardContainer}
      tabIndex={-1}
      className="membership-flip"
      data-reduced-motion={Boolean(reducedMotion)}
      aria-label={t("بطاقة عضوية رومي", "Rumi membership card")}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          flipped &&
          !(event.target as HTMLElement).closest('[role="dialog"]')
        ) {
          event.preventDefault()
          flip()
        }
      }}
    >
      <motion.div
        className="flip-rotor"
        onAnimationComplete={() => {
          if (interacted.current)
            (flipped ? backButton : frontButton).current?.focus({
              preventScroll: true,
            })
        }}
        animate={{
          rotateY: reducedMotion ? 0 : flipped ? 180 : 0,
        }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 190, damping: 24, mass: 0.85 }
        }
      >
        <div
          className="membership-pass flip-face flip-front"
          inert={flipped}
          aria-hidden={flipped}
        >
          <Button
            variant="ghost"
            className="flip-hit-area"
            onClick={flip}
            tabIndex={-1}
            aria-hidden="true"
          />
          <div className="pass-balance">
            <div className="pass-identity">
              <p className="pass-name">
                <bdi>{demoMembership.name[ar ? "ar" : "en"]}</bdi>
              </p>
              <p className="pass-since">
                {t("عضو منذ", "Member since")}{" "}
                <time dateTime={demoMembership.memberSince}>{memberSince}</time>
              </p>
            </div>
            <Image
              className="pass-watermark"
              src="/brand/rumi-mark.png"
              alt=""
              width={300}
              height={300}
              aria-hidden="true"
              priority
            />
            <div className="balance-display">
              <p className="balance-value">
                <strong>{format(demoMembership.points)}</strong>
                <span>{t("نقطة", "points")}</span>
              </p>
              {available.length > 0 && (
                <p className="balance-available">
                  <Check size={14} aria-hidden="true" />
                  {available.length === 1
                    ? t("مكافأة بانتظارك", "A reward waiting for you")
                    : t(
                        available.length === 2
                          ? "مكافأتان بانتظارك"
                          : `${format(available.length)} مكافآت بانتظارك`,
                        `${format(available.length)} rewards waiting for you`
                      )}
                </p>
              )}
            </div>
            <div className="pass-member">
              <span>{t("رقم العضوية", "MEMBER NO.")}</span>
              <span dir="ltr">{demoMembership.number}</span>
            </div>
            <div className="pass-action">
              <Button
                ref={frontButton}
                variant="ghost"
                className="pass-code"
                onClick={flip}
              >
                <QrCode className="size-[18px]" aria-hidden="true" />
                <span>{t("عرض رمز العضوية", "Show membership code")}</span>
              </Button>
            </div>
          </div>
          <section className="pass-reward" aria-labelledby="next-reward">
            <div className="reward-overline">
              <span className="eyebrow">
                {next
                  ? t("مكافأتك القادمة", "NEXT REWARD")
                  : t("مكافآتك", "YOUR REWARDS")}
              </span>
              <ArrowUpRight
                size={22}
                className="reward-marker rtl:-scale-x-100"
                aria-hidden="true"
              />
            </div>
            <h2 id="next-reward">
              {next
                ? next.title[ar ? "ar" : "en"]
                : t("كل المكافآت متاحة بنقاطك", "All rewards within reach")}
            </h2>
            <div className="reward-distance">
              <div>
                <strong>{format(next ? remaining : available.length)}</strong>
                <p>
                  {next
                    ? next.id === "coffee"
                      ? t("نقطة وبتختار قهوتك", "points to your next coffee")
                      : t("نقطة لمكافأتك القادمة", "points to your next reward")
                    : t("مكافآت متاحة بنقاطك", "rewards within reach")}
                </p>
              </div>
              {next?.id === "coffee" && (
                <Image
                  src="/brand/coffee.webp"
                  width={140}
                  height={140}
                  alt=""
                  aria-hidden="true"
                  className="coffee-drawing"
                />
              )}
            </div>
            {next && (
              <>
                <Progress
                  className="reward-progress"
                  value={demoMembership.points}
                  max={next.points}
                  aria-label={t(
                    `التقدم نحو ${next.title.ar}`,
                    `Progress towards ${next.title.en}`
                  )}
                />
                <div className="progress-caption">
                  <span>
                    {format(demoMembership.points)} / {format(next.points)}{" "}
                    {t("نقطة", "points")}
                  </span>
                  <span>{format(progress)}%</span>
                </div>
              </>
            )}
          </section>
        </div>
        <div
          className="membership-pass flip-face flip-back"
          inert={!flipped}
          aria-hidden={!flipped}
          style={{ transform: reducedMotion ? "none" : "rotateY(180deg)" }}
        >
          <Button
            variant="ghost"
            className="flip-hit-area"
            onClick={flip}
            tabIndex={-1}
            aria-hidden="true"
          />
          <div className="flip-back-heading">
            <h2>{t("رمز العضوية", "Membership code")}</h2>
            <Button
              ref={backButton}
              variant="ghost"
              className="flip-return"
              onClick={flip}
            >
              <RotateCcw
                size={16}
                className="rtl:-scale-x-100"
                aria-hidden="true"
              />
              {t("رجوع للرصيد", "Back to balance")}
            </Button>
          </div>
          <div className="flip-back-code">
            <Image
              src="/demo-qr.png"
              width={256}
              height={256}
              alt={t("رمز QR للعضوية", "Membership QR code")}
              unoptimized
            />
            <strong dir="ltr">{demoMembership.number}</strong>
          </div>
          <p className="flip-service-note">
            {t(
              "خدمات العضوية غير متاحة حاليًا.",
              "Membership services are currently unavailable."
            )}
          </p>
          <div className="back-enlarge">
            <MembershipDialog
              triggerClassName="pass-code-enlarge"
              trigger={
                <>
                  <Maximize2 size={18} />
                  {t("تكبير الرمز", "Enlarge code")}
                </>
              }
              title={t("بطاقتك في رومي", "Your Rumi card")}
              description={t(
                "خدمات العضوية غير متاحة حاليًا.",
                "Membership services are currently unavailable."
              )}
            >
              <div className="qr-area">
                <Image
                  src="/demo-qr.png"
                  width={256}
                  height={256}
                  alt={t("رمز QR للعضوية", "Membership QR code")}
                  unoptimized
                />
                <strong dir="ltr">{demoMembership.number}</strong>
              </div>
              <p className="small muted">
                {t(
                  "يمكنك تكبير هذه النافذة من المتصفح.",
                  "You can zoom this view using your browser."
                )}
              </p>
            </MembershipDialog>
          </div>
        </div>
      </motion.div>
      <span className="sr-only" role="status">
        {flipped ? t("يظهر رمز العضوية", "Membership code shown") : ""}
      </span>
    </motion.section>
  )
}

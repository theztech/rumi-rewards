"use client"
/* All membership values below are fictional; no backend is connected. */
import { useEffect, useState, useTransition } from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { MotionConfig } from "motion/react"
import { ArrowDown, Settings2, Sparkles, WifiOff } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useOffline } from "./use-device"
import { setLocale, setBrandPreference } from "@/app/actions"
import { MembershipDialog } from "./membership-dialog"
import { InstallApp } from "./install-app"
import { RumiCard } from "./rumi-card"
import { RumiRewards } from "./rumi-rewards"
import { RumiBirthday } from "./rumi-birthday"
import type { Birthday } from "@/lib/birthday"
import { RumiSocialLinks } from "./rumi-social-links"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

type Brand = "rumi" | "bahi" | "oliva"
const brands: Brand[] = ["rumi", "bahi", "oliva"]
const names = {
  rumi: ["رومي", "Rumi"],
  bahi: ["باهي", "Bahi"],
  oliva: ["أوليفا", "Oliva"],
}
export function Membership({
  locale,
  initialBrand,
  initialBirthday,
}: {
  locale: "ar" | "en"
  initialBrand: Brand
  initialBirthday: Birthday | null
}) {
  const ar = locale === "ar"
  const [brand, setBrand] = useState<Brand>(initialBrand)
  const offline = useOffline()
  const [storageFailed, setStorageFailed] = useState(false)
  const [pending, startTransition] = useTransition()
  const t = (arabic: string, english: string) => (ar ? arabic : english)
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production")
      navigator.serviceWorker
        .register("/sw.js", { updateViaCache: "none" })
        .catch(() => setStorageFailed(true))
  }, [])
  function chooseBrand(value: Brand) {
    setBrand(value)
    startTransition(async () => {
      await setBrandPreference(value)
    })
  }
  return (
    <DirectionProvider direction={ar ? "rtl" : "ltr"}>
      <MotionConfig reducedMotion="user">
        <div className="app-shell" data-brand={brand}>
          <a className="skip-link" href="#membership">
            {t("انتقل إلى العضوية", "Skip to membership")}
          </a>
          <header className="masthead">
            <Link
              href="/"
              className="parent-brand"
              dir="ltr"
              aria-label={t("مكافآت رومي — الرئيسية", "Rumi rewards — home")}
            >
              <Image
                src="/brand/rumi-ink.svg"
                width={176}
                height={53}
                alt="Rumi · رومي"
                priority
              />
            </Link>
            <div className="header-actions">
              <InstallApp ar={ar} />
              <Button
                variant="ghost"
                className="language-button"
                disabled={pending}
                onClick={() =>
                  startTransition(async () => {
                    await setLocale(ar ? "en" : "ar")
                  })
                }
                lang={ar ? "en" : "ar"}
              >
                {ar ? "English" : "العربية"}
              </Button>
            </div>
          </header>
          <main id="membership" className="main-layout">
            <section
              className="member-column"
              aria-label={t("عضويتك", "Your membership")}
            >
              <div className="workspace-heading">
                <h1>
                  {brand === "rumi"
                    ? t("عضويتك", "Your membership")
                    : t(
                        `عضوية ${names[brand][0]}`,
                        `${names[brand][1]} membership`
                      )}
                </h1>
                {brand === "rumi" && !offline && (
                  <a href="#rewards" className="text-link">
                    {t("استكشف المكافآت", "Explore rewards")}
                    <ArrowDown
                      size={16}

                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
              {offline && (
                <div role="status" className="notice">
                  <WifiOff size={20} />
                  {t(
                    "أنت دون اتصال. البطاقة والرصيد غير متاحين؛ أعد الاتصال للمتابعة.",
                    "You’re offline. Card and balance are unavailable; reconnect to continue."
                  )}
                </div>
              )}
              {brand === "rumi" && !offline ? (
                <RumiCard ar={ar} />
              ) : (
                <div className="brand-empty">
                  <Sparkles size={32} />
                  <h2>
                    {offline
                      ? t("نلتقي عند عودة الاتصال", "See you back online")
                      : t(
                          `عضوية ${names[brand][0]}`,
                          `${names[brand][1]} membership`
                        )}
                  </h2>
                  <p className="muted">
                    {offline
                      ? t(
                          "لا نحفظ بطاقة خاصة أو رصيدًا على هذا الجهاز.",
                          "We don’t save a private card or balance on this device."
                        )
                      : t(
                          "تفاصيل العضوية غير متاحة حاليًا لهذه العلامة.",
                          "Membership details are currently unavailable for this brand."
                        )}
                  </p>
                </div>
              )}
              {storageFailed && (
                <p role="status" className="small muted">
                  {t(
                    "تعذّر تجهيز صفحة انقطاع الاتصال على هذا الجهاز.",
                    "Offline fallback could not be prepared on this device."
                  )}
                </p>
              )}
            </section>
            <div className="details-column">
              {brand === "rumi" && !offline && (
                <>
                  <RumiRewards ar={ar} />
                  <RumiBirthday ar={ar} initialBirthday={initialBirthday} />
                </>
              )}
            </div>
          </main>
          <div className="secondary-tools">
            <MembershipDialog
              trigger={
                <>
                  <Settings2 size={18} />
                  {t("تفضيلات العضوية", "Membership preferences")}
                </>
              }
              title={t("تفضيلات العضوية", "Membership preferences")}
              description={t(
                "لغتك، وتفاصيل تجربتك.",
                "Your language. Your experience."
              )}
            >
              <div className="preference-field">
                <label htmlFor="membership-brand">
                  {t("العضوية", "Membership")}
                </label>
                <Select
                  value={brand}
                  disabled={pending}
                  items={brands.map((value) => ({
                    value,
                    label: names[value][ar ? 0 : 1],
                  }))}
                  onValueChange={(value) => {
                    if (value) chooseBrand(value as Brand)
                  }}
                >
                  <SelectTrigger id="membership-brand">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map((value) => (
                      <SelectItem key={value} value={value}>
                        {names[value][ar ? 0 : 1]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="preference-field">
                <label htmlFor="membership-language">
                  {t("اللغة", "Language")}
                </label>
                <Select
                  value={locale}
                  disabled={pending}
                  items={[
                    { value: "ar", label: "العربية" },
                    { value: "en", label: "English" },
                  ]}
                  onValueChange={(value) => {
                    if (value)
                      startTransition(async () => {
                        await setLocale(value as "ar" | "en")
                      })
                  }}
                >
                  <SelectTrigger id="membership-language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ar">العربية</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <p className="small muted">
                {t(
                  "نحفظ تفضيلاتك وتاريخ ميلادك الاختياري (اليوم والشهر) في هذا المتصفح. لا نحفظ بطاقة أو سجل زيارات دون اتصال.",
                  "Your preferences and optional birthday (day and month) are saved in this browser. No private card or visit history is stored offline."
                )}
              </p>
            </MembershipDialog>
          </div>
          <footer>
            <span className="footer-wordmark" lang="en" dir="ltr">
              Rumi <strong>rewards</strong>
            </span>
            <RumiSocialLinks ar={ar} />
          </footer>
        </div>
      </MotionConfig>
    </DirectionProvider>
  )
}

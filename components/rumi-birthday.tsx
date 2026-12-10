"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import { CakeSlice } from "lucide-react"
import { setBirthday } from "@/app/actions"
import { daysInBirthdayMonth, type Birthday } from "@/lib/birthday"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

export function RumiBirthday({
  ar,
  initialBirthday,
}: {
  ar: boolean
  initialBirthday: Birthday | null
}) {
  const [editing, setEditing] = useState(false)
  const [day, setDay] = useState("")
  const [month, setMonth] = useState("")
  const [error, setError] = useState(false)
  const [pending, startTransition] = useTransition()
  const editButton = useRef<HTMLButtonElement>(null)
  const dayButton = useRef<HTMLButtonElement>(null)
  const interacted = useRef(false)
  const t = (arabic: string, english: string) => (ar ? arabic : english)
  const locale = ar ? "ar-JO" : "en-GB"
  const format = (value: number) => new Intl.NumberFormat(locale).format(value)
  const monthFormatter = new Intl.DateTimeFormat(locale, {
    month: "long",
    calendar: "gregory",
    timeZone: "UTC",
  })
  const months = Array.from({ length: 12 }, (_, index) => ({
    value: String(index + 1),
    label: monthFormatter.format(new Date(Date.UTC(2000, index, 1))),
  }))
  const days = Array.from(
    { length: month ? daysInBirthdayMonth(Number(month)) : 31 },
    (_, index) => ({
      value: String(index + 1),
      label: format(index + 1),
    })
  )
  const date = initialBirthday
    ? new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        calendar: "gregory",
        timeZone: "UTC",
      }).format(
        new Date(Date.UTC(2000, initialBirthday.month - 1, initialBirthday.day))
      )
    : ""

  useEffect(() => {
    if (interacted.current) (editing ? dayButton : editButton).current?.focus()
  }, [editing])

  function openEditor() {
    setDay(initialBirthday ? String(initialBirthday.day) : "")
    setMonth(initialBirthday ? String(initialBirthday.month) : "")
    setError(false)
    interacted.current = true
    setEditing(true)
  }
  function save(value: string | null) {
    setError(false)
    startTransition(async () => {
      try {
        const result = await setBirthday(value)
        if (!result.success) {
          setError(true)
          return
        }
        setEditing(false)
      } catch {
        setError(true)
      }
    })
  }
  return (
    <section className="birthday-section" aria-labelledby="birthday-heading">
      <div className="birthday-header">
        <div className="birthday-copy">
          <p className="birthday-label">
            {t("يومك المميز", "Your special day")}
          </p>
          <h2 id="birthday-heading">
            {initialBirthday
              ? t("عيد ميلادك", "Your birthday")
              : t("متى عيد ميلادك؟", "When’s your birthday?")}
          </h2>
          <p className="birthday-note" role="status">
            {initialBirthday
              ? date
              : t(
                  "أضف يوم ميلادك وشهره لنحتفل معك.",
                  "Add your day and month so we can celebrate with you."
                )}
          </p>
        </div>
        <CakeSlice
          className="birthday-drawing"
          strokeWidth={1.25}
          aria-hidden="true"
        />
      </div>
      {editing ? (
        <form
          className="birthday-form"
          aria-busy={pending}
          onSubmit={(event) => {
            event.preventDefault()
            if (day && month)
              save(`${month.padStart(2, "0")}-${day.padStart(2, "0")}`)
          }}
        >
          <div className="birthday-fields">
            <div>
              <label htmlFor="birthday-day">{t("اليوم", "Day")}</label>
              <Select
                value={day || null}
                items={days}
                disabled={pending}
                onValueChange={(value) => setDay(value ?? "")}
              >
                <SelectTrigger
                  ref={dayButton}
                  id="birthday-day"
                  aria-describedby="birthday-privacy"
                >
                  <SelectValue placeholder={t("اليوم", "Day")} />
                </SelectTrigger>
                <SelectContent>
                  {days.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="birthday-month">{t("الشهر", "Month")}</label>
              <Select
                value={month || null}
                items={months}
                disabled={pending}
                onValueChange={(value) => {
                  setMonth(value ?? "")
                  if (value && Number(day) > daysInBirthdayMonth(Number(value)))
                    setDay("")
                }}
              >
                <SelectTrigger
                  id="birthday-month"
                  aria-describedby="birthday-privacy"
                >
                  <SelectValue placeholder={t("الشهر", "Month")} />
                </SelectTrigger>
                <SelectContent>
                  {months.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <p id="birthday-privacy" className="birthday-note">
            {t(
              "اختياري، دون سنة الميلاد. يُحفظ في هذا المتصفح فقط، ويمكنك حذفه.",
              "Optional, without your birth year. Saved only in this browser; you can remove it anytime."
            )}
          </p>
          {error && (
            <p className="birthday-error" role="alert">
              {t(
                "تعذّر الحفظ. تحقق من التاريخ وحاول مجددًا.",
                "Couldn’t save. Check the date and try again."
              )}
            </p>
          )}
          <div className="birthday-actions">
            <Button type="submit" disabled={pending || !day || !month}>
              {pending ? t("جارٍ الحفظ…", "Saving…") : t("حفظ", "Save")}
            </Button>
            <Button
              type="button"
              variant="ghost"
              disabled={pending}
              onClick={() => setEditing(false)}
            >
              {t("إلغاء", "Cancel")}
            </Button>
            {initialBirthday && (
              <Button
                type="button"
                variant="ghost"
                className="birthday-remove"
                disabled={pending}
                onClick={() => save(null)}
              >
                {t("حذف التاريخ", "Remove date")}
              </Button>
            )}
          </div>
        </form>
      ) : (
        <Button
          ref={editButton}
          variant="ghost"
          className="birthday-edit"
          onClick={openEditor}
        >
          {initialBirthday
            ? t("تعديل التاريخ", "Edit date")
            : t("إضافة تاريخ الميلاد", "Add birthday")}
        </Button>
      )}
    </section>
  )
}

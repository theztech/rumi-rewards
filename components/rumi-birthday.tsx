"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import { CakeSlice, ChevronDown } from "lucide-react"
import { setBirthday } from "@/app/actions"
import { daysInBirthdayMonth, type Birthday } from "@/lib/birthday"
import { Button } from "@/components/ui/button"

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
  const dayInput = useRef<HTMLSelectElement>(null)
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
    if (interacted.current) (editing ? dayInput : editButton).current?.focus()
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
    <section
      className="birthday-section"
      data-compact={Boolean(initialBirthday) && !editing}
      aria-labelledby="birthday-heading"
    >
      <div className="birthday-header">
        <div className="birthday-copy">
          {!initialBirthday && (
            <p className="birthday-label">
              {t("يومك المميز", "Your special day")}
            </p>
          )}
          <h2
            id="birthday-heading"
            className={initialBirthday ? "birthday-heading-saved" : undefined}
          >
            {initialBirthday
              ? t("عيد ميلادك", "Your birthday")
              : t("متى عيد ميلادك؟", "When’s your birthday?")}
          </h2>
          {initialBirthday ? (
            <div className="birthday-saved-row">
              <p className="birthday-date" role="status">
                {date}
              </p>
              {!editing && (
                <Button
                  ref={editButton}
                  variant="ghost"
                  className="birthday-edit birthday-edit-inline"
                  aria-label={t("تعديل تاريخ الميلاد", "Edit birthday")}
                  onClick={openEditor}
                >
                  {t("تعديل", "Edit")}
                </Button>
              )}
            </div>
          ) : (
            <p className="birthday-note">
              {t(
                "لنحتفل معك. اليوم والشهر فقط.",
                "We’d love to celebrate with you. Just the day and month."
              )}
            </p>
          )}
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
              <div className="birthday-select">
                <select
                  ref={dayInput}
                  id="birthday-day"
                  name="birthday-day"
                  autoComplete="bday-day"
                  required
                  value={day}
                  disabled={pending}
                  onChange={(event) => setDay(event.target.value)}
                  aria-describedby="birthday-privacy"
                >
                  <option value="" disabled>
                    {t("اليوم", "Day")}
                  </option>
                  {days.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </div>
            </div>
            <div>
              <label htmlFor="birthday-month">{t("الشهر", "Month")}</label>
              <div className="birthday-select">
                <select
                  id="birthday-month"
                  name="birthday-month"
                  autoComplete="bday-month"
                  required
                  value={month}
                  disabled={pending}
                  onChange={(event) => {
                    const value = event.target.value
                    setMonth(value)
                    if (Number(day) > daysInBirthdayMonth(Number(value)))
                      setDay("")
                  }}
                  aria-describedby="birthday-privacy"
                >
                  <option value="" disabled>
                    {t("الشهر", "Month")}
                  </option>
                  {months.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </div>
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
      ) : !initialBirthday ? (
        <Button
          ref={editButton}
          variant="ghost"
          className="birthday-edit"
          onClick={openEditor}
        >
          {t("إضافة تاريخ الميلاد", "Add birthday")}
        </Button>
      ) : null}
    </section>
  )
}

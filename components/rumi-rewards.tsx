"use client"
import { useEffect, useState } from "react"
import { Check, History } from "lucide-react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { ScrollArea } from "@/components/ui/scroll-area"
import { getNewlyAvailableRewards, getRewardSummary } from "@/lib/reward-state"
import { getRewardMessage } from "@/lib/reward-messaging"
import { demoMembership } from "@/lib/demo-membership"
export function RumiRewards({
  ar,
  points = demoMembership.points,
}: {
  ar: boolean
  points?: number
}) {
  const [observed, setObserved] = useState({ points, unlocked: [] as string[] })
  if (observed.points !== points) {
    setObserved({
      points,
      unlocked: getNewlyAvailableRewards(
        demoMembership.rewards,
        observed.points,
        points
      ).map((reward) => reward.id),
    })
  }
  useEffect(() => {
    if (observed.unlocked.length === 0) return
    const timer = setTimeout(() => {
      setObserved((current) =>
        current === observed
          ? { points: current.points, unlocked: [] }
          : current
      )
    }, 6000)
    return () => clearTimeout(timer)
  }, [observed])
  const { next } = getRewardSummary(demoMembership.rewards, points)
  const t = (arabic: string, english: string) => (ar ? arabic : english)
  const format = (value: number) =>
    new Intl.NumberFormat(ar ? "ar-JO" : "en-GB").format(value)
  const dateFormatter = new Intl.DateTimeFormat(ar ? "ar-JO" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
  return (
    <>
      <section
        id="rewards"
        className="rewards-section"
        aria-labelledby="rewards-heading"
      >
        <div className="rewards-heading">
          <h2 id="rewards-heading">{t("مكافآتك", "Your rewards")}</h2>
          <span className="rewards-unit">{t("النقاط", "POINTS")}</span>
        </div>
        <span className="sr-only" role="status">
          {observed.unlocked.length > 0 &&
            demoMembership.rewards
              .filter((reward) => observed.unlocked.includes(reward.id))
              .map(
                (reward) =>
                  `${reward.title[ar ? "ar" : "en"]}: ${t("صارت متاحة بنقاطك", "Now available with your points")}`
              )
              .join(". ")}
        </span>
        <ul className="reward-list">
          {demoMembership.rewards.map((reward) => {
            const available = reward.points <= points
            const isNext = reward.id === next?.id
            return (
              <li
                key={reward.id}
                className="reward-pick"
                data-state={
                  available ? "available" : isNext ? "next" : "future"
                }
              >
                <div className="reward-row">
                  <div className="reward-copy">
                    <h3>{reward.title[ar ? "ar" : "en"]}</h3>
                    <p className="reward-meta">
                      <span className={isNext ? "reward-next" : undefined}>
                        {getRewardMessage(
                          reward,
                          ar,
                          isNext,
                          observed.unlocked.includes(reward.id)
                        )}
                      </span>
                      {isNext && (
                        <span className="sr-only">
                          {t("مكافأتك القادمة", "Your next reward")}
                        </span>
                      )}
                      {available && (
                        <span className="reward-ready">
                          <Check size={12} aria-hidden="true" />
                          {t("متاحة بنقاطك", "Available")}
                        </span>
                      )}
                    </p>
                  </div>
                  <p className="reward-cost">
                    <strong>{format(reward.points)}</strong>
                    <span className="sr-only"> {t("نقطة", "points")}</span>
                    {!available && !isNext && (
                      <span className="sr-only">
                        . {t("تحتاج نقاطًا أكثر", "Requires more points")}
                      </span>
                    )}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
        <Accordion className="visit-history">
          <AccordionItem value="visits">
            <AccordionTrigger>
              <span>
                <span className="history-symbol">
                  <History size={16} />
                </span>
                {t("زياراتك الأخيرة", "Your recent visits")}
              </span>
              <span className="history-count">
                {format(demoMembership.visits.length)}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <ScrollArea
                className="history-scroll-area"
                role="region"
                aria-label={t("سجل الزيارات", "Visit history")}
              >
                <ul>
                  {demoMembership.visits.map((visit) => (
                    <li key={visit.id}>
                      <div>
                        <strong>
                          {t("رومي · اللويبدة", "Rumi · Lweibdeh")}
                        </strong>
                        <time dateTime={visit.date}>
                          {dateFormatter.format(new Date(visit.date))}
                        </time>
                      </div>
                      <span>
                        +{format(visit.points)} {t("نقطة", "points")}
                      </span>
                    </li>
                  ))}
                </ul>
              </ScrollArea>
              {demoMembership.visits.length > 0 && (
                <p className="history-thanks">
                  {t("نوّرتنا.", "Thanks for stopping by.")}
                </p>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </>
  )
}

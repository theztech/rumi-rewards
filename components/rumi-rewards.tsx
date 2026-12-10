"use client"
import { Check, History } from "lucide-react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { ScrollArea } from "@/components/ui/scroll-area"
import { getRewardSummary } from "@/lib/reward-state"
import { demoMembership } from "@/lib/demo-membership"
export function RumiRewards({ ar }: { ar: boolean }) {
  const { next } = getRewardSummary(
    demoMembership.rewards,
    demoMembership.points
  )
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
        <ul className="reward-list">
          {demoMembership.rewards.map((reward) => {
            const available = reward.points <= demoMembership.points
            const isNext = reward.id === next?.id
            return (
              <li
                key={reward.id}
                className="reward-pick"
                data-state={
                  available ? "available" : isNext ? "next" : undefined
                }
              >
                <div className="reward-row">
                  <div className="reward-copy">
                    <h3>{reward.title[ar ? "ar" : "en"]}</h3>
                    <p className="reward-meta">
                      <span>
                        {isNext
                          ? reward.id === "coffee"
                            ? t("قهوتك القادمة", "Your next coffee")
                            : t("مكافأتك القادمة", "Up next for you")
                          : reward.description[ar ? "ar" : "en"]}
                      </span>
                      {available && (
                        <span className="reward-ready">
                          <Check size={12} aria-hidden="true" />
                          {t("جاهزة لك", "Ready for you")}
                        </span>
                      )}
                    </p>
                  </div>
                  <p className="reward-cost">
                    <strong>{format(reward.points)}</strong>
                    <span className="sr-only"> {t("نقطة", "points")}</span>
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
                  {t("شكرًا لأنك تمرّ علينا.", "Thanks for stopping by.")}
                </p>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </>
  )
}

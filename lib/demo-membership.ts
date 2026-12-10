// Fictional fixtures only. Replace through an authenticated integration before customer release.
// Each brand owns its own membership; no cross-brand balance or rules are assumed.
// Illustrative discounts improve from 3 to 3.5 to 4 JD per 100 points.
// Product rewards still need pricing against Rumi's menu; this is not an approved offer policy.
export const demoMembership = {
  name: { ar: "أمجد دراوشة", en: "Amjad Darawsheh" },
  memberSince: "2026-11-26",
  number: "RM · 000 024",
  points: 120,
  visits: [
    { id: "visit-2026-12-08", date: "2026-12-08", points: 40 },
    { id: "visit-2026-12-03", date: "2026-12-03", points: 35 },
    { id: "visit-2026-11-26", date: "2026-11-26", points: 45 },
  ],
  rewards: [
    {
      id: "three-jd-off",
      points: 100,
      title: { ar: "خصم ٣ د.أ", en: "3 JD off" },
      description: { ar: "على طلبك القادم", en: "Your next order" },
    },
    {
      id: "coffee",
      points: 150,
      title: { ar: "قهوة من اختيارك", en: "A coffee of your choice" },
      description: {
        ar: "قهوتك المعتادة، أو اختيار جديد",
        en: "Your usual, or a new favourite",
      },
    },
    {
      id: "seven-jd-off",
      points: 200,
      title: { ar: "خصم ٧ د.أ", en: "7 JD off" },
      description: { ar: "على طلبك القادم", en: "Your next order" },
    },
    {
      id: "pastry",
      points: 250,
      title: { ar: "قطعة حلوى", en: "Something sweet" },
      description: {
        ar: "قطعة حلوى مع قهوتك",
        en: "A pastry with your coffee",
      },
    },
    {
      id: "twelve-jd-off",
      points: 300,
      title: { ar: "خصم ١٢ د.أ", en: "12 JD off" },
      description: { ar: "على طلبك القادم", en: "Your next order" },
    },
  ],
} as const

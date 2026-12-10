export type Birthday = { day: number; month: number }

export function daysInBirthdayMonth(month: number): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) return 0
  // A leap year allows February 29 without collecting a birth year.
  return new Date(Date.UTC(2000, month, 0)).getUTCDate()
}

export function parseBirthday(value: unknown): Birthday | null {
  if (typeof value !== "string" || !/^\d{2}-\d{2}$/.test(value)) return null
  const [month, day] = value.split("-").map(Number)
  if (day < 1 || day > daysInBirthdayMonth(month)) return null
  return { day, month }
}

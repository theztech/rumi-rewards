import { test } from "node:test"
import assert from "node:assert/strict"
import { parseBirthday, daysInBirthdayMonth } from "../lib/birthday.ts"

test("birthday accepts month and day, including leap day without a year", () => {
  assert.deepEqual(parseBirthday("02-29"), { day: 29, month: 2 })
  assert.deepEqual(parseBirthday("12-31"), { day: 31, month: 12 })
  assert.equal(daysInBirthdayMonth(4), 30)
})

test("birthday rejects impossible dates and malformed browser values", () => {
  for (const value of ["04-31", "02-30", "00-01", "13-01", "12-00", "12-32", "2-9", "2000-02-29", "", undefined, null, {}, 229]) {
    assert.equal(parseBirthday(value), null)
  }
})

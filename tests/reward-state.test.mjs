import { test } from "node:test"
import assert from "node:assert/strict"
import { getRewardSummary } from "../lib/reward-state.ts"
import { demoMembership } from "../lib/demo-membership.ts"

test("120 points unlocks the 100-point discount while coffee stays next", () => {
  const { available, next } = getRewardSummary(demoMembership.rewards, 120)
  assert.deepEqual(
    available.map((reward) => reward.id),
    ["three-jd-off"]
  )
  assert.equal(next.id, "coffee")
  assert.equal(next.points - 120, 30)
})
test("qualification includes the exact threshold", () => {
  assert.equal(getRewardSummary(demoMembership.rewards, 99).available.length, 0)
  assert.equal(
    getRewardSummary(demoMembership.rewards, 100).available.length,
    1
  )
  const { available, next } = getRewardSummary(demoMembership.rewards, 150)
  assert.equal(available.length, 2)
  assert.equal(next.id, "seven-jd-off")
})
test("the next reward is chosen by cost, not catalog order", () => {
  const { next } = getRewardSummary([...demoMembership.rewards].reverse(), 120)
  assert.equal(next.id, "coffee")
})
test("all rewards covered has no further target", () => {
  const { available, next } = getRewardSummary(demoMembership.rewards, 300)
  assert.equal(available.length, demoMembership.rewards.length)
  assert.equal(next, undefined)
})

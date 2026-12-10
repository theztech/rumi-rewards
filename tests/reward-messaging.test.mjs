import { test } from "node:test"
import assert from "node:assert/strict"
import { getRewardMessage } from "../lib/reward-messaging.ts"

test("messages distinguish the next coffee from a newly available coffee", () => {
  const coffee = { id: "coffee", description: { ar: "قهوة", en: "Coffee" } }
  assert.equal(getRewardMessage(coffee, true, true, false), "قهوتك الجاية")
  assert.equal(getRewardMessage(coffee, true, false, true), "صار فيك تختار قهوتك")
  assert.equal(getRewardMessage(coffee, false, false, true), "Your next coffee is within reach")
})

test("new reward types are never described as a discount by default", () => {
  const reward = { id: "new-reward", description: { ar: "وصف المكافأة", en: "Reward description" } }
  assert.equal(getRewardMessage(reward, true, false, false), reward.description.ar)
  assert.equal(getRewardMessage(reward, false, true, false), "Your next reward")
  assert.equal(getRewardMessage(reward, false, false, true), "A new reward within reach")
})

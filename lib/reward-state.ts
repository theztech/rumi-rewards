// Qualification only; this does not reserve a reward or deduct any points.
export function getRewardSummary<T extends { points: number }>(
  rewards: readonly T[],
  balance: number
) {
  const available = rewards.filter((reward) => reward.points <= balance)
  const next = rewards.reduce<T | undefined>(
    (closest, reward) =>
      reward.points > balance && (!closest || reward.points < closest.points)
        ? reward
        : closest,
    undefined
  )
  return { available, next }
}

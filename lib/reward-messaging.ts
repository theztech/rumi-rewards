type Reward = {
  id: string
  description: { ar: string; en: string }
}

export function getRewardMessage(
  reward: Reward,
  ar: boolean,
  next: boolean,
  justAvailable: boolean
) {
  const discount = reward.id.endsWith("-jd-off")
  if (justAvailable) {
    if (reward.id === "coffee")
      return ar ? "صار فيك تختار قهوتك" : "Your next coffee is within reach"
    if (reward.id === "pastry")
      return ar ? "صار فيك تحلّي مع قهوتك" : "Something sweet is within reach"
    if (discount)
      return ar
        ? "صار إلك خصم على طلبك الجاي"
        : "A little off your next order, now within reach"
    return ar ? "مكافأة جديدة إلك" : "A new reward within reach"
  }
  if (next) {
    if (reward.id === "coffee") return ar ? "قهوتك الجاية" : "Your next coffee"
    if (reward.id === "pastry")
      return ar ? "شي حلو مع قهوتك" : "Something sweet with your coffee"
    if (discount) return ar ? "خصمك الجاي" : "Your next discount"
    return ar ? "مكافأتك الجاية" : "Your next reward"
  }
  if (reward.id === "coffee")
    return ar
      ? "قهوتك المعتادة، أو جرّب شي جديد"
      : "Your usual, or a new favourite"
  if (reward.id === "pastry")
    return ar ? "شي حلو مع قهوتك" : "A little something with your coffee"
  return reward.description[ar ? "ar" : "en"]
}

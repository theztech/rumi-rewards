import { cookies } from "next/headers"
import { Membership } from "@/components/membership"
export default async function Page() {
  const locale = (await cookies()).get("locale")?.value === "en" ? "en" : "ar"
  const selected = (await cookies()).get("brand")?.value
  const brand = selected === "bahi" || selected === "oliva" ? selected : "rumi"
  return <Membership locale={locale} initialBrand={brand} />
}

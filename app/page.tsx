import { cookies } from "next/headers"
import { Membership } from "@/components/membership"
import { parseBirthday } from "@/lib/birthday"
export default async function Page() {
  const locale = (await cookies()).get("locale")?.value === "en" ? "en" : "ar"
  const selected = (await cookies()).get("brand")?.value
  const brand = selected === "bahi" || selected === "oliva" ? selected : "rumi"
  const birthday = parseBirthday((await cookies()).get("rumi-birthday")?.value)
  return (
    <Membership
      locale={locale}
      initialBrand={brand}
      initialBirthday={birthday}
    />
  )
}

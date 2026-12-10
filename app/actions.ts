"use server"
import { cookies } from "next/headers"
import { parseBirthday } from "@/lib/birthday"

export async function setBirthday(value: string | null) {
  if (value !== null && !parseBirthday(value)) return { success: false }
  const cookieStore = await cookies()
  if (value === null) {
    cookieStore.delete("rumi-birthday")
  } else {
    cookieStore.set("rumi-birthday", value, {
      path: "/",
      sameSite: "lax",
      maxAge: 31536000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    })
  }
  return { success: true }
}
export async function setLocale(locale: "en" | "ar") {
  if (locale !== "en" && locale !== "ar") return
  ;(await cookies()).set("locale", locale, {
    path: "/",
    sameSite: "lax",
    maxAge: 31536000,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  })
}

export async function setBrandPreference(brand: "rumi" | "bahi" | "oliva") {
  if (!["rumi", "bahi", "oliva"].includes(brand)) return
  ;(await cookies()).set("brand", brand, {
    path: "/",
    sameSite: "lax",
    maxAge: 31536000,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  })
}

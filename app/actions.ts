"use server"
import { cookies } from "next/headers"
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

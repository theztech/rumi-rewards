import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { cookies } from "next/headers"
import "./globals.css"

const rumi = localFont({
  src: [
    { path: "./fonts/Rumi-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Rumi-Bold.otf", weight: "800", style: "normal" },
  ],
  variable: "--font-rumi",
  display: "swap",
})
const tajawal = localFont({
  src: [
    { path: "./fonts/tajawal-regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/tajawal-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
})
export const metadata: Metadata = {
  title: "Rumi rewards · مكافآت رومي",
  description: "Your Rumi membership card, points and rewards.",
  applicationName: "Rumi rewards",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Rumi rewards",
  },
  icons: { icon: "/icons/app-192.png", apple: "/icons/apple-touch-icon.png" },
}
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F7F3EE",
}
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = (await cookies()).get("locale")?.value === "en" ? "en" : "ar"
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${rumi.variable} ${tajawal.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}

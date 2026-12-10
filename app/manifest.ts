import type { MetadataRoute } from "next"
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Rumi rewards · مكافآت رومي",
    short_name: "Rumi rewards",
    description: "Your Rumi membership card, points and rewards.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F7F3EE",
    theme_color: "#F7F3EE",
    icons: [
      {
        src: "/icons/app-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/app-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}

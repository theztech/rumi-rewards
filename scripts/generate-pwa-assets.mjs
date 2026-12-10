// Public brand artwork and explicitly invalid fixture QR only. Never use member tokens.
import sharp from "sharp"
import QRCode from "qrcode"
import { mkdir, readFile } from "node:fs/promises"
await mkdir("public/icons", { recursive: true })
const originalMark = await readFile("public/brand/rumi-mark.png")
const mark = await sharp({
  create: { width: 512, height: 512, channels: 4, background: "#F7F3EE" },
})
  .composite([
    {
      input: await sharp(originalMark).resize(280, 280).toBuffer(),
      top: 116,
      left: 116,
    },
  ])
  .png()
  .toBuffer()
// All essential artwork fits within the central maskable safe circle (radius 40%).
for (const [file, size] of [
  ["app-192", 192],
  ["app-512", 512],
  ["maskable-512", 512],
  ["apple-touch-icon", 180],
]) {
  await sharp(mark).resize(size, size).png().toFile(`public/icons/${file}.png`)
}
await QRCode.toFile("public/demo-qr.png", "RUMI-DEMO-000024-NOT-VALID", {
  width: 512,
  margin: 4,
  errorCorrectionLevel: "M",
  color: { dark: "#2C1F14", light: "#FFFFFF" },
})

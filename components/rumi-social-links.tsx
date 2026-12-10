import { Globe, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

// Brand SVG marks reused from Rumi's existing website; Lucide supplies utility icons.
const brandPaths = {
  facebook:
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z",
  instagram:
    "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z",
}
function SocialMark({ name }: { name: keyof typeof brandPaths }) {
  return (
    <svg
      viewBox="0 0 256 256"
      width={20}
      height={20}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={brandPaths[name]} />
    </svg>
  )
}

export function RumiSocialLinks({ ar }: { ar: boolean }) {
  const links = [
    {
      href: "https://www.rumijordan.com/",
      label: ar ? "موقع رومي" : "Rumi website",
      icon: <Globe aria-hidden="true" />,
    },
    {
      href: "https://www.instagram.com/rumi.amman",
      label: ar ? "رومي على إنستغرام" : "Rumi on Instagram",
      icon: <SocialMark name="instagram" />,
    },
    {
      href: "https://www.facebook.com/rumicafejo/",
      label: ar ? "رومي على فيسبوك" : "Rumi on Facebook",
      icon: <SocialMark name="facebook" />,
    },
    {
      href: "https://maps.app.goo.gl/uCx6T5mhJx2i3eXq7",
      label: ar ? "موقع رومي على الخريطة" : "Find Rumi on Maps",
      icon: <MapPin aria-hidden="true" />,
    },
  ]
  return (
    <nav
      className="footer-socials"
      aria-label={ar ? "روابط رومي" : "Rumi links"}
    >
      {links.map(({ href, label, icon }) => (
        <Button
          key={href}
          variant="ghost"
          size="icon"
          nativeButton={false}
          className="footer-social-link"
          render={
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={label}
              aria-label={`${label} — ${ar ? "يفتح في تبويب جديد" : "opens in a new tab"}`}
            />
          }
        >
          {icon}
        </Button>
      ))}
    </nav>
  )
}

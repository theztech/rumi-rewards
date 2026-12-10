"use client"
import { useEffect, useState } from "react"
import { Download, Share, PlusSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MembershipDialog } from "./membership-dialog"
import { useDevice } from "./use-device"
interface InstallEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}
export function InstallApp({ ar }: { ar: boolean }) {
  const [prompt, setPrompt] = useState<InstallEvent | null>(null)
  const { installed, ios, security, iosChrome } = useDevice()
  const [justInstalled, setJustInstalled] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const ready = (event: Event) => {
      event.preventDefault()
      setPrompt(event as InstallEvent)
    }
    const done = () => {
      setJustInstalled(true)
      setPrompt(null)
    }
    window.addEventListener("beforeinstallprompt", ready)
    window.addEventListener("appinstalled", done)
    return () => {
      window.removeEventListener("beforeinstallprompt", ready)
      window.removeEventListener("appinstalled", done)
    }
  }, [])
  if (installed || justInstalled) return null
  return (
    <MembershipDialog
      trigger={
        <>
          <Download size={18} />
          <span className="install-full">
            {ar ? "تثبيت التطبيق" : "Install app"}
          </span>
          <span className="install-short">{ar ? "تثبيت" : "Install"}</span>
        </>
      }
      title={ar ? "تثبيت مكافآت رومي" : "Install Rumi rewards"}
      description={
        ar
          ? "بطاقتك أقرب. أضف مكافآت رومي إلى شاشتك الرئيسية."
          : "Your card, one tap away. Add Rumi rewards to your home screen."
      }
    >
      {security === "insecure" && (
        <p className="install-notice" role="status">
          {ar
            ? "رابط المعاينة هذا يستخدم HTTP. التثبيت الكامل للتطبيق يحتاج رابط HTTPS موثوقًا؛ السماح بعنوان الشبكة وحده لا يكفي."
            : "This preview uses HTTP. Full app installation needs a trusted HTTPS link; allowing the network address alone is not enough."}
        </p>
      )}
      {failed && (
        <p role="status" className="install-notice">
          {ar
            ? "تعذّر فتح نافذة التثبيت. استخدم خطوات المتصفح أدناه."
            : "The install prompt could not open. Use your browser’s installation steps below."}
        </p>
      )}
      {prompt && security === "secure" ? (
        <Button
          className="install-action"
          onClick={async () => {
            try {
              await prompt.prompt()
              await prompt.userChoice
            } catch {
              setFailed(true)
            } finally {
              setPrompt(null)
            }
          }}
        >
          {ar ? "تثبيت التطبيق" : "Install app"}
          <Download size={18} />
        </Button>
      ) : (
        <div className="install-steps">
          <Share />
          <p>
            {iosChrome
              ? ar
                ? "في Chrome على iPhone، اضغط زر المشاركة بجانب شريط العنوان، ثم «إضافة إلى الشاشة الرئيسية»، ثم «إضافة». إذا لم يظهر الخيار، افتح الرابط في Safari واستخدم قائمة المشاركة."
                : "In Chrome on iPhone, tap Share beside the address bar, then Add to Home Screen, then Add. If the option is missing, open this link in Safari and use Share."
              : ios
                ? ar
                  ? "افتح قائمة المشاركة في Safari، ثم اختر «إضافة إلى الشاشة الرئيسية». فعّل «فتح كتطبيق ويب» إن ظهر، ثم اضغط «إضافة»."
                  : "In Safari, open Share, then Add to Home Screen. Keep Open as Web App on if shown, then tap Add."
                : ar
                  ? "من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». إن لم يظهر الخيار، جرّب Chrome على Android أو Safari على iPhone."
                  : "Open your browser menu and choose Install app or Add to Home Screen. If unavailable, try Chrome on Android or Safari on iPhone."}
          </p>
          <PlusSquare />
        </div>
      )}
      <p className="small muted">
        {ar
          ? "التثبيت لا يحفظ بطاقة خاصة أو رصيدًا دون اتصال."
          : "Installing does not save a private card or balance offline."}
      </p>
    </MembershipDialog>
  )
}

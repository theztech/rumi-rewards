# Rumi rewards

Mobile-first Rumi membership UI, built on the existing Next 16.4.6 / Base UI / Maia / Stone / Lucide setup. English uses the original Rumi Regular and Bold OTF files copied byte-for-byte from `../rumijordan/app/font/`; Arabic uses self-hosted Tajawal (license alongside the files). The sibling projects were read only. The original Rumi artwork is used for the header, card, and install icons.

## Data and integration boundary

All points, rewards, visits and the card number are fictional fixtures. At the product owner's request, there are no demo labels in the visual UI. This does **not** make this a live loyalty service: the QR encodes `RUMI-DEMO-000024-NOT-VALID`, the card dialog explains that membership services are unavailable, and there is no redemption action or transaction API. Replace the fixture components with an authenticated backend before customer release. Odoo integration, earning rules, reward thresholds and brand participation remain unverified. Bahi/Oliva do not inherit Rumi balances or rewards.

Locale, brand preferences and the optional birthday (month/day only, no year) are persisted in HttpOnly, SameSite=Lax cookies, Secure in production, for up to one year. Birthday entry explicitly explains browser-only storage and supports editing and deletion. This is a browser preference, not an authenticated member record or proof of gift eligibility; account integration and gift policy remain unfinished. Server rendering sets `html[lang]`, `html[dir]` and the Base UI DirectionProvider from the same locale. Switching language preserves the selected brand and birthday. Birthday data is never added to public offline assets or service-worker caches.

## Install and offline behavior

The membership-code button sits inside the dark balance face, before the next-reward details in reading and keyboard order. It and the visible reverse-side return button retain the flip focus handling and reduced-motion behavior. Rewards precede the compact birthday section. Available rewards use the existing warm surface and check/text; upcoming rewards use stronger type, while future reward titles use the existing muted text color without opacity. Small text on the warm available surface uses the darker existing text tokens (muted text contrast 5.33:1), rather than primary brown (4.28:1 on that surface).

- The membership QR face requests a screen wake lock in secure contexts when supported, including while its enlargement dialog is open. It releases on returning to the balance, hiding the page, or unmounting, and requests again on returning to the visible QR. Late requests are released after dismissal. Denial, battery-saving restrictions and unsupported browsers silently retain normal QR behavior; no lock is promised or simulated.

- Manifest: `/manifest.webmanifest`, stable id `/`, start URL `/`, scope `/`, standalone display, themed browser chrome. No membership tokens occur in install or entry URLs.
- Real PNG icons: 192, 512, Apple touch 180, and separate maskable 512. The original Rumi mark stays inside the maskable central safe circle. Regenerate with `node scripts/generate-pwa-assets.mjs`.
- On eligible Chromium browsers, the installation dialog invokes the captured `beforeinstallprompt` only after a user click. Otherwise it provides browser-menu guidance. iPhone/iPad instructions explain Share → Add to Home Screen and Open as Web App where shown. Standalone mode hides the installation entry.
- Service worker registration is production-only. Test with `npm run build && npm run start`, not dev mode. HTTPS is required on a deployed host; localhost is a development exception. No deployment has been performed.
- The service worker caches an explicit allowlist of public offline HTML, brand artwork and icons. It never writes navigation HTML, APIs, RSC, Next chunks, member history, balances, tokens or QR images to CacheStorage. Navigations use the network and fall back to the bilingual public offline page on failure. Increment the cache version when public offline assets change; old caches with this app's prefix are removed at activation.
- An already-open app hides the card, points, rewards and visits when the browser reports offline. The offline page cannot display a private membership card or redeem rewards. Private offline card storage requires a separate privacy design.
- Installation on a real iPhone/Android and standalone launch should still be checked on physical devices before release; desktop automation cannot establish all platform behaviors.

## Verification

`npm run typecheck`, `npm run lint`, `npm run build`, `node --test tests/*.test.mjs`.

The service-worker tests cover network-only token navigations, offline fallback, and refusal to intercept APIs, RSC, third-party URLs, query-bearing static assets and writes. Browser checks cover locale/direction and brand persistence, QR modal focus trapping and restoration, responsive widths, public cache contents and offline fallback with the local production server stopped.

## Official implementation references

- Bundled `node_modules/next/dist/docs/01-app/02-guides/progressive-web-apps.md` and the bundled manifest/cookies/font guides, matching the installed version.
- [Chrome install criteria](https://web.dev/articles/install-criteria).
- [WebKit Home Screen web apps](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).
- [Safari 26 web app behavior](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/).

Final verification: production build, TypeScript, ESLint and all three service-worker tests pass. axe-core 4.12.1 found zero violations in English and Arabic; gradient-related contrast results were checked separately: cream on the lighter card endpoint is 10.80:1, muted card text 7.88:1, muted text on the page 6.01:1, and primary on the page 4.82:1. No horizontal overflow at 320, 768, 1024 or 1440 CSS pixels. Production HTML responds with `private, no-cache, no-store`; the service worker responds with `no-cache, no-store, must-revalidate`.

The brand switcher now lives under Membership preferences. The install entry is explicitly labelled Install app and appears near the top of the page, including mobile. Chrome on iPhone has specific Share → Add to Home Screen guidance ([Google Chrome Help](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DiOS&hl=en)). An HTTP LAN preview explains why full secure-context PWA installation is unavailable; `allowedDevOrigins` only permits development requests and does not provide HTTPS. A Home Screen shortcut alone does not establish offline capability.

The membership surface now combines the balance, next-reward progress and code action in one pass. The coffee illustration and watermark use original Rumi artwork. The installed Maia/Base UI shadcn components now provide Dialog, Select, Progress, Accordion and Button; bespoke modal/focus and select implementations are avoided. Decorative borders and repeated dividers were removed. The latest iteration was checked technically, without screenshots or a visual review at the owner's request: QR focus trap/restoration, keyboard brand selection, locale persistence and 320px overflow checks pass in both languages. Fixtures are centralized in `lib/demo-membership.ts`.

The membership pass now flips on touch/click or keyboard activation using a Motion spring and CSS 3D perspective. Both faces share one grid cell to preserve layout. The reverse shows the QR and offers the existing shadcn enlargement dialog; tapping the reverse or pressing Escape returns to the balance. Hidden faces are inert and excluded from assistive technology; focus follows the active face. Closing the enlargement dialog restores its trigger without flipping the card. Reduced motion switches faces immediately, including when the device setting changes while the page is open. Verified through automated DOM/focus checks only, without visual inspection.

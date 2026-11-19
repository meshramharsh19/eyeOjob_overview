# EyeOJob — marketing website

The public website for **EyeOJob**, the job application tracker that reads job emails from Gmail and
organizes them into one dashboard. This is a standalone static site: it never touches the EyeOJob backend
or database, and it never handles authentication. **Log in** and **Get started** link to the existing app.

| | URL (default) | Configured by |
| --- | --- | --- |
| Marketing site (this repo) | `https://www.eyeojob.in` | `VITE_SITE_URL` |
| Existing application | `https://eyeojob.in` | `VITE_APP_URL`, `VITE_LOGIN_PATH`, `VITE_REGISTER_PATH` |
| Backend (not called) | `https://eyeojob.in` | `VITE_API_URL` |

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · GSAP 3 + ScrollTrigger · Lucide React.

---

## Quick start

```bash
npm install
cp .env.example .env      # adjust URLs if needed
npm run dev               # http://localhost:5173
npm run build             # type-check + production build → dist/
npm run preview           # serve dist/ on http://localhost:4173
```

Node 20.19+ (or 22) is required.

---

## Before launch checklist

1. **Confirm product facts.** Every FAQ answer and privacy point that depends on how the live app behaves is
   flagged with `needsReview: true` in `src/data/faq.ts` and `src/data/privacy.ts` (Gmail scope, AI extraction,
   data retention, disconnecting, account deletion, manual entry, pricing). Edit the text to match the app and
   the privacy policy, then remove the flags. No certifications, guarantees or prices are claimed anywhere.
2. **Check the app routes.** Set `VITE_LOGIN_PATH` / `VITE_REGISTER_PATH` to the app's real login and sign-up
   paths.
3. **Replace placeholder media** (see below).
4. **Domain.** If the site lives somewhere other than `www.eyeojob.in`, update `VITE_SITE_URL` and the domain
   in `public/robots.txt` and `public/sitemap.xml`.
5. Run Lighthouse against `npm run preview` (mobile + desktop) and test on a real phone.

---

## Replacing placeholders

Everything that is a placeholder is labelled as one.

| What | Where | Notes |
| --- | --- | --- |
| Demo videos | `public/media/videos/placeholder-*.mp4` | 8-second clips generated from the mockups, with a "Placeholder recording" label burned in |
| Video posters | `public/media/posters/*.webp` / `.avif` | 1280×720, rendered from the HTML mockups |
| Video list | `src/config/videos.ts` | Set `sources`, `poster`, `duration`, and `isPlaceholder: false` |
| Dashboard / email mockups | `src/components/mockups/*`, `src/data/applications.ts`, `src/data/emails.ts` | HTML recreations with fictional companies; restyle to match the real UI or swap for screenshots |
| OG image | `public/og-image.png` | 1200×630 |

While `isPlaceholder` is `true`, the player shows "Placeholder clip — the full recording is on its way."
See `docs/MEDIA.md` for export settings.

---

## Project structure

```
src/
  app/App.tsx                 page composition (12 sections, in order)
  animations/
    gsap.ts                   GSAP + ScrollTrigger registration, shared easing/durations
    media.ts                  breakpoint + reduced-motion conditions for gsap.matchMedia
    utils.ts                  selectors, count-up
  hooks/useScene.ts           runs a section's scene with matchMedia + full cleanup
  components/
    layout/                   Navbar (incl. mobile menu), Footer
    common/                   Button, Logo, FocusBrackets, StatusBadge, SectionIntro, BrowserFrame
    mockups/                  Dashboard, DashboardCompact, MailNotification, ScaledCanvas
    video/                    VideoModal (lazy-loaded), Poster
  sections/<Name>/
    <Name>.tsx                markup only (data-* hooks for animation)
    <name>.anim.ts            the GSAP scene for that section
  config/                     site URLs (env), video list
  data/                       FAQ, privacy, mock applications/emails
  lib/analytics.ts            privacy-safe event tracking
  styles/index.css            Tailwind v4 theme tokens, type scale, utilities
```

Presentation and motion are separated: components expose `data-*` attributes, and each `*.anim.ts` file
exports a `SceneBuilder` that `useScene()` runs inside `gsap.matchMedia()`.

---

## Motion system

* **One easing language** (`animations/gsap.ts`): `expo.out` for arrivals, `power2.inOut` for travel, `none`
  for scrubbed scenes. No bounce except a small `back.out` on status badges.
* **Five signature moments**
  1. Hero entrance — navbar → headline lines (the second line pulls into focus) → copy → CTAs → dashboard
     rises → email cards arrive and focus brackets lock on. On scroll the dashboard flattens and cards drift.
  2. Chaos → clarity (`Problem`) — pinned on desktop; each problem's fragments fly into an organized list.
  3. Dashboard reveal (`Solution`) — aperture mask opens, then sidebar, counters, rows, badges, activity.
  4. Email → record (`EmailIntelligence`) — pinned on desktop; focus brackets travel across the email while
     extracted fields fill in.
  5. Pipeline progression — a card travels Applied → Offer (scrubbed, not pinned), labelled as an illustration.
* **Only two pinned scenes.** Everything else scrubs within normal scrolling or plays once.
* **Responsive variants** via `gsap.matchMedia`: desktop (full), tablet (no pins), mobile (simple reveals),
  and `prefers-reduced-motion` (final states, no movement). Scrubbed scenes reverse cleanly when scrolling up.
* Only `transform`, `opacity`, `clip-path` and a one-off `filter` on the hero line are animated.

---

## Analytics

`src/lib/analytics.ts` tracks: `hero_cta_click`, `signup_click`, `login_click`, `demo_video_start`,
`demo_video_complete`, `faq_toggle`. Set `VITE_ANALYTICS_PROVIDER` to `plausible` (with
`VITE_PLAUSIBLE_DOMAIN`) or `ga4` (with `VITE_GA4_ID`); otherwise events go to `window.dataLayer` if present.
Properties are short identifiers only (e.g. `{ video: 'walkthrough' }`); anything containing `@` is dropped.
No email content or personal data is ever sent.

---

## Accessibility

* Semantic landmarks, one `h1`, labelled sections, skip link.
* Keyboard: mobile menu (Escape closes, focus returns), FAQ accordion (`aria-expanded`/`aria-controls`,
  collapsed panels are `inert`), video dialog (focus trap, Escape, background `inert`, custom controls with
  labels — Space/K play-pause, ←/→ seek).
* Visible focus rings; reduced-motion support throughout.

---

## Deployment

The build output (`dist/`) is static. Pick one:

* **Netlify** — `netlify.toml` is included. Set the `VITE_*` variables in Site settings → Environment.
* **Vercel** — `vercel.json` is included. Set the `VITE_*` variables in Project settings.
* **Your own VM (e.g. Azure) with nginx** — use `deploy/nginx.conf`; upload `dist/` to `/var/www/eyeojob-web`.
  `.github/workflows/deploy-vm.yml` does this over SSH/rsync on tags `v*` or manual dispatch (secrets:
  `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY`, optional `DEPLOY_PATH`; variables: the `VITE_*` values).

CI (`.github/workflows/ci.yml`) lints and builds every push and pull request.

DNS: point `www.eyeojob.in` (and the apex, redirected to `www`) at the static host. The app and API keep
their own subdomains and deployments — nothing in this repo changes them.

After deploying, check: `/`, `/robots.txt`, `/sitemap.xml`, `/og-image.png`, a video plays, and Log in /
Get started open the app's login and registration pages.

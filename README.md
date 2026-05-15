# DevPortfolio

A premium, dark-mode developer portfolio built with Next.js (App Router),
TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- **Next.js 14** (App Router, static export–ready)
- **TypeScript** in strict mode
- **Tailwind CSS** with CSS-variable theme tokens
- **Framer Motion** for restrained, intentional micro-interactions
- **next/font** with Inter (UI) + JetBrains Mono (labels)

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Editing content

All copy, links, and project metadata live in a single typed module:

- [`content/portfolio.ts`](content/portfolio.ts) — profile, socials, nav, projects,
  experience, skills. Fields marked `TODO` are the ones to replace.

Drop project screenshots into [`public/projects/`](public/projects/) using
the slugs documented there.

### Résumé

- **Sidebar / hero / mobile:** **Résumé** downloads your PDF (`download`
  attribute) from **`RESUME_PDF_URL`** in [`content/portfolio.ts`](content/portfolio.ts),
  saved as **`profile.resumeDownloadFilename`** when the browser allows it.
- **Web résumé (optional):** [`/resume`](http://localhost:3000/resume) — HTML
  version generated from `portfolio.ts`; **Download PDF** uses the same file.
- **Replacing the file:** keep it under `public/projects/` or update
  `RESUME_PDF_URL` / `resumeDownloadFilename`.

Optional **education** lives in the `education` array in `portfolio.ts`.

## Project structure

```
app/
  globals.css        # Theme tokens, base styles, reduced-motion guard
  layout.tsx         # Fonts, metadata, root shell
  page.tsx           # Section composition
  resume/page.tsx    # Printable résumé + PDF download link
components/
  Sidebar.tsx        # Sticky desktop nav with scroll-spy
  MobileHeader.tsx   # Mobile drawer nav
  SectionHeading.tsx
  SocialIcon.tsx
  Footer.tsx
  hooks/
    useActiveSection.ts
  sections/
    Hero.tsx
    About.tsx
    Projects.tsx
    Experience.tsx
    Skills.tsx
    Contact.tsx
content/
  portfolio.ts       # Single source of truth for all copy and links
public/
  projects/          # Screenshots (see README inside)
```

## Design system

Theme tokens are defined as CSS variables in
[`app/globals.css`](app/globals.css) and exposed through Tailwind in
[`tailwind.config.ts`](tailwind.config.ts):

- `bg`, `bg-elevated`, `bg-subtle` — layered dark surfaces
- `fg`, `fg-muted`, `fg-subtle` — text hierarchy
- `border`, `border-strong` — divider strengths
- `accent`, `accent-muted` — single restrained accent (muted teal/cyan)

To change the brand hue, edit the `--accent` and `--accent-muted` values.

## Deploy

Optimized for [Vercel](https://vercel.com). Push to a GitHub repo and import.

### Contact form environment

The contact form sends email through [Resend](https://resend.com). The recipient
is already set to `nikoonavid@yahoo.com` in `.env.local` and `.env.example`.
Add your Resend API key locally and in Vercel Project Settings:

```bash
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL_TO=nikoonavid@yahoo.com
```

Get the key from Resend: sign in → **API Keys** → **Create API Key**, then copy
the `re_...` value into `.env.local`. **`CONTACT_EMAIL_TO` defaults to
`nikoonavid@yahoo.com`**, but you can override it in `.env.local` if needed.

**Important:** after editing `.env.local`, stop your dev server completely and run
`npm run dev` again. Next.js only reads env vars on startup.

If the form still fails, the UI now surfaces Resend’s error text — common fixes:
double-check the API key (no accidental spaces), verify your Resend account is
active, and confirm you’re allowed to send from `onboarding@resend.dev` while
testing.

**Security:** if your API key appeared in a screenshot or chat, revoke it in
Resend and create a new one.

On Vercel, add the same variables in Project Settings → Environment Variables
and redeploy.

The API route is [`app/api/contact/route.ts`](app/api/contact/route.ts). It
validates inputs, uses a honeypot field, applies lightweight rate limiting, and
sends a formatted email with `replyTo` set to the sender.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Run production build |
| `npm run lint` | ESLint |
| `npm run type-check` | TypeScript only |

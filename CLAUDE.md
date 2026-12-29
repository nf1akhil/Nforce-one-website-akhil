# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install      # install deps
npm run dev      # dev server at http://localhost:3000
npm run build    # production build (also type-checks; the main correctness gate)
npm run lint     # next lint (eslint-config-next / core-web-vitals)
```

There is no test suite. Verify changes with `npm run build` plus a visual check in the browser. The site is motion-heavy, so check it at mobile width (~389px, where there must be no horizontal overflow) and with `prefers-reduced-motion` on.

- Visual check: `npm run build`, then `npx next start -p 3123`. Scroll a section into view before a screenshot, because `<Reveal>` content stays hidden until then.
- If a dev server is already running (check 3000 and 3001), check against that and use `npx tsc --noEmit` + `npm run lint`. Don't run `npm run build` or a second dev server alongside it, because they all write to `.next`. Run the build once it is stopped.
- "Text content does not match server-rendered HTML" with correct code usually means two dev servers are sharing `.next` and one is stale. Compare `curl` output from each port, then restart a single server.
- gstack `/browse` creates `.gstack/` and adds it to `.gitignore`. Undo both afterwards unless the user wants them kept.
- `/browse` can restart mid-run and lose its viewport. Set `viewport` again before each group of checks and confirm `innerWidth`.
- `/browse` can't emulate reduced motion. Use a Node script with gstack's Playwright (`~/.claude/skills/gstack/node_modules/playwright`) and `reducedMotion: "reduce"`, and check the console for hydration errors.

## Stack

Next.js 14 App Router · React 18 · TypeScript (strict) · Tailwind 3 · Framer Motion 11 · Lenis (smooth scroll) · lucide-react icons. The marketing site is fully static: there is no backend, API route or env vars. The `@/*` path alias maps to the repo root.

## Architecture

**Route files are thin; views hold the UI.** Each `app/**/page.tsx` is a server component that exports `metadata` and builds the same page shell:

```tsx
<main className="relative min-h-screen w-full overflow-x-clip bg-paper">
  <Navbar />  <XxxView />  <ContactCTA secondary={...} />  <Footer />
</main>
```

The page content lives in a `"use client"` component in `components/` (`AboutView`, `CapabilitiesView`, `CareersView`, `ContactView`, `TelecomView`, `ServiceView`, `JobDetailView`, `QualityEngineeringView`, …). New pages should follow this pattern. Legal pages (`privacy`, `terms`) share `LegalDoc`.

**The home page (`app/page.tsx`) is the exception.** It is a client component made of many section components. Its central piece is a scroll-linked scene: a single `useScroll` on the About section ref drives `scrollYProgress`. That value goes to both `SharedHand`, a sticky robotic-hand layer behind `Hero` + `Capabilities`, and `AboutHero`, a pinned section where the robot exits and the human hand points at thumbnails that zoom into cards. They move in lockstep, so if you change one, check the other.

**Tech stack orbit:** `TECH` in `components/TechOrbit.tsx` is the logo list (SVGs in `public/images/tech/`). From `xl` it sits inside `AboutHero`; below that, `TechStackBand` shows it as an arc. Keep LangSmith and LangGraph opposite each other (near-identical logos) and stay at about 20 logos so they don't overlap. Only list tools the user has confirmed.

**Data modules are the single source of truth.** Keep content changes in these files rather than in the views:
- `components/services.ts`: `SERVICES` + `getService()`. Read by the home marquee (`InnovationServices`), the capabilities grid (`ServicesGrid`) and `app/services/[slug]` (via `generateStaticParams`). There is no `/services` index page; link to `/capabilities#services`.
- `components/careersData.ts`: `ROLES` + `getRole()`. Read by `CareersView` and `app/careers/[slug]`. The role copy is placeholder text.

**Positioning:** NForce One serves many industries, not only telecom. On the home page, `InnovationServices` covers what we do and `TelecomHighlight` (legacy name, now `#industries`) covers who we serve. Don't repeat the services list there, and don't list industries the user hasn't confirmed.

**Motion conventions:**
- The house easing is `EASE = [0.16, 1, 0.3, 1]`, exported from `components/Reveal.tsx`. Use `<Reveal>` for scroll-in fade-ups.
- Every animation must respect reduced motion. Use `useReducedMotion()` from `components/reducedMotion.tsx`, never Framer's, which causes hydration errors (`initial={reduce ? false : …}`). `ReducedMotionBoundary` in `app/layout.tsx` remounts the page once the setting is known. `globals.css` also has a `prefers-reduced-motion` fallback, and `SmoothScroll` (Lenis, mounted in `app/layout.tsx`) turns itself off under that setting.
- Framer Motion writes an inline `transform`. Don't mix Tailwind `translate-*` centering with animated transforms on the same element; put the offset in the motion values instead.
- Run endless loops as CSS `transform` keyframes, not Framer `animate`. JS-driven loops shake on phones.
- The CSS marquees (`globals.css`) are sped up or slowed down per element through the `--marquee-duration` custom property.

**Forms are UI only.** The contact stepper (`ContactView`) and the job application form (`JobDetailView`) call `preventDefault()` and only switch to a "submitted" state. Nothing is sent anywhere.

## Design system

Before any visual change, read `DESIGN.md` and the direction contract in `app/layout.tsx`. The contract is emitted on purpose as a hidden HTML comment in the built page, so keep it in place. Per-surface contracts live in `.impeccable/surfaces/`. Key rules:
- Tailwind tokens: `paper` #F5F5F5, `ink` #080808, `graphite`, `accent` (the single signal red), `max-w-shell` (1680px), and `font-sans` (Manrope via the `--font-manrope` variable).
- **The accent is currently `#930100`** (`tailwind.config.ts`, `--accent` in `globals.css`; commit "switch signal red to #930100"). `DESIGN.md` and the `.impeccable` surface notes still say `#D90000`, which is out of date. Always use the token, never a hex value.
- Use one accent only. No decorative gradients and no generic card grids. Hairlines are `border-ink/10`–`/15`, and secondary text is ink at reduced opacity, not flat gray.
- Use `text-balance` on large headings so no single word is left on the last line.
- Icons are outline Lucide icons, with the authored sparkle/NF1 marks in `components/icons.tsx`. No emoji.
- The hands artwork is `public/images/hands-cutout.webp`, a grayscale cutout with a transparent ground. Don't use a blend mode on it. `hands-visual.png` is the original; its ground is an uneven gray darker than `paper`, so placing it directly shows a box.
- Placeholder content (client logos, case studies, testimonials, product media, `ComingSoon`) is labelled as pending on purpose. Don't present it as real content.
- **Logo:** `public/images/logos/round-logo.png` in both `Navbar` and `Footer`. The live-text NF1 lockup in `DESIGN.md` is out of date. The navbar logo scales down on scroll.
- For fixed-size `next/image` images, set `width`/`height` to the display size, not the file's size. Oversized values make the browser downscale a huge image, which looks blurry.
- The navbar must stay `h-20` (5rem): the hero and `SharedHand` use `calc(100svh-5rem)`.
- Don't put a position class (`relative`/`absolute`) in a component's base classes if callers pass their own. Tailwind's CSS order decides the winner, not the order in `className`.

## Git workflow

PRs have gone from `website-updates` into `main` (#1, #2). Run `git fetch` first, because `main` moves when PRs merge.

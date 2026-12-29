# NForce One — Design System

Recorded from the built hero surface (`app/`, `components/`). Ground truth, not intention.
Mode: **Persuade**. The hero is the product's argument: *one engineering team, many
solutions*, dramatized by a robotic hand and a human hand reaching to meet.

## Foundations

### Color
Restrained strategy — a near-white ground, ink text, and a single signal red. No gradients
as decoration; emphasis comes from weight, size, and the one accent.

| Token | Value | Role |
|-------|-------|------|
| `paper` | `#F5F5F5` | Page ground, nav, strip backgrounds |
| `ink` | `#080808` | Headlines, body, icons, the CTA pill |
| `accent` / `accent-600` | `#D90000` / `#C40000` | The ONE accent: "Solutions", active nav underline, selection |

Hairlines/separators are `ink` at 10–15% opacity (`border-ink/10`, `/15`), never a solid gray.
Secondary text is tinted from ink (`text-ink/70`, `/85`, `text-neutral-500`), never flat gray.

### Typography
**Manrope** (self-hosted via `next/font/google`, weights 400–800, exposed as `--font-manrope`
/ `font-sans`). Display voice is Manrope Extrabold at tight tracking.

| Role | Spec |
|------|------|
| Display headline | `clamp(1.95rem, 5.4vw, 4.55rem)`, weight 800, `leading-[0.96]`, `tracking-[-0.035em]` |
| Eyebrow / annotations | 11–12.5px, weight 600–700, uppercase, `tracking-[0.16em]`–`[0.24em]`, neutral-500 |
| Body / description | `clamp(1rem, 1.25vw, 1.15rem)`, weight 500, `leading-[1.6]`, measure ≤ 680px |

### Motion
One authored load moment, exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) from a near-visible
default; ambient motion is quiet. Everything is gated on `prefers-reduced-motion` (hook +
global CSS fallback).
- **Hands converge:** the artwork is drawn twice and clipped at the center; the robotic (left)
  half slides in from the left and the human (right) half from the right (~1.5s), so the
  fingertips "arrive" at center. Y-centering is carried inside the motion values (not a Tailwind
  translate) because Framer writes an inline `transform` that would otherwise override it.
- **Copy:** eyebrow → headline → description stagger up (0 / 0.12 / 0.24s).
- **Ambient:** a very slow orbital-ellipse rotation (160s linear) and faint four-point-star twinkle.

## Materials & components

- **Artwork cutout:** the hands (`public/images/hands-cutout.webp`, 3:1) are a grayscale cutout
  with a transparent ground, laid over paper with no blend mode or filter. The original
  (`hands-visual.png`) has an uneven gray ground darker than paper, so it shows a box if placed
  directly. A soft top paper gradient keeps the headline + description on clean paper
  and a light bottom gradient grounds the base; the hands stay vivid in the central meeting band.
- **Icons:** Lucide, outline only, nav icons `strokeWidth={2}`–`2.2`. The four-point sparkle and
  NF1 wordmark are authored SVG/text (`components/icons.tsx`). No emoji.
- **NF1 lockup:** sparkle + "NF" (ink) / "1" (accent), italic, tight tracking — recreated as live
  text so it reads on the light nav (the supplied logo JPG is black-background and not placed).
- **CTA:** black pill (`rounded-full bg-ink text-paper`), arrow nudges right on hover, lifts 2px.
- **Nav:** sticky, `bg-paper/85 backdrop-blur`; center links with `w-px` hairline separators;
  active item carries a 2px accent underline + chevron; collapses to an animated hamburger panel
  below `lg`.
- **Annotations:** small uppercase labels with sparkle + hairline nodes, shown only at `xl` — left
  (AI & Intelligent Automation) and a right group (Quality/Digital Engineering, Technology Consulting).

## Layout & responsive
- Single-viewport hero: `min-h-[calc(100svh-5rem)]`, flex column; centered copy in the upper third,
  the hands artwork absolutely layered behind and meeting at center.
- Breakpoints: artwork scale/position and fade depth step at `sm` and `lg`; side annotations show
  only at `xl`. No horizontal overflow at 389px (verified).
- Spacing rhythm: responsive `clamp()` paddings; more air above a heading than below it.

## Assets to replace / confirm
- `public/images/hands-visual.png` — the supplied original; the page uses `hands-cutout.webp`, made from it.
- `public/images/NFroce-logo-2048x1466.jpg` — supplied brand logo (black background). The nav
  wordmark is recreated as live text; swap in an official on-light lockup if one exists.
- `public/images/hero-refernce.png` — the design reference comp only; not used in the page.

# Design System: rizzki.id

The design rules for `rizzki.id`. Tokens live in `src/styles/global.css`, and components live in `src/components/`.

---

## 1. Design Read & Dials

- **Identity:** Personal flagship, IT partner showcase, and bilingual feed (English at `/`, Bahasa Indonesia at `/id/`) for Rizki.
- **Visual language:** High-craft charcoal and paper dual-theme, full-bleed edge-to-edge canvas, monumental geometric sans paired with light italic serif accents, architectural vertical hero beams bleeding seamlessly behind the header, crisp 1px hairlines, and a deeper electric-blue accent derived from `#0099ff`.
- **Dials:** `ENERGY 3 / RHYTHM 3 / MOTION 3`
  - **ENERGY 3:** Monumental role-reel hero with architectural light columns, oversized section display headings, and giant footer watermark.
  - **RHYTHM 3:** Varied compositions across every section (role-reel hero stage + snapshot split, sticky editorial manifesto with spotlight thesis cards, 2x2 interactive capability deck with custom geometric SVGs, 4-step interactive process stepper, numbered feed index, monumental closing prompt).
  - **MOTION 3:** Finite movie-credits vertical role reel stopping on the final line (with Replay and interactive role jumps), scroll-driven top progress hairline, progressive scroll-driven section reveals, cursor-tracking spotlight cards, morphing floating pill header, cross-document view transitions, vertical CTA label rolls, and native dialog slide transitions. All non-essential motion stops or lands immediately on its final state under `prefers-reduced-motion: reduce`.

---

## 2. Color System & Dual Theme

Themes use native CSS `color-scheme: light dark` and `light-dark()` custom properties mapped via `@theme inline`. Default follows the visitor's OS preference, and the header toggle updates `<meta name="color-scheme">` and `localStorage`.

| Semantic token | Light | Dark | Role |
|---|---|---|---|
| `surface` | `#fafafa` | `#0f0f13` | Full-bleed primary page canvas |
| `surface-elevated` | `#ffffff` | `#17171c` | Interactive panels, inputs, secondary buttons |
| `surface-subtle` | `#f0f0ec` | `#1f1f26` | Subtle hover washes and chip rests |
| `line` | `#e0e0da` | `#282832` | Structural 1px hairlines and dividers |
| `line-strong` | `#858580` | `#646470` | Component boundaries (3:1+ non-text contrast) |
| `ink` | `#0d0d10` | `#f3f2ee` | Headings and primary labels |
| `ink-body` | `#323238` | `#c7c6c0` | Body copy |
| `ink-muted` | `#595960` | `#94938e` | Metadata, dates, subtle labels (AA verified) |
| `accent` | `#006ec7` | `#339eff` | Text links, active tabs, focus rings, hero climax role |
| `accent-solid` | `#006ec7` | `#0077cc` | Primary button fill with `#ffffff` ink |

### Brand Scale (deeper `#0099ff`)

`brand-50: #eef7ff` through `brand-950: #062c50`, anchored on `brand-600: #0077cc` and `brand-700: #006ec7`.

---

## 3. Typography

- **Sans (`font-sans`):** `Plus Jakarta Sans` for headings, UI, metadata, labels (with `tabular-nums` on counts, indices, and dates), and body copy.
- **Editorial Serif (`font-serif` / `.rz-serif-accent`):** `Instrument Serif` italic used on display accents and the final climax line of the hero role reel.
- **Code (`font-mono`):** System `ui-monospace` reserved strictly for inline `<code>` and `<pre>` blocks.

---

## 4. Visual Craft & Dose Caps

- **Viewport framing:** Full-bleed edge-to-edge canvas with no outer boxed container. On the home page, the hero light beams bleed seamlessly up behind the transparent sticky header, which morphs into a floating frosted pill on scroll using `transform`.
- **Glass cap:** `backdrop-filter: blur(12px)` is used solely on the scrolled floating pill header.
- **Light beam cap:** Architectural vertical blue beams appear solely behind the hero stage (`rz-hero-beams`).
- **Custom SVGs:** Minimal geometric inline SVGs represent each capability and thesis card without importing generic icon sets.
- **Obfuscator rule:** Never select Tailwind utility classes in CSS or JS. Use `id`, `data-*` attributes, or `rz-*` semantic classes.
- **No pixel gimmick:** Crisp hairlines and smooth motion without pixel-glitch hovers, halftone noise, or pixelated icons.

---

## 5. Architecture & Accessibility

- Components follow `atoms/` -> `molecules/` -> `organisms/` -> `views/` -> `pages/`.
- One `<h1>` per page (hero uses semantic `<h1>` around the movie-credits lead and role statement), no skipped heading levels, chrome titles stay `<p>`.
- Enabled controls set `cursor: pointer`, disabled controls set `cursor: not-allowed`, and `:focus-visible` renders a 2px high-contrast ring in `accent`.
- Mobile navigation uses a native `<dialog>` with `showModal()`, Escape closing, backdrop dismiss, and a labeled `Menu` trigger.
- Process Stepper uses ARIA `tablist`/`tab`/`tabpanel` with `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard navigation.
- Minimum tap target height is `44px` on mobile controls; form inputs use `16px` (`text-base`) on mobile.

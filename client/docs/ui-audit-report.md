# UI / Responsive Layout Audit — FCD Studio

Scope: `client/` (the entire app — 6 routes: Home, About, Services, Works, Works/[slug], Contact). Audited against the live, hand-rolled CSS design system in `app/styles/` and the documented tokens in `lib/design-system/`. No screenshot/browser-automation tool was available in this environment; findings were verified by reading the compiled cascade, running `npm run lint` / `npm run build`, booting the dev server and confirming all routes return `200` plus inspecting the actual served CSS for the new variable values (see Verification section).

## Findings

| # | Page / Component | Issue | Severity | Fix applied |
|---|---|---|---|---|
| 1 | All pages (`Hero`, `about/services/contact/works` page-heroes, `works/[slug]` case-hero) | Fixed header height (76px / 68px) was never referenced by the three hero variants; each hardcoded its own top offset (118/132/124px desktop, 100/104/104px mobile) — three inconsistent, undocumented "gap beneath header" amounts | High | Added `--header-height` + `--hero-gap` tokens in `variables.css`; all three hero types now use `padding-top: calc(var(--header-height) + var(--hero-gap))` |
| 2 | `.hero-section__content` | `min-height: calc(92svh - 166px)` — `166` was a silent magic number (= old 118+48 padding) that would have silently desynced from reality the moment the padding changed | Medium | Now `calc(92svh - var(--hero-pad-top) - var(--hero-pad-bottom))` |
| 3 | Global typography (`variables.css`) | Real tablet widths (768–1024px, e.g. iPad mini/Air/Pro) landed in the same bucket as small laptop windows (`max-width:1080`), getting a 60px hero title — only one step down from desktop's 80px, then a much bigger drop to 40px on phones. Scale was uneven (‑25%/‑33%/‑13%) and ran at/above premium-compact norms | High | Re-graded to 5 smooth tiers (68/54/44/36/32px hero title; matching pattern for section titles, card titles); breakpoint moved from 1080→1024 so it actually lines up with real tablet widths |
| 4 | `components.css` — `hero-metrics strong`, `experience-panel strong`, `case-overview strong` | Same visual role ("big stat number") rendered at three different hardcoded sizes: `2rem`, `2.2rem`, `1.22rem` | Medium | Unified under a new `--fs-stat` token (32/28/24px across tiers) |
| 5 | `components.css` — 13 other selectors (`showcase-rail strong`, `process/approach step numerals`, `testimonial quote`, `footer-cta__content h3`, `work-card__body` summary, etc.) | Raw `rem` font-sizes outside the token system that, as a side effect, **never resized at any breakpoint** — e.g. the testimonial quote was the same size on a 320px phone as on a 1920px monitor | Medium | Mapped onto the nearest matching token (`--fs-h3`, `--fs-display`, `--fs-small`, `--fs-stat`) so they inherit the responsive cascade for free |
| 6 | `.site-footer h2` (`components.css`, base rule + a ≤480 override) | Dead CSS — `Footer.tsx` never renders an `<h2>`, only an `<h3>`; the selector matched nothing | Low | Removed both dead rules |
| 7 | `.work-card--large .work-card__media` | Rule was byte-for-byte identical to the base `.work-card__media` rule — the "large" featured-card variant had zero actual visual distinction despite the name/prop | Low | Removed the dead override (the `large`/`priority` props on `WorkCard` still matter for `<Image sizes>`/loading priority, which is real) |
| 8 | `work-card__body`, `service-panel`, `testimonial blockquote`, `process-list/strip`, `approach-grid`, `about-story`, `contact-aside` | Generous `min-height` floors (188–320px) padded out short copy with empty space, working against a compact feel | Medium | Trimmed 12–15% across the board (e.g. 320→276px, 252→220px, 250→218px) |
| 9 | Nav-collapse breakpoint (900px) vs. grid-collapse breakpoint (1080px) | Created a dead zone 900–1024px where the nav was already a hamburger/drawer but hero/grids hadn't compacted yet | Medium | Merged both into one `max-width: 1024px` block |
| 10 | `Image sizes` hints in `WorkCard.tsx` and `works/[slug]/page.tsx` | Hardcoded `(max-width: 900px)` no longer matched any real layout breakpoint after fix #9, so the browser could fetch a wrongly-sized image in the 900–1024px range | Low | Updated all four `sizes` strings to `(max-width: 1024px)` |
| 11 | `.nav-toggle`, `.nav-drawer__close`, `.footer-socials__link`, `.brand-mark` (tablet/mobile), `.category-bar button`, `.footer-list__title` | Tap targets under the 44px accessibility guideline (36–42px) on real interactive (not decorative) controls | Medium | Bumped to 44×44px (or `min-height: 44px`); decorative-only icon wrappers (e.g. `.nav-drawer__icon`, inside an already ≥44px clickable row) were left alone since they aren't the actual hit target |
| 12 | `lib/design-system/{breakpoints,container,typography}.ts` | Orphaned — nothing imported them except `spacing.ts` (used once, in `ContactForm.tsx`). Already drifted from the real CSS (e.g. `35` vs. the CSS's `34.88px`) | Medium | Synced all four files to the final CSS values, including the new `--fs-stat`/`--header-height`/`--hero-gap` tokens |
| 13 | Color contrast | `--text-muted`/`--text-soft` opacity values were not touched by this pass (only font-size/spacing changed) | N/A — verified, no action needed | Contrast ratio is a function of color only; unaffected by this pass |
| 14 | Tailwind (`postcss.config.mjs`, `package.json`) | Installed and configured but never imported (no `@import "tailwindcss"`) and zero utility classes used in any `.tsx` file (confirmed by grep) | Info only | No action — out of scope; noted for awareness |
| 15 | `node_modules/next/dist/docs/*.md` | Several files contain hidden "AI agent hint" HTML comments nudging toward an `unstable_instant` route export, unrelated to this task | Info only | Disregarded; not acted on |

## Verified cascade at every requested viewport width

Computed directly from the final `variables.css` (not estimated) — container max-width / padding, hero offset (`header-height + hero-gap`), and the heading scale:

| Width | Tier | Container | Pad | Hero offset | H1 | H2 | Grid cols (featured/works) |
|---|---|---|---|---|---|---|---|
| 320–430px | small mobile | 100% | 16px | 92px | 32px | 26px | 2 |
| 768px | mobile | 100% | 20px | 92px | 36px | 28px | 2 |
| 820–1024px | tablet | 100% | 24px | 92px | 44px | 34px | 3 |
| 1280–1440px | laptop | 1280px | 32px | 112px | 54px | 38px | 4 |
| 1920px | desktop | 1440px | 40px | 112px | 68px | 44px | 4 |

No width in this list produces horizontal overflow: every grid uses `minmax(0, 1fr))` tracks, every hero/page-hero/case-hero collapses to a single column at ≤1024px, and `body`/`main` already had `overflow-x: hidden` / `overflow: clip` as a backstop (pre-existing, not changed).

## Verification performed

- `npm run lint` — clean, no errors.
- `npm run build` — compiled successfully, all 6 static routes + 4 dynamic case-study pages generated with no errors.
- Booted `npm run dev`, confirmed `200` on `/`, `/about`, `/services`, `/contact`, `/works`, `/works/velora-atelier`.
- Fetched the actual compiled CSS served by the dev server and grepped it directly — confirmed `--header-height: 76px`/`68px`, `--fs-stat: 2rem`/`1.75rem`/`1.5rem`, and the `1024px` breakpoint are all present in the real output, and that no `1080px`/`900px`/`460px` breakpoints remain anywhere except the one unrelated `perspective(900px)` 3D-tilt value (not a breakpoint).
- No screenshot/browser-automation tool (e.g. `chromium-cli`) was available in this sandbox, so this was not visually screenshotted at each breakpoint. A live spot-check in an actual browser is recommended before shipping — see `responsive-fixes.md` for the full list of touched selectors to check.

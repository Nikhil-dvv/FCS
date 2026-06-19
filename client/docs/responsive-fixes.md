# Responsive Fixes Applied

Companion to `ui-audit-report.md` — the concrete diff, file by file.

## `app/styles/variables.css`

- Added `--header-height` (76px → 68px at ≤1024px) and `--hero-gap` (36px → 24px at ≤1024px) as the single source of truth for "space below the fixed header."
- Renumbered breakpoint thresholds: `1080px → 1024px`, `760px → 768px`, `460px → 480px` (`1440px` unchanged). These now line up with real device widths (iPad/Surface land cleanly in the tablet tier instead of bleeding into the laptop tier).
- Re-graded the entire type scale across 5 tiers (desktop / laptop / tablet / mobile / small-mobile) instead of 4, so there's a genuine tablet step between laptop and mobile:
  - Hero `h1`: 80 → 68/54/44/36/32px
  - Section `h2`: 48 → 44/38/34/28/26px
  - `h3`: → 20.8/19.5/19/18px
  - Card title (`--fs-display`): 24 → 22/20/19/18px
  - Body/lead: light trim only (already close to spec)
- Added `--fs-stat` (32/28/24px) — new shared token for "big numeral" callouts.

## `app/styles/components.css`

- `.site-header` min-height → `var(--header-height)`.
- `.hero-section`, `.page-hero`, `.case-hero` top padding → `calc(var(--header-height) + var(--hero-gap))`, replacing 3 different hardcoded values (118/132/124px) with one formula. Removed the now-redundant mobile-only overrides (104px / the old 100px hero override) since the formula already produces the right number at every tier.
- Fixed `.hero-section__content`'s `min-height` calc to reference the padding variables instead of a hardcoded `166px`.
- Merged the `900px` nav-collapse media query into the `1024px` grid-collapse query — one block instead of two, no more 900–1024px dead zone.
- Mapped 10 raw `font-size: N rem` declarations onto tokens (`--fs-stat`, `--fs-h3`, `--fs-display`, `--fs-small`) so they scale responsively (several previously never changed size at any breakpoint at all).
- Removed two dead rules: `.work-card--large .work-card__media` (duplicate of the base rule) and `.site-footer h2` ×2 (selector matches no rendered element).
- Trimmed `min-height` floors on 7 card types by ~12–15% (e.g. `about-story`/`contact-aside` 320→276px, `service-panel` 252→220px, `testimonial blockquote` 250→218px).
- Accessibility: bumped 6 real (non-decorative) tap targets to 44px — `.nav-toggle`, `.nav-drawer__close`, `.footer-socials__link`, tablet/mobile `.brand-mark`, `.category-bar button`, `.footer-list__title`.
- Fixed a pre-existing duplicate `.case-overview` selector (CSS lint warning) by merging the two rule blocks.

## `app/styles/base.css`

- Renumbered the two leftover media queries (`760→768`, `460→480`) to stay consistent with the rest of the system.

## `lib/design-system/*.ts`

- `breakpoints.ts` — `mobile: 480, tablet: 768, navigation: 1024, laptop: 1024, desktop: 1440` (was `460/760/900/1080/1440`).
- `spacing.ts` — added `headerHeight` and `heroGap` entries matching the new CSS tokens.
- `typography.ts` — rewritten to mirror the new 5-tier scale exactly, plus a new `stat` entry.
- `container.ts` — no value changes needed (already matched the spec; only the breakpoints it imports changed).

## `components/works/WorkCard.tsx`, `app/works/[slug]/page.tsx`

- Updated all four `<Image sizes="(max-width: 900px) ...">` hints to `1024px` to match the corrected grid-collapse breakpoint.

## Net effect

- Every hero variant now clears the header by a single, provable formula instead of 3 ad hoc numbers.
- Real tablet viewports (768–1024px) get their own typography step instead of inheriting laptop-sized text.
- The heading scale is smaller and more even end-to-end (compact, premium feel) — top anchor dropped from 80px → 68px on the hero title, 48px → 44px on section titles.
- 10 fewer unresponsive hardcoded font-sizes; 2 dead CSS rules removed; one duplicate-selector lint warning fixed.
- `lib/design-system/*.ts` now matches the live CSS instead of silently drifting from it.
- 6 touch targets brought up to the 44px guideline.

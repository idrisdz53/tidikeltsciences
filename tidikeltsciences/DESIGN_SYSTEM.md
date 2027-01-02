# Design System — tidikeltsciences

## Aesthetic Direction
**Scientific Observatory Editorial** — Deep navy & luminous DNA blue palette matched to the ambient DNA background video, keeping crisp `1px` borders, generous whitespace, and WCAG AA+ readability.

### Strict Rules (Do NOT Violate)
- NO generic SaaS landing pages, fake testimonials, or marketing fluff.
- NO gradients, glassmorphism (`backdrop-blur`), or heavy drop shadows.
- NO decorative floating shapes or unnecessary animations (ambient DNA video respects `prefers-reduced-motion`).
- ALWAYS use crisp `1px` borders (`border-hairline`), generous whitespace, and logical spacing (`ps-*`, `pe-*`, `ms-*`, `me-*`) for future Arabic RTL support.

## Color Palette (Semantic Tokens)
- Canvas (Deep Navy): `#040D21` (`bg-canvas`)
- Surface (Elevated Navy): `#0B1B38` (`bg-surface`)
- Subtle (Ocean Slate): `#10264A` (`bg-subtle`)
- Primary (Luminous DNA Blue): `#5CA8FF` (`bg-forest`, `text-forest`) / Hover `#7DBBFF`
- Secondary (Ice Cyan): `#78C7E8` (`text-sage`) / Tint `#112A4C` (`bg-sage-tint`)
- Accent (Champagne Gold): `#DFC072` (`text-gold`) / Tint `#25211A` (`bg-gold-tint`)
- Typography (Crisp Ice White): `#EEF4FF` (`text-ink`) / Muted `#A3B8D6` (`text-ink-muted`)
- Hairline Border: `#1E3A66` (`border-hairline`)
- Error: `#F87171` (`text-error`) / Tint `#2B141A` (`bg-error-tint`)

> Note: Token names (`forest`, `sage`, `gold`) are kept semantically stable in `src/styles/index.css` so theme swaps only require editing one file.

## Typography
- **Headings (H1, H2):** `Playfair Display` (`font-serif`)
- **UI & Study Body:** `Inter` (`font-sans`, `17px` desktop, `leading-relaxed`)
- **Genotypes, Ratios & Tags:** `JetBrains Mono` (`font-mono`)

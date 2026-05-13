# DESIGN.md — Hoobank starter tokens

Purpose:
Starter design tokens and high-level guidelines for the Hoobank landing site. Keep tokens minimal and practical for rapid iteration.

Color tokens (seed):

- brand-primary: #06B6D4 # (teal-cyan)
- brand-accent: #0EA5A4
- neutral-900: #0F172A (tinted off-black)
- neutral-100: #F8FAFC (off-white)
- surface-muted: #F1F5F9

Typography:

- Headline: 'Plus Jakarta Sans', system fallback UI fonts. Weight steps: 700 / 600 / 500
- Body: 'Inter', fallback system fonts. Sizes: 16px base, scale 20 / 24 / 32 / 48
- Line length: cap body at 65–75ch for readable paragraphs.

Spacing & layout:

- Baseline spacing unit: 8px. Tokens: spacing-xs (4), sm (8), md (16), lg (24), xl (40)
- Container max-widths: 1120px desktop, 720px tablet, full width mobile.
- Border radius: 10px for cards, 9999px for pill buttons.

Elevation & surfaces:

- Use subtle surface tints for cards (surface-muted) instead of heavy shadows.
- No frosted glass effects as default.

Buttons & CTAs:

- Primary CTA: filled brand-primary, white text, medium shadow, 12px vertical padding, pill radius.
- Secondary CTA: outline with brand-primary border and transparent background.

Accessibility notes:

- Ensure 4.5:1 contrast for body text against backgrounds; 3:1 for large text.
- Tap targets >= 44px.

Responsive principles:

- Mobile-first layout; prioritize hero clarity and single-column stacking for critical flows.

Motion:

- Micro-interactions: fast (150–220ms) ease-out-quart. Avoid animating layout properties; prefer transform + opacity.

Component inventory (starter):

- Hero (headline, subhead, primary CTA, hero visual)
- Feature list (3–5 items, expressive icons)
- Social proof / logos / testimonials
- Pricing / how-it-works section
- Footer with legal & links

Usage:
Keep DESIGN.md synchronized with code tokens (CSS variables or Tailwind config). This file is a starting brief; extend with color ramps or token JSON as the project matures.

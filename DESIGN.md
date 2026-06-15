# Design

## Color Strategy

Committed. The mint/teal surface IS the brand — it carries warmth without coldness, feels local and approachable. White cards float on top. One periwinkle accent for CTAs. Warm peach as a secondary highlight. Dark navy for all text.

## Colors

```
--color-bg:          oklch(87% 0.04 185)   /* mint/teal page background ~#C8DFE0 */
--color-surface:     oklch(99% 0.005 185)  /* white cards with teal tint */
--color-text:        oklch(20% 0.02 240)   /* dark navy text */
--color-text-muted:  oklch(45% 0.02 240)   /* secondary text */
--color-accent:      oklch(62% 0.14 265)   /* periwinkle/soft blue CTA */
--color-accent-hover oklch(55% 0.16 265)   /* darker on hover */
--color-peach:       oklch(80% 0.09 35)    /* warm peach secondary */
--color-border:      oklch(82% 0.03 185)   /* subtle teal border */
```

Tailwind custom tokens (tailwind.config.js):
```js
colors: {
  brand: {
    bg:      '#C8DFE0',
    surface: '#F8FDFD',
    text:    '#1A2535',
    muted:   '#5B6E7F',
    accent:  '#6B8FD4',
    'accent-dark': '#4F72BC',
    peach:   '#F5B8A0',
    border:  '#B0CDD0',
  }
}
```

## Typography

- **Heading:** Archivo — weight 700/600. Clean geometric authority without coldness.
- **Body:** Space Grotesk — weight 400/500. Slightly geometric, friendly, readable.
- **Scale:** 12 / 14 / 16 / 18 / 24 / 32 / 48 / 64px
- **Line height:** 1.6 body, 1.2 headings
- **Max line length:** 65ch body paragraphs

Google Fonts import:
```css
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&family=Space+Grotesk:wght@400;500&display=swap');
```

## Spacing

4pt base grid. Section padding: 96px vertical desktop, 64px mobile. Card padding: 32px. Gap between cards: 20px.

## Elevation / Shadows

Cards use a soft, warm-tinted shadow — not neutral gray:
```css
--shadow-card: 0 4px 24px oklch(50% 0.05 185 / 0.12);
--shadow-card-hover: 0 8px 40px oklch(50% 0.05 185 / 0.20);
```

## Border Radius

- Cards: 24px (rounded-3xl)
- Buttons: 12px (rounded-xl)
- Pill tags: 999px (rounded-full)
- Inputs: 12px

## Style Notes

Soft claymorphism influence: cards feel slightly lifted with dual-toned shadows, not flat. No glass blur — save that for the hero illustration overlay only. Illustrations (isometric style like the reference) sit on the right in the hero, float slightly with a subtle y-translate animation on load.

## Motion

- Card hover: `transform: translateY(-4px)` + shadow deepen. Duration: 200ms ease-out.
- CTA button: scale(1.03) on hover, 150ms ease-out. No bounce.
- Scroll reveals: fade + translateY(20px) → 0. 400ms ease-out, staggered 80ms between elements.
- Respect `prefers-reduced-motion`: disable all transforms, keep opacity fades only.

## Layout Breakpoints

375 / 768 / 1024 / 1440px. Max content width: 1200px centered.

## Components

### Hero
- Left: headline (h1, 56px desktop / 36px mobile), tagline (18px muted), CTA button + secondary link.
- Right: isometric illustration (the ss1.png style). Floats 6px on load.
- Background: brand-bg teal. No image background — color IS the background.

### Services (Bento Grid)
- 3 service cards in asymmetric grid: one 2-col wide + two 1-col. Swap to single column on mobile.
- Each card: icon (Lucide SVG), service name (h3), one-line description. White surface, 24px radius.
- No identical card sizes — vary intentionally.

### About
- Two-column split: left = text (story, 3 short paragraphs), right = a warm visual or stats block.
- Background: white surface for contrast against the teal hero.

### Contact
- Clean form: Name, Business type, Message. One CTA submit button (accent periwinkle).
- Below form: direct email link as fallback. No phone number required.
- Background: teal brand-bg again to bookend the page.

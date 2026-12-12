# Color-Blocking Design System

High-contrast, playful, maximalist color-blocking on clean geometric surfaces with bold type. Product-agnostic.

- **Contrast over decoration:** separate surfaces with bold color, not subtle shadows or hairline borders.
- **Tactile geometry:** pill-shaped actions, large soft corners on containers.
- **Zero clutter:** build hierarchy from scale, weight and foreground/background contrast.

Each value is defined once below. In code, reference tokens, never raw values.

## Color

```css
:root {
  /* Palette */
  --color-forest: #254F1A;    /* deep green, signature dark canvas */
  --color-lime: #D2E823;      /* electric chartreuse */
  --color-lilac: #E9C0E9;     /* pastel pink-lavender */
  --color-plum: #502274;      /* royal purple, rich dark surface */
  --color-burgundy: #780016;  /* crimson-maroon, warm dark surface */
  --color-stone: #F3F3F1;     /* warm off-white */
  --color-white: #FFFFFF;
  --color-ink: #1E2330;       /* charcoal-navy */
  --color-slate: #535862;     /* muted neutral */

  /* Surfaces */
  --bg-primary: var(--color-forest);   /* page or section backdrop */
  --bg-secondary: var(--color-stone);  /* alternate sections */
  --bg-elevated: var(--color-white);   /* containers */
  --bg-subtle: rgba(255, 255, 255, 0.14); /* overlay on dark surfaces */

  /* Accents */
  --accent-primary: var(--color-lime);    /* highlights, active states */
  --accent-secondary: var(--color-lilac); /* tags, callouts */
  --accent-deep: var(--color-plum);       /* partner for lilac */

  /* Text */
  --text-on-dark: var(--color-white);
  --text-accent-dark: var(--color-lime);  /* display headings on dark */
  --text-on-light: var(--color-ink);
  --text-muted: var(--color-slate);       /* captions, timestamps */

  /* Borders and focus */
  --border-subtle: rgba(30, 35, 48, 0.08);
  --border-strong: var(--color-ink);
  --focus-ring: var(--color-lime);        /* dark canvases; use ink on light */
}
```

Approved text and icon pairings (all meet WCAG AA):

| Surface | Foreground |
| --- | --- |
| forest | lime (display, accents), white (body) |
| lilac | ink, plum |
| burgundy | lilac, white |
| white, stone | ink (primary), slate (secondary) |

## Typography

- `--font-display`: `'Plus Jakarta Sans', system-ui, sans-serif`
- `--font-sans` (body and UI): `'Inter', system-ui, sans-serif`

Sizes are in px; set them in rem (16px = 1rem).

| Token | Desktop | Mobile | Weight | Line height | Letter spacing |
| --- | --- | --- | --- | --- | --- |
| `--text-display-xl` | 56 | 36 | 800 | 1.05 | -0.03em |
| `--text-display-lg` | 32 | 26 | 800 | 1.12 | -0.02em |
| `--text-heading-md` | 20 | 18 | 700 | 1.25 | -0.015em |
| `--text-heading-sm` | 17 | 16 | 700 | 1.3 | -0.01em |
| `--text-body-lg` | 16 | 15 | 500 | 1.5 | 0 |
| `--text-body-sm` | 14 | 14 | 400 | 1.45 | 0 |
| `--text-label` | 12 | 12 | 700 | 1.2 | 0.06em |

## Spacing, shape, depth and motion

Spacing: `--space-N` is N × 4px, for N = 1, 2, 3, 4, 5, 6, 8, 10, 12, 16.

```css
:root {
  --radius-sm: 8px;        /* compact inputs, inner thumbnails */
  --radius-md: 12px;       /* media previews, nested badges */
  --radius-lg: 20px;       /* content containers, grouped blocks */
  --radius-xl: 28px;       /* hero modules, feature panels */
  --radius-pill: 9999px;   /* actions, status tags, floating bars */

  --shadow-flat: none;                             /* default */
  --shadow-crisp: 0 4px 0 var(--color-ink);        /* lift on interactive elements */
  --shadow-soft: 0 10px 25px -5px rgba(0, 0, 0, 0.18); /* floating overlays, elevated surfaces on dark */

  --ease-out-smooth: cubic-bezier(0.25, 1, 0.5, 1);   /* hover, color, expansion */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);   /* micro-bounces, scale */

  --duration-fast: 150ms;  /* color, opacity, press */
  --duration-base: 220ms;  /* hover lift, transforms */
  --duration-slow: 320ms;  /* accordions, disclosures */
}
```

## Interaction states

- **Hover:** `translateY(-2px)` or `scale(1.02)`, with an accent color shift.
- **Press:** `scale(0.985)`.
- **Focus visible:** 2px solid outline, 3px offset on dark canvases, in the focus color for that canvas.

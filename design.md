# Ocean and Coral Design System

Deep-sea canvas, warm coral highlights and sun-bleached light surfaces, with bold grotesque type. Product-agnostic.

- **Depth over decoration:** separate surfaces with a dark ocean canvas and warm light cards, not shadows or hairline borders.
- **Tactile geometry:** pill-shaped actions, large soft corners on containers.
- **Zero clutter:** build hierarchy from scale, weight and foreground/background contrast.

Each value is defined once below. In code, reference tokens, never raw values.

## Color

```css
:root {
  /* Palette */
  --color-abyss: #0B3C49;     /* deep teal, signature dark canvas */
  --color-lagoon: #0E5560;    /* lighter teal, alternate dark surface */
  --color-coral: #FF7F66;     /* living coral, headings and hover */
  --color-sand: #F6E7CF;      /* warm sand, featured surfaces */
  --color-ember: #8A2A17;     /* deep coral, partner for sand */
  --color-shell: #FFFBF5;     /* off-white, containers */
  --color-foam: #EEF5F4;      /* cool off-white, alternate sections */
  --color-ink: #10272E;       /* near-black teal */
  --color-driftwood: #4A5A5E; /* muted neutral */

  /* Surfaces */
  --bg-primary: var(--color-abyss);    /* page or section backdrop */
  --bg-secondary: var(--color-foam);   /* alternate sections */
  --bg-elevated: var(--color-shell);   /* containers */
  --bg-subtle: rgba(255, 251, 245, 0.12); /* overlay on dark surfaces */

  /* Accents */
  --accent-primary: var(--color-coral);  /* highlights, active states, hover surface */
  --accent-secondary: var(--color-sand); /* featured cards, callouts */
  --accent-deep: var(--color-ember);     /* partner for sand */

  /* Text */
  --text-on-dark: var(--color-shell);
  --text-accent-dark: var(--color-coral); /* display headings on dark */
  --text-on-light: var(--color-ink);
  --text-muted: var(--color-driftwood);   /* captions, descriptions */

  /* Borders and focus */
  --border-subtle: rgba(16, 39, 46, 0.08);
  --border-strong: var(--color-ink);
  --focus-ring: var(--color-coral);       /* dark canvases; use ink on light */
}
```

Approved text and icon pairings (all meet WCAG AA, ratio in brackets):

| Surface | Foreground |
| --- | --- |
| abyss | coral (display, accents, 4.8), shell (body, 11.6), sand (9.8) |
| lagoon | shell (8.2), sand (6.9) |
| coral | ink (6.3) |
| sand | ink (12.8), ember (7.1) |
| shell, foam | ink (primary, 15.1), driftwood (secondary, 7.0) |

Never: ember on coral, coral on lagoon, driftwood on coral.

## Typography

- `--font-display`: `'Bricolage Grotesque', system-ui, sans-serif`
- `--font-sans` (body and UI): `'DM Sans', system-ui, sans-serif`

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
  --shadow-soft: 0 10px 25px -5px rgba(0, 0, 0, 0.25); /* floating overlays, elevated surfaces on dark */

  --ease-out-smooth: cubic-bezier(0.25, 1, 0.5, 1);   /* hover, color, expansion */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);   /* micro-bounces, scale */

  --duration-fast: 150ms;  /* color, opacity, press */
  --duration-base: 220ms;  /* hover lift, transforms */
  --duration-slow: 320ms;  /* accordions, disclosures */
}
```

## Interaction states

- **Hover:** `translateY(-2px)` with `--shadow-crisp`. Shell surfaces turn coral; sand surfaces turn shell.
- **Press:** `scale(0.985)`.
- **Focus visible:** 2px solid outline, 3px offset on dark canvases, in the focus color for that canvas.

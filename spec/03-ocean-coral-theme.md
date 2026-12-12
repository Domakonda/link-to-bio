# Spec 03: Ocean and coral theme

Replace the forest, lime and lilac color-blocking system in `design.md` with an ocean and coral theme, and carry it into `web/src/styles/tokens.css` and the fonts.

Status: draft on 2026-12-12.

## Scope

In: `design.md`, `tokens.css`, the font families in `astro.config.mjs`, and comments in components that name old colors.

Out: layout, spacing scale, radii, motion, markup and copy. Components keep the same semantic tokens (`--bg-primary`, `--accent-secondary` and so on), so only their values change.

## Theme

Deep-sea canvas, coral headings and hover, warm sand for the featured card, off-white shell for cards.

| Token | Value | Role |
| --- | --- | --- |
| `--color-abyss` | `#0B3C49` | page canvas |
| `--color-lagoon` | `#0E5560` | alternate dark surface |
| `--color-coral` | `#FF7F66` | display headings on abyss, hover surface |
| `--color-sand` | `#F6E7CF` | featured card |
| `--color-ember` | `#8A2A17` | price and callouts on sand |
| `--color-shell` | `#FFFBF5` | cards and pills |
| `--color-foam` | `#EEF5F4` | alternate light sections |
| `--color-ink` | `#10272E` | text on light surfaces |
| `--color-driftwood` | `#4A5A5E` | muted text on light surfaces |

Fonts: `Bricolage Grotesque` for display (700, 800) and `DM Sans` for body (500), self-hosted through Fontsource as before.

## Element mapping

| Element | Surface | Text | Hover |
| --- | --- | --- | --- |
| Page, bio | abyss | shell | |
| Name, group titles | abyss | coral | |
| Featured card | sand | ink, ember price | shell |
| Project card | shell | ink, driftwood description | coral, all text ink |
| Social pill | shell | ink | coral |
| Focus ring | abyss (via offset) | coral, 2px, 3px offset | |

## Contrast (WCAG 2.x, AA needs 4.5)

| Pair | Ratio |
| --- | --- |
| coral on abyss | 4.83 |
| shell on abyss | 11.59 |
| sand on abyss | 9.82 |
| ink on coral | 6.27 |
| ink on sand | 12.76 |
| ember on sand | 7.12 |
| ink on shell | 15.07 |
| driftwood on shell | 6.99 |
| shell on lagoon | 8.19 |

Not approved: ember on coral (3.50), coral on lagoon (3.41). Hover rules set description and price to `inherit` so they stay ink on coral.

## Testing criteria

- [ ] T1. `bun test` `tokens.test.ts` passes: every token in `design.md` is in `tokens.css`, and components use no raw values.
- [ ] T2. No old palette name (`forest`, `lime`, `lilac`, `plum`, `burgundy`) remains in `design.md`, `tokens.css` or components.
- [ ] T3. Every text pairing on the page is in the approved table above.
- [ ] B1. The running page shows the abyss canvas, coral name and headings, sand featured card and shell cards, with the new fonts loaded.
- [ ] B2. Tab shows a visible coral focus ring on every link.

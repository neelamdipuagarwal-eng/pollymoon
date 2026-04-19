# Design Brief: Pollymoon

**Purpose:** B2B industrial electrical tape supplier. Decision-makers are engineers and procurement managers evaluating specs and ordering quotes.

**Tone:** Industrial-refined. Professional authority without coldness. Precision, clarity, and trust through intentional design.

**Differentiation:** Product cards as detailed spec sheets (color swatches + voltage/temperature tables). Sticky navigation. Integrated quote workflow. Data-dense layout that respects industrial buyer workflows.

## Color Palette

| Token          | OKLCH Values      | Role                                      |
|:---------------|:------------------|:------------------------------------------|
| Primary        | 0.38 0.12 255     | Deep slate blue — trust, industrial, UI   |
| Secondary      | 0.65 0.02 70      | Warm grey — readability, neutral warmth   |
| Accent         | 0.62 0.15 50      | Orange-amber — CTAs, highlights           |
| Destructive    | 0.55 0.22 25      | Red — warnings, errors                    |
| Neutral (bg)   | 0.98 0.01 70      | Off-white — breathing room                |
| Neutral (fg)   | 0.28 0.08 255     | Dark slate — body text, high contrast     |

Dark mode: L values inverted, H/C adjusted for equal legibility and mood.

## Typography

| Layer   | Font         | Usage                              |
|:--------|:-------------|:-----------------------------------|
| Display | General Sans | Headings, logo, command-like tone  |
| Body    | DM Sans      | Copy, product specs, forms         |
| Mono    | Geist Mono   | Technical specs, code              |

Type scale: 12px (caption) → 14px (body) → 16px (lead) → 20px (h4) → 28px (h2) → 36px (h1).

## Elevation & Depth

| Surface      | Background                | Border                   | Shadow                |
|:-------------|:--------------------------|:------------------------|:----------------------|
| Header       | Primary (0.38 0.12 255)   | Primary-dark             | shadow-elevated       |
| Hero         | Muted (0.92 0.01 70)      | Border subtle            | None                  |
| Cards        | Card (0.99 0.005 0)       | Border (0.88 0.01 70)   | shadow-subtle         |
| Form inputs  | Input (0.88 0.01 70)      | Input border on focus   | None                  |
| Footer       | Primary (0.38 0.12 255)   | Primary-dark             | None                  |

## Structural Zones

| Zone        | Treatment                                              | Intent                           |
|:------------|:-------------------------------------------------------|:---------------------------------|
| Header      | Dark primary bg, white text, sticky, border-b          | Command-center feel, always accessible |
| Hero        | Muted secondary bg, large heading, orange CTA button   | Trust message, clear entry point |
| Product Grid | Alternating card + muted backgrounds                   | Data density, scannable specs    |
| Contact     | Form on card bg, inline labels                         | Quote workflow integration       |
| Footer      | Dark primary, secondary text, legal links              | Closure, compliance              |

## Spacing & Rhythm

Base unit: 4px. Dense vertical rhythm (8px gutters between cards, 16px section padding, 24px section gaps). Generous horizontal margins on mobile, tighten on desktop. Product cards: 16px internal padding, spec tables with 8px cell spacing.

## Component Patterns

- **Product Card**: Color swatch (32px square) + product name + specs table (voltage / temp / cert) + "Request Quote" button (accent).
- **Button Hierarchy**: Primary (accent bg, primary-fg) → Secondary (outline, primary border) → Tertiary (text only).
- **Form Input**: Light grey border, focus ring accent, placeholder text in muted-foreground.
- **Spec Table**: Tight rows (border-collapse), mono font for values, semantic row headers.

## Motion

Subtle entrance animations (fade-in 300ms, ease-out). Smooth state transitions (transition-smooth class). No bouncing or playful motion — maintain professional tone.

## Constraints

- No gradients beyond primary-to-accent CTA button gradient.
- Max 3–4 colors per section (avoid rainbow effects).
- Strict contrast: text on primary must hit WCAG AAA.
- Radius: 0, 4px (sm), 6px (md) only. No 12px+ radii.

## Signature Detail

**Spec tables on product cards**: Instead of generic "learn more" links, cards embed voltage rating / temperature range / certification directly, respecting how industrial buyers scan. This detail distinguishes Pollymoon from generic e-commerce tape shops.

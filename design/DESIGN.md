---
name: Zenith Note System (Dark)
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2c'
  surface-container-highest: '#323537'
  on-surface: '#e0e3e5'
  on-surface-variant: '#bacac5'
  inverse-surface: '#e0e3e5'
  inverse-on-surface: '#2d3133'
  outline: '#859490'
  outline-variant: '#3c4a46'
  surface-tint: '#3cddc7'
  primary: '#57f1db'
  on-primary: '#003731'
  primary-container: '#2dd4bf'
  on-primary-container: '#00574d'
  inverse-primary: '#006b5f'
  secondary: '#b9c8de'
  on-secondary: '#233143'
  secondary-container: '#39485a'
  on-secondary-container: '#a7b6cc'
  tertiary: '#ffd1aa'
  on-tertiary: '#4b2800'
  tertiary-container: '#ffac5a'
  on-tertiary-container: '#744000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#62fae3'
  primary-fixed-dim: '#3cddc7'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005047'
  secondary-fixed: '#d4e4fa'
  secondary-fixed-dim: '#b9c8de'
  on-secondary-fixed: '#0d1c2d'
  on-secondary-fixed-variant: '#39485a'
  tertiary-fixed: '#ffdcc0'
  tertiary-fixed-dim: '#ffb875'
  on-tertiary-fixed: '#2d1600'
  on-tertiary-fixed-variant: '#6b3b00'
  background: '#101415'
  on-background: '#e0e3e5'
  surface-variant: '#323537'
typography:
  display:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
This design system embodies a focused, high-performance environment for knowledge workers and researchers. The personality is intellectual, calm, and technically precise. 

The style is a synthesis of **Minimalism** and **Tonal Layering**. By utilizing a deep, nocturnal palette, the UI recedes to allow the user’s content—the notes—to become the primary focus. Surfaces are defined not by heavy shadows, but by subtle shifts in value and thin, high-precision strokes. The emotional response is one of "Deep Work": a quiet, distraction-free atmosphere that feels both premium and utilitarian.

## Colors
The palette is rooted in a deep navy-charcoal base to reduce eye strain during extended sessions. 

- **Primary (#2dd4bf):** A brightened teal compared to the light mode counterpart. This ensures AA/AAA accessibility against the dark backgrounds while maintaining the brand's signature "zenith" glow.
- **Secondary (#94a3b8):** A cool slate grey used for de-emphasized text and secondary icons.
- **Surface (#1e293b):** The "Elevated" color used for cards, sidebars, and modals to create visual separation from the deep background.
- **Background (#0f172a):** The "Base" color, providing a solid, dark foundation.
- **Neutral (#f8fafc):** Off-white used for primary text to ensure high contrast without the harshness of pure white.

## Typography
The typography system uses a tri-font approach to balance technical precision with readability.

1.  **Geist** is used for headlines to provide a sharp, modern, and developer-friendly aesthetic.
2.  **Inter** is the workhorse for body text, chosen for its exceptional legibility on digital screens.
3.  **JetBrains Mono** is utilized for labels, metadata, and code snippets, reinforcing the system's focus on structured data and organization.

Text colors should strictly follow the hierarchy: `Neutral` for primary content, `Secondary` for supporting information, and `Primary` for interactive triggers.

## Layout & Spacing
The design system employs a **Fluid Grid** based on an 8px rhythmic scale. 

- **Desktop:** 12-column grid with 20px gutters and 32px outer margins. Use `xl` spacing for section grouping and `md` for internal component spacing.
- **Tablet:** 8-column grid with 16px gutters and 24px margins.
- **Mobile:** 4-column grid with 12px gutters and 16px margins.

Spacing should be used to create clear logical groupings. Components like cards should use `lg` (24px) padding for content-heavy notes to ensure "breathability" within the dark interface.

## Elevation & Depth
In this dark mode implementation, depth is expressed through **Tonal Layering** rather than heavy drop shadows.

- **Level 0 (Background):** #0f172a. Used for the main canvas.
- **Level 1 (Surface):** #1e293b. Used for cards and secondary navigation. 
- **In-set Depth:** Fields and inputs use a slightly darker or "sunken" appearance relative to their parent surface to indicate interactivity.
- **Accents:** High-elevation elements (like floating action buttons) may use a subtle primary-tinted glow (e.g., `0px 4px 20px rgba(45, 212, 191, 0.15)`) to stand out against the dark canvas without breaking the minimalist aesthetic.
- **Borders:** Use 1px borders with #334155 (Slate 700) to define edges on Level 1 surfaces.

## Shapes
The shape language is **Soft**, leaning toward professional rigor.

- **Standard Elements:** 0.25rem (4px) radius. This applies to checkboxes, small buttons, and tags.
- **Containers:** 0.5rem (8px) radius for cards, modals, and dropdown menus.
- **Large Components:** 0.75rem (12px) for hero elements or major layout sections.

This slight rounding prevents the UI from feeling aggressive (as sharp corners would) while maintaining a more structured look than fully rounded or pill-shaped systems.

## Components
- **Buttons:** 
  - *Primary:* Filled with `#2dd4bf`, text in `#0f172a` (for maximum contrast).
  - *Secondary:* Ghost style with `#334155` border and `Neutral` text.
- **Input Fields:** Background should be a shade darker than the parent surface (e.g., `#0f172a` on a `#1e293b` card). Use a 1px border that glows `Primary` on focus.
- **Cards:** Use the `Surface` color (#1e293b). Content should be padded by `lg` (24px). Headers within cards should use `Geist` at `headline-md`.
- **Chips/Tags:** Use a subtle background (`rgba(45, 212, 191, 0.1)`) with `Primary` text and `label-sm` typography.
- **Lists:** Items should be separated by 1px dividers (`#334155`). Interactive list items should show a background change to `#334155` on hover.
- **Checkboxes:** Square with a 4px radius. When checked, fill with `Primary` and use a `Background` color checkmark.
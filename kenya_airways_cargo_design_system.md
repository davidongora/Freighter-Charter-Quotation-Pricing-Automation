---
name: 'Kenya Airways Cargo — SkyQuote'
description: 'Crisp white and Kenya Airways crimson-red design system for automated freighter charter quotation, route costing, and commercial margin intelligence.'
---

## Overview

Kenya Airways Cargo — SkyQuote is an aviation-grade commercial pricing and charter quotation platform built for rapid, data-driven air freighter decisions. The visual direction pairs expansive, crisp white surfaces with Kenya Airways Crimson Red (`#C8102E`) and precision dark charcoal ink (`#1F1213`) to evoke flagship airline authority, operational clarity, and high-stakes speed. The interface is clean, airy, and unmistakably white-and-red, using hairline borders, tabular telemetry figures, and subtle destination-beacon motion.

## Colors

The palette is anchored in pure white (`#FFFFFF`) and Kenya Airways Crimson (`#C8102E`), supported by deep espresso-charcoal ink (`#281717`) for high-contrast readability and a cool aviation-slate tertiary (`#005468`) for secondary route telemetry.

- **Primary:** Kenya Airways Crimson (`#C8102E` / `#9E001F`) drives primary actions, active flight paths, and destination landing beacons.
- **Surfaces:** Pure white (`#FFFFFF`) forms the primary canvas, stepping gently into warm blush-white (`#FFF5F5` and `#FFE9E8`) for elevated cards and interactive quote panels.
- **Status & Telemetry:** Semantic success (`#157F3C`) and amber beacon (`#D97706`) are reserved strictly for margin health, SLA readiness, and destination arrival states.

```yaml
colors:
  kq-crimson: '#C8102E'
  kq-beacon: '#FF4D4F'
  success: '#157F3C'
  on-success: '#FFFFFF'
  warning: '#B45309'
  on-warning: '#FFFFFF'
  light:
    primary: '#C8102E'
    on-primary: '#FFFFFF'
    primary-container: '#9E001F'
    on-primary-container: '#FFDAD8'
    secondary: '#A5393C'
    on-secondary: '#FFFFFF'
    secondary-container: '#FFE1E0'
    on-secondary-container: '#73121B'
    tertiary: '#005468'
    on-tertiary: '#FFFFFF'
    tertiary-container: '#DDF5FF'
    on-tertiary-container: '#003543'
    error: '#BA1A1A'
    on-error: '#FFFFFF'
    error-container: '#FFDAD6'
    on-error-container: '#93000A'
    background: '#FFFFFF'
    on-background: '#281717'
    surface: '#FFFFFF'
    surface-dim: '#F5E6E6'
    surface-bright: '#FFFFFF'
    surface-container-lowest: '#FFFFFF'
    surface-container-low: '#FFF6F6'
    surface-container: '#FFECEB'
    surface-container-high: '#FFE1E0'
    surface-container-highest: '#FBDBDA'
    on-surface: '#281717'
    surface-variant: '#FFF0EF'
    on-surface-variant: '#5C403F'
    outline: '#906F6E'
    outline-variant: '#E5BDBB'
    inverse-surface: '#281717'
    inverse-on-surface: '#FFFFFF'
    inverse-primary: '#FFB3B1'
  dark:
    primary: '#FFB3B1'
    on-primary: '#680011'
    primary-container: '#C8102E'
    on-primary-container: '#FFDAD8'
    secondary: '#FFB3B1'
    on-secondary: '#660613'
    secondary-container: '#882329'
    on-secondary-container: '#FF9E9C'
    tertiary: '#82D1ED'
    on-tertiary: '#003543'
    tertiary-container: '#006E87'
    on-tertiary-container: '#B6EBFF'
    error: '#FFB4AB'
    on-error: '#690005'
    error-container: '#93000A'
    on-error-container: '#FFDAD6'
    background: '#1F0F0F'
    on-background: '#FBDBDA'
    surface: '#1F0F0F'
    surface-dim: '#1F0F0F'
    surface-bright: '#483434'
    surface-container-lowest: '#190A0A'
    surface-container-low: '#281717'
    surface-container: '#2C1B1B'
    surface-container-high: '#382525'
    surface-container-highest: '#43302F'
    on-surface: '#FBDBDA'
    surface-variant: '#5C403F'
    on-surface-variant: '#E5BDBB'
    outline: '#AC8887'
    outline-variant: '#5C403F'
    inverse-surface: '#FBDBDA'
    inverse-on-surface: '#3F2C2B'
    inverse-primary: '#BF0229'
```

## Typography

**Instrument Sans** anchors all display and section headlines with crisp geometric authority. **Alata** provides clean, highly legible body copy across marketing narratives and capability cards. **Source Code Pro** is used for IATA route codes (`NBO → LHR`), payload tonnage, fuel burn, and margin percentages with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: 'Instrument Sans'
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: 'Instrument Sans'
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: 'Instrument Sans'
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: 'Instrument Sans'
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: 'Instrument Sans'
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: 'Instrument Sans'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: 'Instrument Sans'
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: 'Instrument Sans'
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: 'Alata'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: 'Alata'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: 'Alata'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: 'Instrument Sans'
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: 'Instrument Sans'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: 'Source Code Pro'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: 'Source Code Pro'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The landing page uses a **12-column Fluid-to-Max-Width Grid** (`max-w-12xl` / `1280px` centered) on desktop with `32px` gutters and `64px`–`96px` vertical section rhythm, collapsing to a single-column `16px`-padded layout on mobile. Generous white space surrounds the interactive flight-route hero and the live charter quotation preview.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`surface` `#FFFFFF` → `surface-container-low` `#FFF6F6` → `surface-container` `#FFECEB`) paired with crisp `1px` `outline-variant` (`#E5BDBB`) borders. Shadows are kept ultra-soft and ambient only on floating interactive panels (such as the live route-quote card over the flight canvas).

## Shapes

Precision aviation geometry: clean `8px` (`DEFAULT`) and `12px` (`md`) corners for cards, inputs, and quote panels, `9999px` (`full`) pills for route status badges and primary CTAs, and `4px` (`sm`) for tabular data tags.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion embodies air-cargo precision: flight paths glide along smooth great-circle Bezier arcs, and destination beacons emit a crisp radial landing-light pulse upon aircraft touchdown. UI transitions are fast (`150ms`) with `ease-out` deceleration, honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  beacon-pulse:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, commercially sharp, and operationally concrete. Speaks in air-cargo metrics (payload tonnes, block hours, turnaround minutes, gross margin %) rather than generic marketing buzzwords.
- **Capitalisation:** Sentence case for headings and body; Title Case for navigation links and CTA buttons; uppercase `Source Code Pro` for 3-letter IATA airport codes (`NBO`, `LHR`, `DXB`, `AMS`).
- **Button and action labels:** Verb-first commercial outcomes (`Simulate Charter Quote`, `Explore Cost Engine`, `Submit Innovation Brief`).
- **Numbers & units:** Always `tabular-nums` for currency (`USD 148,200`), payload (`68.5 t`), and percentages (`+18.4% margin`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

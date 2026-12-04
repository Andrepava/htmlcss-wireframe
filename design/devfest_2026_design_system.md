---
name: "DevFest 2026 — Biology Meets Technology"
description: "Modern Italian developer conference design system pairing deep midnight cobalt surfaces with crisp geometric typography and warm coral and cyan highlights."
---

## Overview

DevFest 2026 is a Milan developer conference centered on the intersection of biology, human craft, and modern technology. The interface pairs a deep midnight-cobalt canvas with high-contrast editorial typography, structured schedule and budget tables, and photography from the event.

## Colors

The palette is anchored in deep cobalt blue (`#2563EB`), bright cyan (`#0E7490`), and warm coral (`#E05A47`) drawn from the conference keynote visuals and the human-and-mechanical reaching-arms hero backdrop.

```yaml
colors:
  light:
    primary: "#004AC6"
    on-primary: "#FFFFFF"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#006781"
    on-secondary: "#FFFFFF"
    secondary-container: "#8FDFFF"
    on-secondary-container: "#00647D"
    tertiary: "#9D2A1C"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#BF4231"
    on-tertiary-container: "#FFECE8"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    surface: "#F9F9FF"
    surface-dim: "#CFDAF2"
    surface-bright: "#F9F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F3FF"
    surface-container: "#E7EEFF"
    surface-container-high: "#DEE8FF"
    surface-container-highest: "#D8E3FB"
    on-surface: "#111C2D"
    on-surface-variant: "#434655"
    outline: "#737686"
    outline-variant: "#C3C6D7"
  dark:
    primary: "#B4C5FF"
    on-primary: "#002A78"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#81D1F0"
    on-secondary: "#003544"
    secondary-container: "#006F8A"
    on-secondary-container: "#BEEBFF"
    tertiary: "#FFB4A8"
    on-tertiary: "#680200"
    tertiary-container: "#BF4231"
    on-tertiary-container: "#FFECE8"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    surface: "#081425"
    surface-dim: "#081425"
    surface-bright: "#2F3A4C"
    surface-container-lowest: "#040E1F"
    surface-container-low: "#111C2D"
    surface-container: "#152031"
    surface-container-high: "#1F2A3C"
    surface-container-highest: "#2A3548"
    on-surface: "#D8E3FB"
    on-surface-variant: "#C3C6D7"
    outline: "#8D90A0"
    outline-variant: "#434655"
```

## Typography

**Red Hat Display** drives display and section headings with crisp geometric proportions. **Commissioner** handles all body copy, schedules, and checklists for high legibility, and **Reddit Mono** formats time slots, costs, and tabular figures.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Display"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 58px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Red Hat Display"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Reddit Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Reddit Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a centered 12-column grid with a `1200px` max width and `24px` page margins, collapsing cleanly to a single column on mobile viewports. Spacing follows an `8px` base rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` to `surface-container-low` and `surface-container`) paired with subtle `1px` `outline-variant` hairlines rather than heavy drop shadows.

## Shapes

Cards, media frames, and tables use clean `12px` to `16px` corners, while pills, chips, and primary action buttons use `9999px` full rounding.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactive state transitions settle quickly so navigation and checklist toggles feel immediate without decorative looping.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is written in clear, welcoming Italian for developers attending DevFest 2026 in Milan. Headings use sentence case, times use 24-hour `HH:MM` format, and costs use `€` figures.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

# Implementation Plan: DevFest 2026 Visual Design (HTML + Native CSS)

This document explains how the dark, modern visual design from `design/screen.png` is reproduced using **only plain HTML and native CSS**—with no JavaScript, no CSS frameworks, and zero modifications to the original `webpage/index.html` file.

---

## 1. Folder & File Structure

| File | Action | Purpose |
| :--- | :--- | :--- |
| `webpage/index.html` | **Keep untouched** | Preserved exactly as written manually for the teacher's review. |
| `vibe_coding/index-styled.html` | **Created** | Semantic HTML version reproducing the sections and layout of `design/screen.png`, linked to `style.css` and using all existing local images via relative paths (`../webpage/...`). |
| `vibe_coding/style.css` | **Created** | Native CSS stylesheet implementing the colors, typography, spacing, grids, and borders from `design/devfest_2026_design_system.md`. |

Keeping all generated files in `vibe_coding/` cleanly separates the vibe-coded work from the manual HTML exercise while reusing the existing images inside `webpage/` without duplicating them.

---

## 2. Translating the Design System into Native CSS

Instead of Tailwind utility classes (used in Stitch's `design/code.html`), `vibe_coding/style.css` uses plain, commented CSS organized in beginner-friendly sections:

1. **CSS Custom Properties (`:root` variables)**  
   All design tokens are defined once at the top of `style.css`:
   - Page background: `#081425` (deep midnight cobalt)
   - Card surface: `#152031`, inner items & footer: `#111C2D`, table headers & total row: `#1F2A3C`
   - Subtle hairline borders: `#434655`
   - Text colors: `#D8E3FB` (primary) and `#C3C6D7` (secondary)
   - Accent highlights: `#B4C5FF` (soft blue), `#81D1F0` (cyan for labels, times, and "Fatto"), `#FFB4A8` (warm coral for "Da fare", "STIMA GIORNATA", and "MAIN STAGE · KEYNOTE")

2. **Typography & Icons (Pure CSS, No JavaScript)**  
   Loaded via standard HTML `<link rel="stylesheet">` tags from Google Fonts (`Red Hat Display` for headings, `Commissioner` for body text, `Reddit Mono` for times, costs, and small labels, plus `Material Symbols Outlined` for small icons), with safe system fallback fonts.

3. **Layout with Flexbox & CSS Grid**  
   - `.container` (`max-width: 1152px; margin: 0 auto; padding: 0 24px;`) keeps every section centered on desktop.
   - **Flexbox** aligns single-row layouts (navbar, hero CTA buttons, checklist rows, resource links, and footer).
   - **CSS Grid** builds multi-column layouts (2-column Checklist & Budget, 3-column Informazioni utili cards, 2-column Featured Keynote card, and 2×2 Event Gallery grid).
   - Simple `@media` rules (`900px` and `768px`) stack columns cleanly on smaller screens.

---

## 3. Section-by-Section Implementation

1. **Top Navigation Bar (`<header class="site-header">`)**
   - Sticky dark top bar with a subtle bottom border.
   - Left: `</>` icon + `DevFest 2026`; Center: anchor links (`Programma`, `Checklist e Budget`, `Informazioni`, `Evento`) with native CSS smooth scrolling (`scroll-behavior: smooth`); Right: `12 DIC 2026 · MILANO`.

2. **Hero Section (`<section class="hero">`)**
   - Uses `../webpage/img_background/screen.jpeg` as a CSS `background-image` layered under a vertical dark `linear-gradient(...)` overlay for text contrast.
   - Displays the rounded location/date pill (`Sabato 12 dicembre 2026 — Milano`), `<h1>` (`DevFest 2026`), subtitle, description paragraph, and two pill anchor buttons (`Esplora il programma` and `Vedi la checklist`).

3. **Programma della giornata (`#programma`)**
   - Cyan uppercase eyebrow (`AGENDA`) + section title.
   - Semantic `<table>` inside a rounded bordered card with a tinted header row (`ORARIO`, `ATTIVITÀ`, `SALA`), row dividers, cyan monospace times (`09:00`–`16:00`), and the 4 original sessions.

4. **Checklist e Budget (`#checklist-budget`)**
   - Two equal-height cards side by side:
     - **La mia checklist**: Header with `2 / 4 completati` and 4 styled list items in dark rounded rows showing a checkmark indicator + `Fatto` (cyan) for completed items and an empty box + `Da fare` (coral) for pending items—built purely with HTML and CSS (no JavaScript).
     - **Budget previsto**: Header with `STIMA GIORNATA` and an inner rounded table formatted with the `€` currency symbol (`35 €`, `20 €`, `15 €`) and a highlighted `Totale` row (`70 €`).

5. **Informazioni utili (`#info`)**
   - Cyan eyebrow (`DETTAGLI PRATICI`) + section title.
   - Three equal-height cards:
     - **Cosa portare** (cyan icons)
     - **Argomenti della conferenza** (soft-blue icons)
     - **Risorse per prepararsi** (two clickable link cards for `MDN web docs` and `GitHub` with outward arrow icons and `:hover` feedback)

6. **Immagini dell'evento (`#galleria`)**
   - Cyan eyebrow (`ATMOSFERA`) + section title.
   - Featured horizontal card matching `design/screen.png` with `../webpage/img_up/keynote.jpg`.
   - Matching 2×2 gallery grid right below displaying the remaining 4 local event photos from `webpage/index.html`:
     - `../webpage/img_up/laboratorio.jpg`
     - `../webpage/img_up/sala-conferenze.jpg`
     - `../webpage/img_down/networking.jpg`
     - `../webpage/img_down/workshop.jpg`

7. **Footer (`<footer class="site-footer">`)**
   - Top hairline border, darker container background, left author credit (`Pagina realizzata da Andrea Pavanello — 2026`), and right monospace note (`Evento immaginario a scopo didattico. Illustrazioni generate con IA`).

---

## 4. Verification Checklist

- `webpage/index.html` remains completely unmodified.
- Zero JavaScript and zero CSS frameworks are used.
- All 6 local images resolve via valid relative paths from `vibe_coding/`.
- No Git changes have been staged, committed, or pushed.
- Preview `vibe_coding/index-styled.html` with Live Server (from the `htmlcss-wireframe` workspace root) to inspect the rendered layout.

---
name: High Creativity
description: The Dbayeh store's own wall, walked niche by niche, in the three colours of its own logo: orange, white and brown.
colors:
  ground: "#f3f0ec"
  ground-deep: "#e8e2db"
  ground-lit: "#faf8f5"
  wall: "#eae5e0"
  wall-deep: "#a3968a"
  plaster: "#eeece9"
  mat-white: "#fffefc"
  shelf: "#e66020"
  shelf-deep: "#b8440f"
  monogram-orange: "#e66020"
  ink: "#3a3531"
  ink-soft: "#6a5f56"
  plaque: "#3a3531"
typography:
  display:
    fontFamily: "'Libre Caslon Display', 'Libre Caslon Text', Georgia, serif\"
    fontSize: "clamp(3rem, 6vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "'Libre Caslon Display', 'Libre Caslon Text', Georgia, serif\"
    fontSize: "clamp(2.6rem, 5vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.012em"
  title:
    fontFamily: "'Libre Caslon Text', 'Iowan Old Style', Georgia, serif"
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1.15
  lede:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.2
  nav:
    fontFamily: "'EB Garamond', 'Libre Caslon Text', Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 500
  wordmark:
    fontFamily: "drawn, src/components/Wordmark.jsx"
    fontSize: "capitals 0.8rem high (--cap)"
  monogram:
    fontFamily: "'Libre Caslon Text', 'Iowan Old Style', Georgia, serif"
    fontSize: "2.1rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  sill: "2px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 6vw, 6rem)"
  section: "clamp(2rem, 5vw, 5rem)"
  stack: "1.1rem"
  mat-sm: "10px"
  mat-md: "14px"
components:
  pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.55em 1.5em"
    height: "48px"
  pill-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plaster}"
  pill-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plaster}"
    rounded: "{rounded.pill}"
    padding: "0.55em 1.5em"
    height: "48px"
  pill-solid-hover:
    backgroundColor: "{colors.shelf-deep}"
    textColor: "{colors.plaster}"
  pill-large:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.6em 1.8em"
    height: "56px"
  piece-mat:
    backgroundColor: "{colors.mat-white}"
    padding: "{spacing.mat-md}"
  site-footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plaster}"
    padding: "clamp(3rem, 6vw, 5rem) clamp(1.25rem, 6vw, 6rem) 2rem"
  walk-plaque:
    backgroundColor: "transparent"
    textColor: "{colors.plaque}"
    typography: "{typography.body}"
    padding: "0.5rem 0.25rem"
  walk-plaque-active:
    textColor: "{colors.ink}"
---

# Design System: High Creativity

## Overview

**Creative North Star: "The Niche Wall"**

The site is the store's own wall, seen straight on and then walked along. The first screen is one photograph of that wall (white plaster by day and the logo's brown with the lamps off, five lit arched niches at eye height, one lacquered orange shelf, clear plaster below), taken twice from the same spot: lamps on and lamps off. Everything after the first screen is the same wall, closer up: each collection is a lit niche on a strip of ground, its pieces stand on matte mounts on a glass ledge, and the niches sit on plaster sills so they read as part of the wall rather than as cut-out images.

The palette is the store's Instagram logo and nothing else: orange #e66020, white #eeece9, brown #3a3531, read off the picture itself. White carries almost every surface, brown carries the words, the solid buttons and the footer, and orange appears in the shelf photograph and the monogram, and otherwise only in small marks (focus ring, selection, the active plaque underline, the "Ask the price or order" underline). Type is Caslon, its hairline display cut for headlines and its text cut for names, with a warm humanist sans for everything spoken, set large and unhurried. Depth comes from the objects themselves (mounts, sills, glass) casting soft, low shadows, never from floating UI cards.

**Key Characteristics:**
- A photographic first screen composed in comp pixels, not a stock hero.
- Arched niches as the one recurring silhouette, cut to each plate's own arch.
- Orange, white and brown only; orange is lacquer, not paint. No cool grey, no green glass, no black type.
- Physical props as components: matte mounts, plaster sills, glass ledges with reflections.
- Motion as lighting: niches dim and come up, words settle, pieces stand up one by one.

## Colors

The logo's orange, white and brown, with lighter and deeper steps of each. The wall photographs are regraded to the same three (white wall, orange shelf, brown when unlit); the lit niches and the pieces keep their true colours.

### Primary
- **Lacquer Shelf Orange** (`shelf`): the store's orange shelf, used outside the photograph only as a mark: focus outline, text selection, the active walk plaque underline, the 2px underline under "Order on WhatsApp" / "Ask the price or order".
- **Kiln Orange, deep** (`shelf-deep`): hover fill of the solid pill only.
- **Monogram Orange** (`monogram-orange`): the H of the store's real HC monogram, traced from its own artwork (`src/components/Monogram.jsx`); the C is brown on white and white on brown, as on Instagram. Never set the mark in type.

### Neutral
- **Gallery Ground** (`ground`): the body background and every page ground; the inner-page header sits on it at 90% opacity.
- **Shadowed Ground** (`ground-deep`): closing bands ("More from this collection", "Other niches"), one step darker to end a page.
- **Lit Ground** (`ground-lit`): the top-lit radial wash above the wall walk.
- **Day Wall** (`wall`, `--wall-day`): behind the wall photograph. The footer is brown, with the logo in orange and white on it.
- **Stone Shadow** (`wall-deep`): scrollbar thumb only.
- **Chalk Plaster** (`plaster`): text on ink (pill hover, solid pill, selection), scrollbar track.
- **Mount White** (`mat-white`): the matte mount behind every piece photograph.
- **Logo Brown** (`ink`): headlines, body, nav, pill borders on hover.
- **Soft Brown** (`ink-soft`): secondary notes, counts, legal, the resting pill border.
- **Plaque Brown** (`plaque`): collection names read as plaques under niches (hero labels, walk plaques, other-niches links).

### Named Rules
**The Lacquer Rule.** Orange is a mark, never a field. Outside the wall photograph and the monogram it appears only as a 2px line or outline, or a hover fill on one pill. No orange backgrounds, cards or banners.

**The Plaster Floor Rule.** Every surface is one of the grounds, the wall, or mount white. No pure white (#fff) or pure black surfaces; ink is the logo's brown #3a3531, not black.

## Typography

**Display Font:** Libre Caslon Display 400 from about 2rem up; Libre Caslon Text 400 for names below that (its hairlines would break up small)
**Body Font:** Alegreya Sans 400/500, lining numerals. No condensed or technical sans: the owner found Barlow cheap beside the logo.
**Wordmark:** no font. It is the store's own lettering, light capitals set wide apart, traced from its Instagram artwork (`Wordmark.jsx`, sized by `--cap`, the height of the capitals). One line where there is room; on phones HIGH stands on CREATIVITY beside the monogram. Never retype it in a font (the owner disliked that).
**Menu Font:** EB Garamond 500, the nearest face to that lettering, for the header links and the store's name on the map

**Character:** A bookish transitional serif for anything that names (collections, pieces, headlines) against a narrow, plain-spoken sans for anything that talks. Sizes are generous: body starts at 18px.

### Hierarchy
- **Display** (400, clamp(3rem, 6vw, 5.5rem), 1.08, -0.02em): page titles on collection, visit and 404 pages. The hero headline is set in the sturdier Libre Caslon Text (the owner asked for it thicker), in comp units (104/2560 of the width, line 134) and on upright screens at 0.86 of min(11.6vw, 7.4svh, 5rem), two balanced lines, centred above the shelf.
- **Headline** (400, clamp(2.6rem, 5vw, 4.75rem)): bay titles in the walk and the piece page title. Section headings in closing bands step down to clamp(2rem, 3.4vw, 3rem).
- **Title** (400, 1.6rem, 1.15): piece names on the collection grid.
- **Lede** (400, 1.375rem, 1.45): the one-line collection or page statement; bay lines run 1.3rem at 34ch.
- **Body** (400, 1.125rem, 1.5): running text, kept to 40-42ch.
- **Label** (500, 1.125rem): pills, shelf piece names, plaque labels.
- **Nav** (EB Garamond 500, 1.3rem; smaller on phones): header links, underlined on hover and when active.

### Named Rules
**The Naming Serif Rule.** Libre Caslon names things; Alegreya Sans says things. A piece, a collection or a page title is always the serif at 400; so are the collection names on the wall, on the shelf and in the footer, and the address, hours and phone; instructions, notes and buttons are always the sans.

**The Measured Hero Rule.** On the first screen every type box is set in comp units (`--u` = 1/2560 of the width) read straight off the approved comp. Do not restyle the hero with rem sizes above 699px.

## Layout

Two spatial systems. The first screen is a fixed-ratio stage (2560 x 1440; the photograph runs on to 1760 so taller windows see more plaster) where every element is absolutely placed in comp units: brand top-left, headline and one pill centred, three nav links top-right, five niches at eye height across the width with plaques beneath. Below 699px the words leave the stage and stack in a grid (brand and nav, headline, pill), and the wall becomes a sideways swipe strip (`clamp(1040px, 285vw, 1700px)` wide, snap per niche) that ends on a 12px plaster ledge.

Everything after the first screen uses one horizontal gutter (`gutter`) and one vertical section padding (`section`). The wall walk is a sticky horizontal track at 900px and wider (and at least 560px tall, with motion allowed): one full-width bay per step, niche at up to 32vw on the left, words and shelf on the right. Under 900px, or with reduced motion, the bays stack vertically and all are lit. Collection and piece pages are two-column from 900px (niche 26vw / text; photo 7fr / text 5fr) and single column below. Piece grids use `auto-fill, minmax(280px, 1fr)`.

Breakpoints in use: 519px (header stacks the wordmark), 699px (hero becomes stacked intro plus swipe strip), 900px (two-column pages and the walking wall).

## Elevation & Depth

Depth is physical and belongs to objects, not interface. Mounts cast short, low, warm shadows with an inset top highlight, as if lit from above; sills and ledges cast a single soft drop below. The only blurred surface is the sticky inner-page header (ground at 88%, `blur(10px) saturate(1.2)`). The walk dims inactive niches (`brightness(0.78) saturate(0.85)`) rather than lifting the active one.

### Shadow Vocabulary
- **Mount on ledge** (`0 1px 0 rgba(255,255,255,0.9) inset, 0 14px 22px -14px rgba(40,32,24,0.45), 0 3px 6px -2px rgba(40,32,24,0.18)`): shelf mounts in the walk; the collection grid and piece page use the same recipe deepened (18/28/-18 and 30/40/-24).
- **Sill drop** (`0 10px 14px -10px rgba(40,35,30,0.35)`): plaster sills under niches.
- **Glass ledge drop** (`0 16px 18px -14px rgba(40,36,30,0.4)`): the floating glass shelf under each piece card.

### Named Rules
**The Lit From Above Rule.** Every shadow is warm brown (rgb 40,32,24 family), falls downward with a negative spread, and pairs with a white top highlight where a surface faces the light. No neutral grey or offset shadows.

## Shapes

Rectangles everywhere except two forms: the arch and the pill. The five niche close-ups share one framing, so one inset clip rounded only at the top (`round 50% 50% 0 0 / 32%`) cuts them all. On the first screen nothing is cut: the niches are part of the photograph, and only their light is masked, along a blurred arch. Pills are fully round. Sills get a barely-there 2px corner; mounts, bands and photos are square.

**The One Arch Rule.** The arch is reserved for niches (collections). Pieces are square mounts; never put a piece photograph in an arch.

## Components

### Buttons (Pills)
Quiet outlined capsules that fill with ink on hover.
- **Shape:** fully round (999px), 1.5px border in soft brown.
- **Default:** transparent, ink text, Alegreya Sans 500 at 1.2rem, min height 48px.
- **Hover:** fills ink, border ink, text plaster, 0.35s on the house ease-out.
- **Solid:** ink fill and plaster text at rest; hover goes to deep kiln orange.
- **Large:** 1.35rem, min height 56px, for the main actions on visit surfaces.
- **Hero pill:** the same capsule in comp units (2/2560 border, 42/2560 type); only one pill on the first screen.

### Piece Mount
A photograph on mount white with 10-24px of mat, square corners, the mount-on-ledge shadow, and a faint reflection below (`-webkit-box-reflect`). It leans towards the pointer, lifts 8px and catches a glint (`data-tilt`, lib/tilt.js). Name below in the title serif (grid) or label sans (shelf), note in soft brown.

### Glass Ledge
The surface pieces stand on: a pale glass top, a brown front edge (white 1px over `rgba(176,158,142,0.9)` to `rgba(128,110,95,0.75)`) and a soft drop. Drawn with layered gradients behind the shelf strip in the walk, and as a pseudo-element under each piece card on collection pages.

### Niche on a Sill
An arched niche plate sitting on a plaster sill (`#f3f2ef` to `#dedcd8` to `#cfccc7` gradient), lifted to the arch's own floor by `--cb`. Used for the collection intro, the walk's bays and "other niches". Hover brightens the plate (`brightness(1.06)`).

### Navigation
- **Hero:** EB Garamond 500 links in comp units, top-right; underline on hover.
- **Inner header:** sticky, translucent ground with blur, 1px hairline bottom border (`rgba(74,72,69,0.14)`); monogram plus wordmark left, three links right; underline on hover and on the active route. Under 520px the wordmark stands in two lines.
- **Walk plaques:** collection names in plaque brown as a centred row; active plaque gets a 2px shelf-orange underline and turns ink. In the pinned walk they are lettered in warm white (600) on the lacquer shelf, with a white underline.

### Footer
The foot of the wall. The orange shelf (cut from the wall photograph) runs across the top edge and throws a shadow on the logo's brown; under it, on the centre line and in a soft pool of light that comes up with the scroll, stand the monogram (up to 10.5rem), the wordmark and the line. Below: the five collection names in one row of Caslon, then a hairline and one quiet row with address and hours, the year, phone and Instagram. Links underline in orange on hover.

### The visit (VisitBand, home and Visit page)
Two niches of one size on one line, with the invitation centred between them: the shop's photograph in the left arch, the drawn map in the right. Address, hours and phone are set like the foot of an invitation, without visible labels. Below 1000px the words come first and the two niches stand side by side; on phones the drawing is magnified so the store's name stays readable, and the live map takes the full width.

### The Lamps (signature)
The lit and unlit wall photographs line up to the pixel. The unlit frame lies over the lit one at zero opacity; each niche also holds its own piece of the lit frame. Pointing at or focusing a niche raises the unlit frame to 0.38 over 0.4s (0.95 during the flight) and keeps that niche's lamp on, so the room dims around the choice. The once-per-visit opening (3.8s) dresses the wall in front of you with the whole wall in view from the start, never zoomed in: bare plaster in the dark, the shelf slides home, the lamps ripple along the wall 0.17s apart and the pieces arrive nearly together, each in its own way: the painting drops in and rocks, the faces spin on, the vase lands hard, the boxes stack, the chocolates bounce, the candles grow, the figures glide in. The headline rises word by word in white on the brown wall, then daylight turns the wall white and the words brown. Upright screens (TALL_QUERY in src/lib/walk.js: phones and portrait tablets) get the same wall put together two niches over three under a shorter shelf (assets/wall/tall-*, 1600 x 2700 units, composed from the wide photographs, not drawn), so all five are in view. Their opening is all light: the pieces stand in place in the dark from the first moment and the lamps find them one after another, then daylight; nothing flies in (the owner found moving pieces "floating" at that size). Their flight keeps the daylight on, with no niche picked out. They also get the same scroll story: the flight into the Paintings niche, always inwards, then the walk with one collection to a screen. There one swipe, up, down or sideways, is exactly one stop whatever its length or speed (the owner's rule; `src/lib/strides.js`): first screen, five niches, the store, and from the store down the page scrolls freely. Sizes there use svh so nothing hides behind the phone's toolbar. Phones on their side and reduced motion get the stacked version. Any scroll, tap or key runs it at speed. The pieces are cut out of the wall photograph (assets/sprites) and always come to rest exactly on themselves; the empty niches are the same photograph with the pieces taken out. Never fake this light with gradients or filters.

### The pieces perform (signature)
Point at a niche, or reach it by keyboard, and its pieces move once (1.5s), then the photograph closes over them again with its real shadows. Nothing on the wall ever moves by itself (owner's request). Nothing but the five niches and the shelf stands on this wall: the lower ledge with its statue, candles and box was removed at the owner's request because it read as clutter under the collection names.

### Moving Between Pages
A dissolve, with the chosen niche or piece carried to its new place by a view transition (`MorphLink`, names `niche` and `piece`, 0.85s). Scrolling is eased site-wide with Lenis; touch keeps native momentum. Both are off under reduced motion.

### The Wall Walk (signature)
The track trails the scroll slightly, each niche drifts 8vw against its words, and the plaster texture rides on the track so the wall itself goes by.
The first screen stays pinned for 1.3 viewport heights while the camera flies into the Paintings niche in one straight push (it never overshoots or pulls back, at the owner's request) and lands exactly on that niche's close-up (within about a pixel). The rest of the wall is swept clean from the far side as it lands, and the collections start to move soon after. Hover effects rest while anything is moving and wake only when the visitor moves the mouse again after it stops (`src/lib/still.js`); a new hover effect on these surfaces should sit under `:where(html:not([data-gliding]))`. On the wall one lamp follows the pointer, and goes out the moment it leaves. The lacquer shelf, cut from the same photograph, carries on along the whole walk. From there, a pinned horizontal walk through the five bays: the wall trails the scroll slightly, each niche turns in perspective as it passes, its name rises, its words follow, and its pieces swing round to face you one after another, 0.11s apart. Timings live in lib/walk.js and must match the query in stage.css. Reduced motion or narrow screens: stacked, all lit, no pinning.

## Do's and Don'ts

### Do:
- **Do** set first-screen boxes in comp units (`calc(N * var(--u))`) read from the approved comp, and restack them in rem only below 699px.
- **Do** put every piece photograph on a mount-white mat with the warm mount shadow, standing on a glass ledge.
- **Do** frame any new niche close-up exactly like the other five, so the shared arch clip fits it, and seat it on a plaster sill.
- **Do** use the house ease (`cubic-bezier(0.16, 1, 0.3, 1)`) for every transition, 0.35s for controls, 0.6s for objects, 0.9s for lighting.
- **Do** end pages on the store-wall footer, with a shadowed-ground band before it.
- **Do** keep orange to 2px lines, outlines, the monogram and one pill hover.

### Don't:
- **Don't** use orange as a background or large fill (The Lacquer Rule).
- **Don't** put pieces in arches or niches in square frames (The One Arch Rule).
- **Don't** use grey, neutral or offset shadows; shadows are warm and fall straight down.
- **Don't** set names in the sans or instructions in the serif (The Naming Serif Rule).

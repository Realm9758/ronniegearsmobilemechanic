---
name: Ronniegears Mobile Mechanic
description: A graphite one-page trade site lit by a work light instead of photographed, with Trent green rationed to the call.
colors:
  graphite-ground: "#0b0f0d"
  graphite-panel: "#111614"
  graphite-raised: "#171d1a"
  trent: "#45a37a"
  trent-bright: "#6fc79c"
  trent-deep: "#2f7355"
  trent-ink: "#04120c"
  workshop-white: "#f2f5f3"
  steel-mid: "#bfc7c2"
  steel-dim: "#939c97"
  hairline: "rgba(242, 245, 243, 0.12)"
  hairline-strong: "rgba(242, 245, 243, 0.22)"
typography:
  display:
    fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.95rem, 7.4vw, 5.4rem)"
    fontWeight: 650
    lineHeight: 0.98
    letterSpacing: "-0.012em"
    fontVariation: "wdth 128"
  headline:
    fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.2rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "0.01em"
    fontVariation: "wdth 120"
  title:
    fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "0.06em"
    fontVariation: "wdth 112"
  body:
    fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  lead:
    fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.05rem, 2vw, 1.28rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 650
    lineHeight: 1.6
    letterSpacing: "0.16em"
  numeral:
    fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 7vw, 3.6rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontFeature: "tabular-nums"
    fontVariation: "wdth 122"
rounded:
  focus: "2px"
  button: "3px"
  frame: "4px"
  card: "5px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  block: "3rem"
  grid-gap: "clamp(1.5rem, 3vw, 2.5rem)"
  section-pad: "clamp(4.5rem, 10vh, 7.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.trent}"
    textColor: "{colors.trent-ink}"
    rounded: "{rounded.button}"
    padding: "0.95rem 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.trent-bright}"
    textColor: "{colors.trent-ink}"
  button-primary-active:
    backgroundColor: "{colors.trent-deep}"
    textColor: "{colors.workshop-white}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.workshop-white}"
    rounded: "{rounded.button}"
    padding: "0.95rem 1.6rem"
  button-ghost-hover:
    backgroundColor: "transparent"
    textColor: "{colors.trent}"
  button-small:
    backgroundColor: "{colors.trent}"
    textColor: "{colors.trent-ink}"
    rounded: "{rounded.button}"
    padding: "0.6rem 1rem"
  review-card:
    backgroundColor: "{colors.graphite-panel}"
    textColor: "{colors.steel-mid}"
    rounded: "{rounded.card}"
    padding: "1.5rem 1.5rem 1.35rem"
  cred-cell:
    backgroundColor: "rgba(9, 12, 11, 0.9)"
    textColor: "{colors.workshop-white}"
    rounded: "0"
    padding: "1.1rem 0 1.25rem"
  topbar:
    backgroundColor: "rgba(11, 15, 13, 0.82)"
    textColor: "{colors.workshop-white}"
    rounded: "0"
    height: "64px"
---

# Design System: Ronniegears Mobile Mechanic

## Overview

**Creative North Star: "The Work Light On The Driveway"**

The page is a dark yard at the end of a working day with one cordless LED lamp stood on the ground. Everything the system does follows from that single fact: the ground is graphite run a degree green (`#0b0f0d`), the only structural device is a hairline rule, and the one chromatic accent is the colour of the lamp itself. There is no photograph of this business and none may be invented, so the first viewport is **lit rather than shot**: the light is a produced SVG asset in five named parts (pool on the ground, contact shadow, lamp head, throw, domestic wash), not a stack of CSS radial gradients, because a single radial gradient reads as a smudge and not as a lamp.

Density is high in the evidence sections and generous everywhere else. Sixteen services are set as a typographic index in four groups rather than as a wall of prose, because descriptions would be invented claims. Eleven reviews of uneven length run in masonry columns and are allowed to be the length they are. Nothing is decorated: an element earns its place by being checkable, and the visual system's job is to make checkable things easy to read at a glance from a phone held beside a car that will not start.

This is the fifth build in a house canon shared with four sibling trade sites (graphite ground, hairline rules, one rationed accent, wide-stretched Archivo caps against sentence-case body, flat depth). **The accent hue is the whole of the divergence.** A future surface that reaches for a second hue, a gradient panel, or a soft shadow is not improving the identity, it is leaving it.

**Key Characteristics:**
- Graphite ground with a green cast; nothing on the page is pure black or pure white.
- Hairline rules (`rgba(242,245,243,0.12)`) do all the structural work: section tops, cell dividers, list separators, card borders.
- One accent, Trent green, rationed to the call action, the stars, the rule under each heading and the phone number.
- Wide-stretched uppercase Archivo (`font-stretch` 100–128%) against plain sentence-case body.
- Absolutely flat: no box-shadow anywhere in the build.
- The first viewport is lit by a produced asset, authored twice (landscape and portrait) rather than cropped.

## Colors

A near-black graphite ground carrying a deliberate green cast, a three-step cool grey text ramp, and one luminous green used sparingly enough that its appearance always means something.

### Primary
- **Trent Green** (`{colors.trent}`): the lamp colour and the only chromatic voice. It appears on the filled call button, the star fills, the 2px rule under every h2, the hero sub-line, the service group titles, the closing phone number, the focus ring, the caret and the text selection. Nowhere else.
- **Trent Bright** (`{colors.trent-bright}`): hover only, on the primary button and the closing phone number. Never a resting colour.
- **Trent Deep** (`{colors.trent-deep}`): pressed state of the primary button. It is darker than the resting fill so the button visibly goes down under a thumb rather than up.
- **Trent Ink** (`{colors.trent-ink}`): the near-black green used as label text *on* a green fill. Green fill never carries white text.

### Neutral
- **Graphite Ground** (`{colors.graphite-ground}`): the page. Also the browser theme colour and the scrollbar track, so the chrome is part of the design.
- **Graphite Panel** (`{colors.graphite-panel}`): the two surfaces that lift off the ground by tone alone, the discounts band and the review cards.
- **Graphite Raised** (`{colors.graphite-raised}`): the third tonal step, held in reserve for a surface stacked on panel.
- **Workshop White** (`{colors.workshop-white}`): headings, service items and the strong values in the contact grid. Never `#fff`.
- **Steel Mid** (`{colors.steel-mid}`): every paragraph of running body copy, leads, review quotes.
- **Steel Dim** (`{colors.steel-dim}`): labels, notes, dates, footnotes and the footer. The floor of the ramp; the measured minimum computed text contrast on the graphite ground is 6.22:1.
- **Hairline** and **Hairline Strong** (`{colors.hairline}`, `{colors.hairline-strong}`): translucent white rules at 12% and 22%. Strong is reserved for the ghost button border, the service group underline and card hover.

### Named Rules
**The One Accent Rule.** Trent green is the only hue on the page, including inside produced assets. The work light is green because a real LED work light reads white-green; a second hue introduced to make an image "physical" breaks the world. Green is a luminous hue, so it is held at lower opacity than a cool accent would need.

**The Ration Rule.** Green is permitted on exactly five kinds of thing: the primary call action, the star fills, the rule under a heading, the hero sub-line and group titles, and a phone number. Anything else that wants to be green wants to be Workshop White.

**The Lit Ground Rule.** Any band pinned over the lamp's throw carries a near-opaque ground of its own (`rgba(9,12,11,0.9)`). Left translucent, one cell reads on lit ground and the next on near-black, and a row stops reading as a row.

## Typography

**Display Font:** Archivo variable, `wdth` axis (fallback Helvetica Neue, Arial, sans-serif)
**Body Font:** Archivo, same family, unstretched
**Label/Mono Font:** none; numerals are set in Archivo with `font-variant-numeric: tabular-nums`

**Character:** One family doing two jobs. Headings are uppercase, semibold (650) and physically widened on the `wdth` axis so they read as stamped signage; body is plain sentence-case Archivo at 400 with a 1.6 line height and nothing done to it. The contrast between the two is the whole typographic argument, so no third face is needed and none is permitted.

### Hierarchy
- **Display** (650, `clamp(1.95rem, 7.4vw, 5.4rem)`, 0.98, `wdth` 128, uppercase): the name lockup only, once per page.
- **Headline** (650, `clamp(1.5rem, 3vw, 2.2rem)`, 1.1, `wdth` 120, uppercase): every h2. All six sit at one rank and carry the same green rule.
- **Title** (650, ~1rem, `wdth` 106–112%): h3s inside a section: promise titles (uppercase, 0.06em), service group titles (uppercase, 0.16em, green, 0.78rem), review titles (sentence case, no tracking change).
- **Body** (400, 1rem, 1.6, Steel Mid): all running copy. Measure capped at `68ch` for leads, `46ch` for the hero tagline, `26ch` for the area statement.
- **Lead** (400, `clamp(1.05rem, 2vw, 1.28rem)`, 1.5): the one-sentence opener under a heading.
- **Label** (650, 0.7rem, 0.16em, uppercase, Steel Dim): credential labels, contact `dt`s, the area base label.
- **Numeral** (650, `clamp(2rem, 7vw, 3.6rem)`, `wdth` 122, tabular): the closing phone number. Tabular figures are used on every number that is meant to be checked: phone, rating, dates.

### Named Rules
**The One Rank Rule.** Every h2 is set at the same size, weight and width, and every one carries the same 2.75rem × 2px green rule. A section that matters less loses height and gains a panel ground; it never loses rank. A lead is never allowed to grow past its own heading's ceiling.

**The Author Outranks The Venue Rule.** In quoted material, the person who wrote it is set larger than the place it was published. The reviewer's handle sits at 0.85rem Steel Mid; the source mark sits at 0.68rem uppercase `#6f7873`. Invert that and a three-line review ends heavier than it starts.

**The Stretch, Not The Track Rule.** Wide headings are made wide on Archivo's `wdth` axis, not with letter-spacing. Tracking is reserved for small caps labels (0.14–0.16em). Below 720px the lockup narrows to 110% and below 420px to 100%, because the axis is what yields to the viewport.

## Layout

A single centred column, `max-width: 1180px`, with a fluid gutter (`{spacing.gutter}`). Every section is separated by one hairline top border and `{spacing.section-pad}` of vertical padding; there is no other section furniture. Inside a section the pattern is fixed: h2, then `{spacing.block}` of space, then the body.

The first viewport is `92svh` (86svh below 720px), vertically centred, with the four-cell credential band pinned along its foot. A sticky topbar 64px tall holds the brand mark and the phone button on every scroll position; in-page anchors carry `scroll-margin-top: 84px` to clear it.

Grids are plain equal-column: four for services and the contact list, three for the promise row, three columns for reviews (CSS multi-column, not grid, so uneven reviews are never cropped or padded). The responsive ladder is three steps and it is the same everywhere:
- **1080px:** four columns become two; reviews become two columns.
- **860px:** the promise row and the discounts band stack; promise dividers rotate from left borders to top borders.
- **720px:** everything becomes one column, the credential band becomes 2×2 with its dividers re-derived from `nth-child`, `--block` drops to 2.25rem, and the hero light swaps to its portrait asset.
- **420px:** hero buttons go full width.

**The Rule Rotates Rule.** When a row of hairline-divided cells stacks, the divider rotates from `border-left` to `border-top`. A stacked column never loses its rule and never keeps the wrong one.

**The Thumb Floor Rule.** No interactive element is under 44px tall on a phone. Where a target sits inside a text flow (inline links, the contact grid's strong values), the height is bought with `padding-block` and given back with an equal negative `margin-block`, so the tap area grows without moving the grid.

## Elevation & Depth

**There are no shadows in this system.** Not one `box-shadow` is declared anywhere in the build, and none may be added. Depth is carried by three devices only: tone (ground → panel → raised), hairline rules, and the lit hero asset. The lamp is the only thing in the world that casts anything, and it casts inside its own SVG, where the contact shadow under the pool is authored as part of the drawing.

The topbar is the single translucent surface: `rgba(11,15,13,0.82)` with `backdrop-filter: blur(10px)` and a hairline bottom border. It reads as depth by blur and rule, not by a drop shadow.

**The Flat Ground Rule.** A surface separates from the ground by changing tone or gaining a hairline border, never by lifting. If a new component needs to look raised, it gets `{colors.graphite-panel}` and a 1px hairline, and that is the whole vocabulary.

## Shapes

Corners are functionally square. The radius scale tops out at 5px and is used at four graduated steps: focus rings 2px, buttons 3px, frames 4px, review cards 5px. At these sizes a radius is a manufacturing tolerance, not a style, and that is the intent: the shapes read as cut metal rather than as software.

Borders are always exactly 1px and always one of the two hairline tokens. The only 2px stroke in the system is the green rule under a heading, and the only heavier mark is the focus outline (2px Trent at 3px offset). The star is the sole drawn glyph, a produced 16-viewBox path at 13px, filled by a linear gradient whose stop is computed from the real score rather than hardcoded.

## Components

### Buttons
- **Shape:** near-square (3px radius), 1px transparent border so ghost and primary share a box model.
- **Type:** uppercase, 650, 0.95rem, `wdth` 108%, 0.04em tracking.
- **Primary:** Trent fill with Trent Ink label, `0.95rem 1.6rem` padding. Hover lifts to Trent Bright; **pressed** drops to Trent Deep with a Workshop White label. Both states are required; a button with only hover feels dead under a thumb.
- **Ghost:** transparent with a Hairline Strong border and Workshop White label. Hover turns border and label green; pressed adds a 14% green wash.
- **Small:** `0.6rem 1rem`, 0.85rem, used only for the topbar's phone button.
- Below 420px hero buttons take full width (`flex: 1 1 100%`) rather than shrinking.

### Cards
Only reviews are cards. Panel ground, 1px hairline, 5px radius, `1.5rem 1.5rem 1.35rem` padding, `break-inside: avoid` inside the columns. Hover raises the border to Hairline Strong; nothing moves, nothing lifts. **Cards exist nowhere else on the page.**

### Navigation
The topbar is the whole of the navigation: brand mark left (uppercase, `wdth` 118%, 0.08em, min-height 44px), a single primary call button right. Below 700px the full name swaps to a short form rather than wrapping or truncating. There is no menu, no hamburger, and no second-level nav.

### Credential Band
The signature component. A four-cell hairline row pinned along the foot of the first viewport, carrying its own near-opaque ground so all four cells read as one row over the lamp's throw. Each cell is label (0.7rem, 0.16em, Steel Dim) / value (650, `wdth` 112%, tabular) / note (0.8rem, Steel Dim), divided by `border-left` hairlines. Below 720px it becomes 2×2 and the dividers are re-derived from `nth-child`. **Nothing is asserted here for the first time**: every fact in the band is repeated in full further down.

### Stars
Five 13px SVG stars in an inline flex row with 2px gaps, each filled by a gradient whose stop position is computed from the score. Every star row carries a text alternative: either `aria-label` with the score out of the best, or a visually hidden "out of 5" beside the printed number when the row is decorative.

### Service Index
Four groups, each a green uppercase title (0.78rem, 0.16em) over a Hairline Strong underline, then a list whose items are separated by hairlines at `0.7rem 0` padding. Named jobs only, no descriptions, no icons.

### Work Light
The hero image, and a produced asset rather than a CSS construction. Three authored frames: `worklight.svg` (landscape, lamp at ~70%/58% cover), `worklight-portrait.svg` (swapped in under 720px because a landscape pool cover-cropped into a phone falls off the edge), and `worklight-close.svg` (centred and turned down, behind the closing phone number). Each is built from five named parts: pool, contact, head, throw, house wash.

### Motion
One authored moment, on the first viewport only. The lamp comes up (`lampUp`, 1400ms, opacity and brightness), then the lockup settles under it in four staggered steps (`rise`, 900ms, 14px translate, 120/220/320/420ms delays) on `cubic-bezier(0.22, 1, 0.36, 1)`. Everything else in the system uses a single 150ms ease-out for colour and border state only. The entire entrance sits inside `prefers-reduced-motion: no-preference`, and smooth scrolling is switched off under reduced motion.

**The One Entrance Rule.** Nothing below the first viewport animates in. No scroll-triggered reveals, no counters, no parallax. The page is already there.

## Do's and Don'ts

### Do:
- **Do** light a first viewport that has no photograph, using a produced multi-part SVG asset, and author a second frame in the phone's aspect rather than cover-cropping the landscape one.
- **Do** keep every h2 at one rank with the same 2.75rem × 2px green rule; demote a section by removing height and adding a panel ground, never by shrinking its heading.
- **Do** carry a near-opaque ground on any band that sits over the lit area.
- **Do** give every button a pressed state as well as a hover state, and keep every phone-size target at 44px or more by padding it out and pulling it back with a negative margin.
- **Do** give every star row a text alternative.
- **Do** set every checkable number (phone, rating, dates) in tabular figures.
- **Do** widen headings on Archivo's `wdth` axis and let that axis, not the font size, yield first on small screens.
- **Do** keep the minimum computed text contrast on the graphite ground at or above the measured 6.22:1 floor.

### Don't:
- **Don't** add a second hue. Trent green is the whole accent, inside the produced assets as well as the CSS, and it is the only thing that distinguishes this build from its four canon siblings.
- **Don't** add a `box-shadow`. This system has none; depth is tone, hairline and the lit asset.
- **Don't** publish `aggregateRating` or a `review` array in the JSON-LD. The 5.0 from 11 ratings is real but was earned on a third-party listing, and republishing it as first-party structured data breaches Google's local-business review policy. The reviews belong on the page, quoted and attributed. This is a standing rule, not a temporary omission.
- **Don't** set a reviewer's own words in uppercase, and don't let a source mark outrank the person who wrote the quote.
- **Don't** invent copy to fill a shape. Sixteen services are named and undescribed on purpose; a grid of icon-and-paragraph cards would be sixteen invented claims.
- **Don't** introduce cards outside the review column, or a radius above 5px.
- **Don't** animate anything below the first viewport.
- **Don't** use stock photography or a stock illustration in place of the work light.

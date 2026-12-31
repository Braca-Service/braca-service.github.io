---
name: Braca Service Luzern
description: White shop site for keys and shoes, where photographs carry the colour and logo blue marks the actions.
colors:
  logo-blue: "#4a57a3"
  logo-blue-dark: "#3a4688"
  ink: "#1b2150"
  white: "#ffffff"
  tint: "#eef0f8"
  rule: "#d3d8e8"
  graphite: "#2b3047"
  slate: "#565d77"
  open-green: "#1f8a57"
typography:
  page:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "min(clamp(2.125rem, 1.5rem + 2.2vw, 3.5rem), 9.6vw)"
    fontWeight: 750
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  section:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "min(clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem), 9vw)"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  item:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "min(1.3125rem, 7vw)"
    fontWeight: 750
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
  body:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  body-phone:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "min(1.125rem, 5.6vw)"
    fontWeight: 700
    lineHeight: 1.25
  small:
    fontFamily: "'Figtree Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
rounded:
  lg: "8px"
  full: "9999px"
spacing:
  gutter-phone: "20px"
  gutter: "32px"
  section-phone: "56px"
  section: "80px"
components:
  button-main:
    backgroundColor: "{colors.logo-blue}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "10px 24px"
  button-main-hover:
    backgroundColor: "{colors.logo-blue-dark}"
    textColor: "{colors.white}"
  button-plain:
    backgroundColor: "{colors.white}"
    textColor: "{colors.logo-blue}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "10px 24px"
  button-plain-hover:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.logo-blue}"
  notice:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.lg}"
    padding: "20px"
  hero-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite}"
    padding: "40px"
    width: "min(38rem, 100%)"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
---

# Design System: Braca Service Luzern

## Overview

**Creative North Star: "The Key Wall"**

A plain white shop site in which photographs of the trade supply the colour. The first thing on a large screen is a wall of coloured key blanks running the full width, with a white panel standing on its lower edge. Everything around the photographs stays quiet: one typeface, logo blue for what can be tapped, ink for headings, thin rules between lines of fact.

This is the category standard, chosen by the owner ("Das Übliche") and played straight. Hierarchy comes from type size and weight, white space and rules. Information sits directly on the page as text, lists and two-column rows, not in cards.

The photographs are stand-ins under the Unsplash licence until the owner sends photographs of the shop. Their sources are in `src/assets/photos/QUELLEN.md`; the sets are defined in `src/lib/photos.ts`. The light street map of Littau is a different kind of image: it shows the real location and stays.

Provenance: seed:fba13d37ccf28876, canon exit chosen by the owner over the assigned direction.

**Key Characteristics:**
- White ground, one pale blue band per page, ink footer
- Square-cut photographs, many of them running to the screen edge
- One family, Figtree, with heavy headings
- Logo blue reserved for actions, links and small working marks
- Call and route side by side as the two standing actions
- Flat surfaces, thin rules, no shadows

## Colors

White and blue-black neutrals drawn from the logo, with the strong colour left to the photographs.

### Primary
- **Logo Blue** (#4a57a3): main button fill, button borders, text links, the current navigation item, plus marks, list markers, the map pin, the focus ring and text selection.
- **Logo Blue Dark** (#3a4688): hover fill and border of the main button only.

### Secondary
- **Open Green** (#1f8a57): the filled dot beside "Jetzt geöffnet" only.

### Neutral
- **Ink** (#1b2150): headings, emphasised facts such as times and durations, navigation, and the footer ground.
- **Graphite** (#2b3047): running text.
- **Slate** (#565d77): secondary notes and the hollow dot when the shop is not open or the status is not known.
- **White** (#ffffff): page ground, header, hero panel, call bar, and the notice inside the tinted band.
- **Tint** (#eef0f8): the tinted band, the hover fill of the plain button, and the ground behind a photograph while it loads.
- **Rule** (#d3d8e8): 1px lines between rows, sections, header and call bar.

### Named Rules
**The Photographs Carry Colour Rule.** Strong colour outside the logo blue comes from photographs and the map. Interface surfaces stay white, tint or ink.

**The One Band Rule.** Each page has at most one tinted band. It marks the section that most needs attention or a break from white.

**The Spoken Status Rule.** Green never stands alone. The dot always sits beside words that say whether the shop is open.

## Typography

**Display Font:** Figtree Variable (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Figtree Variable (same stack)

Figtree is self-hosted and used throughout. Heavy headings (750) in ink against regular text in graphite give the contrast; there is no second family.

### Hierarchy
- **Page** (750, 34px to 56px, line-height 1.06, tracking -0.025em): the single `h1` of a page (`.h-page`).
- **Section** (750, 28px to 40px, line-height 1.12, tracking -0.015em): section headings (`.h-section`).
- **Item** (750, 21px, line-height 1.25): headings of single facts, services and steps (`.h-item`). Definition terms with this class use 700.
- **Lead** (400, 19px from 640px, body size below): the opening paragraph under a heading, at most 38rem wide (`.lead`). Fact lists and question headings also step up to this size.
- **Body** (400, 17px on phones and 18px from 640px, line-height 1.5): running text. Answers are at most 42rem wide.
- **Button** (700, 18px, line-height 1.25): both buttons.
- **Small** (400, 15px): breadcrumbs, footer notes and the status line in the call bar. The map credit is 13px.

### Named Rules
**The Large Font Rule.** Large type and tight controls carry a `vw` cap inside `min()`: 9.6vw for the page heading, 9vw for section headings, 7vw for item headings, 5.6vw for buttons. The caps keep German compounds on screen when the system font is set to 200%. Any new size above the lead size needs its own cap.

**The German Compound Rule.** Headings may hyphenate below 640px (`hyphens: auto`, `hyphenate-limit-chars: 12 5 5`) and break as a last resort. Item headings may hyphenate at any width. Headings balance their lines and text uses `text-wrap: pretty`.

## Layout

Content sits in a centred column up to 78rem wide (`.wrap`) with 20px side gutters on phones and 32px from 640px. Sections use 56px vertical padding on phones and 80px from 640px.

- **Column splits:** from 1024px, sections use a 12-column grid (5/7, 6/6, or 6/5 with a free column) with a `min(3.5rem, 4.5vw)` gap. On phones everything stacks.
- **Half-and-half sections:** page heroes and the hours section split the screen into text and image from 1024px. The image runs to the screen edge; the text half is at most 39rem wide so it lines up with `.wrap`.
- **Home hero:** on phones, text first and the photograph below it. From 1024px the photograph fills the section and the white panel stands on its lower edge.
- **Service photographs:** on phones the car key photograph spans both columns above the other two. From 1024px they form one row (1.6fr 1fr 1fr) at 23rem height.
- **Row lists:** hours and durations put the label left and the value right, with a rule under each row. The rows wrap when space runs out.

Tailwind breakpoints in use are 640px, 768px and 1024px, with 1280px only for the home hero's top padding. Grid children have `min-width: 0` so long words wrap. The document reserves scroll padding for the sticky header and, on phones, for the fixed call bar.

## Elevation & Depth

The system has no shadows. Depth comes from ground colour (white, tint, ink), 1px rules and overlap: the white panel over the hero photograph, the sticky header and the phone call bar. The header and call bar are opaque white and separated from the content by one rule.

## Shapes

Photographs, the hero panel, bands and the map are square-cut. Gently curved corners (8px) belong to buttons, the route control in the call bar, the skip link and the notice inside the tinted band. The status dot is a circle.

Controls have a 2px logo-blue border; dividers are 1px. Icons are Lucide line icons (phone, map pin, plus, menu, close) and always accompany a visible label or a labelled control.

### Named Rules
**The Square Cut Rule.** Images keep square corners and have no frame, border or shadow.

## Components

### Buttons
Large, plain and labelled with exactly what happens.
- **Shape:** gently curved (8px), 2px logo-blue border, at least 52px high, 10px 24px padding, icon at 1.1em with a 10px gap.
- **Main** (`.btn-main`): logo-blue fill with white text. It is the call action and shows the phone number itself.
- **Plain** (`.btn-plain`): white fill with logo-blue text. It is the route action.
- **Hover:** main darkens to logo-blue-dark in fill and border; plain fills with tint. Colours change over 150ms.
- **Focus:** 3px outline in logo blue with 3px offset, shared by everything focusable. The footer switches the outline to white.
- **Placement:** stacked at full width on phones, side by side from 640px.

### Links
Text links (`.text-link`) are bold logo blue with a 2px underline at 40% opacity that becomes solid on hover. Links that stand alone have a 44px minimum height. Footer links are white and underlined on hover.

### Navigation
The header is sticky, white and closed by one rule: at least 64px high on phones and 80px from 1024px.
- **Large screens:** logo, four text links (600, ink), and the phone number in logo blue. Hover and the current page are logo blue and underlined.
- **Phones:** a labelled "Menü" button opens a full-width list of 52px rows divided by rules. Escape closes it and returns focus to the button.
- **Page heroes:** a small breadcrumb stands above the heading.

### Status Line
A 10px dot, a bold ink phrase and the detail, for example "Jetzt geöffnet bis 12:00 Uhr". The dot is filled green when open and a hollow slate ring otherwise. Without JavaScript the line shows the regular hours. In heroes the address follows directly below.

### Folds
Questions and smaller services use native `<details>`, so the answers are in the static HTML. Each is a full-width row with a rule below, a bold label and a logo-blue plus that turns 45 degrees when open. Opening takes 250ms where the browser supports it.

### Notice
A white box with 8px corners and 20px padding inside the tinted band. It holds the one condition a visitor must know: "Bitte bringen Sie das Original mit". This is the only boxed content in the build.

### Phone Call Bar
Below 640px a white bar is fixed to the bottom edge with the call button and a compact route control. It slides in over 250ms (`cubic-bezier(0.2, 0.8, 0.2, 1)`) once the hero's own buttons leave the screen. While the shop is closed, a line above the buttons gives the next opening time and an e-mail link. Text, padding and icons carry `vw` caps so the bar stays small with large system fonts. The bar respects the safe area.

### Photographs
Photographs use `.photo` (full width, `object-fit: cover`, tint ground) with a responsive `srcSet`, intrinsic dimensions and a German description. Phone crops are 3:2, or 4:3 for the smaller service pair. Three service photographs link to their pages; the whole block is the target.

### Map
A light street map of Littau fills one half of the hours section, with a logo-blue pin edged in white. The "© swisstopo" credit in the lower right corner is mandatory. The whole map opens the location in Google Maps.

### Footer
An ink ground with white text: address and contact on the left, links on the right, small notes in white at 75% opacity. Extra bottom padding on phones keeps the call bar from covering it.

## Do's and Don'ts

### Do:
- **Do** keep the call button (#4a57a3 fill) and the route button (white, 2px #4a57a3 border) together wherever a hero ends.
- **Do** show the phone number itself on the call button.
- **Do** keep the "© swisstopo" credit visible on the map at every size.
- **Do** replace the Unsplash stand-ins in `src/lib/photos.ts` with the owner's photographs when they arrive, and update `src/assets/photos/QUELLEN.md`.
- **Do** put a `vw` cap on any new type size above the lead size (1.1875rem) and check it with a 200% system font.
- **Do** use rows with 1px #d3d8e8 rules for hours, durations, questions and services.
- **Do** switch off fold, plus and call bar motion under `prefers-reduced-motion`.

### Don't:
- **Don't** describe or caption the stand-in photographs as the shop, its staff or its work.
- **Don't** put services in card grids or give them icon tiles; use photographs with text links, or folds.
- **Don't** round, frame or shadow photographs and the map.
- **Don't** add a second tinted band to a page.
- **Don't** use Open Green (#1f8a57) for anything except the open status.
- **Don't** add decorative devices; colour and interest come from the photographs.

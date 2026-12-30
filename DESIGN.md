# Happy Little Trees: design and validation

This describes the game as built in stage 2 of 3. All of it is in `src/game`. The menus,
the readouts and the touch buttons belong to the platform kit (`src/platform`), which is read-only.

## Overview

A first-person day in a log cabin studio. The player stands at an easel in front of a big
window. A dab on the canvas is a direction from the painter's eye out through that window,
so whatever is dabbed grows in the valley at exactly that spot, and can be walked to.
The mood is warm, unhurried and hand-made: wood, wool, paint, low sun. Nothing on screen
warns or counts down, and nothing can fail.

### The day

A day is 351 or 465 seconds of daylight (`DAYS` in `src/game/index.ts`) plus nine seconds to hang the painting,
whatever the player does. What there is to do, and what each thing feeds:

| Do | What comes of it |
| --- | --- |
| Paint trees | They stand in the valley, and some drop acorns. |
| Give the squirrel an acorn | An animal comes to the valley: rabbits, a deer, bluebirds, ducks. |
| Plant an acorn (`garden.ts`, `plant` in `index.ts`) | A sapling at once and a tree in about two minutes, in the color on the brush. In view of the window it is on the canvas too. Grown, it drops acorns. |
| Paint wildflowers, pick them, grind the petals | Petal paint in their color, in the jar by the palette. Whatever is painted with it glows at dusk. |
| Paint clouds | A longer, fuller afternoon shower (`weather.ts`), which speeds planted trees and swells the flowers. |
| Paint a cabin and knock | Somebody is home, and leaves two acorns on the step. |
| Light the path lanterns | They light the way, and fireflies gather round them at dusk. |

The hours: lake mist in the morning, butterflies until late afternoon, a shower (snow in winter) after midday, a rainbow
behind it, geese in the golden hour, then stars, fireflies and lit windows. Five small aims a day come from `aims.ts`,
in three sets that rotate with the paintings made. A missed aim costs nothing and is never mentioned.

Reusable principles:

- One projection ties canvas and valley together (`canvasRay`, `groundThrough` and `toCanvas` in
  `src/game/place.ts`). Anything new that can be painted goes through `makeThing` in `things.ts`,
  then gets strokes in `painting.ts` and a shape in `grove.ts`.
- Every surface is lit, and has its own roughness and a generated texture with relief (`textures.ts`).
- Every hint may name a place, and that place gets a soft glint (`placeOf` in `index.ts`).
- Words come from the room: Bob's captions and one short suggestion at a time.

## Colors

Interface colors, set in `gameDefinition.theme` (`src/game/index.ts`) and as constants in `src/game/overlay.ts`:

| Role | Value | Where |
| --- | --- | --- |
| Accent: the brush in hand, the button chip, a met aim, the bar for the hour | `#f2b84b` | `theme.accent`, `ACCENT` |
| Text and icons on dark | `#fbf4e4` | `theme.ink`, `INK` |
| Text on the accent | `#2a1c12` | `theme.surface`, `overlay.ts` |
| Panel behind overlay text | `rgba(38, 26, 18, 0.72)` | `PANEL` |

Contrast, computed from these values: ink on the panel over pure white, the worst case, 6.1:1;
dark on accent 9.2:1.

World colors:

- `PIGMENTS` in `colour.ts`: the eight paints. `Load` mixes them as absorption, so blue and yellow make green.
- `LOOKS` in `colour.ts`: grass, shore, water and the natural colors of a clean brush, for summer, fall and winter.
- `HOURS` in `valley.ts`: sky, sun, fill and haze at six times of day. A new season or hour is a new row.

## Typography

The overlay uses the system sans stack at two sizes: 14px (600 for what the brush paints, 400 for
the paint on it and for the aims) and 16px at 600 for the prompt. Line height in a wrapped prompt is 21px, and a
prompt wraps at 380px or the free width, whichever is less. The kit sets the type of its own menus and
readouts. No font file is added by the game. Text is sentence case, in American spelling.

## Layout

`drawOverlay` reads `kit.hud.layout()` every frame and places everything inside `free`, with a margin of
20px on a wide view and 12px on a phone.

| Layout | Brush row and paint | Aims | Prompt |
| --- | --- | --- | --- |
| wide | top right | a card of words at top left from 900 wide; pictures at the easel, so the canvas stays clear, and below 900 | at the canvas: top center; elsewhere: below the crosshair |
| upright phone | top left, under the suggestion | pictures beside the brush row, or under the paint name when there is no room | at the canvas: under the brush row; elsewhere: below the crosshair |
| short (phone on its side) | top left | pictures at top right | at the canvas: top center; elsewhere: just below the crosshair |

The prompt moves down past anything it would meet, and is dropped if it then runs out of room. The camera widens from 62 to at most 82 degrees
on an upright view, so the canvas and the window both fit.

## Elevation & depth

Overlay panels are flat, with no border or shadow. Depth is in the world: one sun with shadows over the
cabin and near valley, a dark patch under every painted tree and cabin, haze with distance, and bloom
above low quality (`draw.ts`).

## Shapes

Panels have a 12px radius, the prompt 14px, the brush marker 8px and the button chip 7px. Icons are filled
silhouettes drawn on the canvas (`icon` in `overlay.ts`).

## Components

- **Brush row** (`overlay.ts`): six icons. The one in hand is marked by a filled tile as well as by color, and named below.
- **Aims** (`aimCard` and `aimTiles` in `overlay.ts`): a round for each aim, ticked when met. Aims that count show how far along they are. One just met lights its row, or says so in words under the pictures.
- **Hour** (`hourName` in `aims.ts`): the kit's meter carries the time of day as its name and fills as the sun goes over.
- **Planting ring** (`garden.ts`): shows where the acorn would go before the button is pressed.
- **Prompt** (`overlay.ts`): a chip with the button for the device in use, then what it does. It starts with a verb.
- **Spot** (`Spot` in `index.ts`): a thing the player can use: a place, a size, a reach, a label and an act. An empty label hides the prompt.
- **Caption** (`speak` and `maybe` in `index.ts`): Bob's lines from `words.ts`, through the kit's status line. `maybe` waits rather than talk over him.
- **Hand** (`hand.ts`): the held brush. It reaches for the canvas and shows the mixture on its tip.
- **Grove** (`grove.ts`): instanced shapes for one kind of painted thing, with the growing motion.

Reduced motion removes walking sway, dust, camera glides (a short fade instead) and the overshoot as things grow.

## Do's and don'ts

- Do place anything new on the overlay from `kit.hud.layout()`.
- Do make every new act forgiving: it always does something, and never takes anything away.
- Do keep the accent for what is in hand or can be pressed.
- Don't cover the canvas with words at the easel.
- Don't add a timer, a warning color or a locked thing.
- Don't draw more words over the canvas or the window. Let Bob say it.

## Validation

Stage 2 was checked on the production export from `npm run build`, served under a subpath in headless Chromium with
software WebGL. The kit's own frame loop was driven by a stepped clock and by key presses, so whole days could be played.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | passes, 23 source files clean |
| `npx tsc --noEmit` | passes |
| First day by keyboard: paint, plant twice, pick and grind petals, paint with them, feed, shower, rainbow, knock, four lanterns, end screen, play again | 15 of 15; all five aims met; no console errors |
| Second and third days' aims, winter snow, reduced motion, brush and easel buttons, pause | 12 of 12, no console errors |
| Length of a day | 360 seconds; one with a single dab and no other play is the same length and ends the same way. The long day is 474 seconds |
| Touch at 320x568, 390x844 and 844x390: paint, plant, a whole day to its end screen | works; 390 and 844 inspected at start of play, outside and at the end, 320 at the easel |
| Looks: noon, rain, rainbow, geese, stars, end screen in summer and fall at low quality; dusk and wildflowers at medium | screenshots inspected |
| Scene cost at dusk with ten things painted and two trees planted, medium quality | about 280,000 triangles, 143 draw calls |
| Time for one outdoor frame in software, this build against stage 1 | about 2.3 s for both |

One early medium-quality run washed out to white outdoors. It did not come back in later runs, and its cause was not
proven. A single very bright glint spread by the bloom pass fits what was seen, so `draw.ts` now limits how bright a pixel
can be before the glow. Later medium-quality shots were normal.

The design probe (`taste.mjs`) was run on a copy of the export with only the WebGL draw calls stubbed, because software
rendering is too slow for its screenshots. 14 of 16 checks pass. The two that do not are outside `src/game`:

- `chrome`: border and shadow together on the kit's menu panel (`src/platform/shell.css`).
- `share`: no favicon, description, og:title or og:image. These belong in `index.html`, which is protected.

### Better Interface review

| Domain | Coverage | Findings |
| --- | --- | --- |
| Accessibility | Checked: keyboard and touch paths, reduced motion | Aims are told apart by a tick as well as color, and the next step is always in the kit's text. The overlay canvas is not exposed to screen readers. |
| Layout | Checked at 320, 390, 480, 640, 844 and 960 wide | HIGH, fixed: the card of aims covered the canvas at the easel; pictures there now (`overlay.ts`, `atEasel`). MEDIUM, fixed: the note for a met aim covered the paint name at 390 (`overlay.ts`, `aimTiles`). |
| Writing | Checked | MEDIUM, fixed: result values too long for a phone on its side (`index.ts`, `finish`). |
| Typography | Checked | No finding. Two overlay sizes, as before. |
| Colors | Same tokens and pairs as stage 1 | No finding. Text over the moving scene without a panel is the kit's, and was not measured. |
| UI | Checked | LOW, fixed: butterflies too large beside the flowers (`visitors.ts`). |

### Not checked

- Frame rate on a real graphics card, so 30 frames a second is not confirmed.
- Sound by ear, including the new rain, planting, grinding and aim sounds.
- A controller and a captured mouse were tested in stage 1 and not again; their code did not change.
- Butterflies were seen in one medium-quality shot, before they were made smaller.
- Real phones, Safari, Firefox and screen readers.

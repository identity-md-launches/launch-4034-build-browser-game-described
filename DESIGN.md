# Happy Little Trees: design and validation

This describes the game as built in stage 1 of 3. All of it is in `src/game`. The menus,
the readouts and the touch buttons belong to the platform kit (`src/platform`), which is read-only.

## Overview

A first-person day in a log cabin studio. The player stands at an easel in front of a big
window. A dab on the canvas is a direction from the painter's eye out through that window,
so whatever is dabbed grows in the valley at exactly that spot, and can be walked to.
The mood is warm, unhurried and hand-made: wood, wool, paint, low sun. Nothing on screen
scores, warns or counts down in red, and nothing can fail.

Reusable principles:

- One projection ties canvas and valley together (`canvasRay`, `groundThrough` and `toCanvas` in
  `src/game/place.ts`). Anything new that can be painted goes through `makeThing` in `things.ts`,
  then gets strokes in `painting.ts` and a shape in `grove.ts`.
- Every surface is lit, and has its own roughness and a generated texture with relief (`textures.ts`).
- Words come from the room: Bob's captions and one short suggestion at a time.

## Colors

Interface colors, set in `gameDefinition.theme` (`src/game/index.ts`) and as constants in `src/game/overlay.ts`:

| Role | Value | Where |
| --- | --- | --- |
| Accent: the brush in hand, the button chip, the daylight bar | `#f2b84b` | `theme.accent`, `ACCENT` |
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
the paint on it) and 16px at 600 for the prompt. Line height in a wrapped prompt is 21px, and a
prompt wraps at 380px or the free width, whichever is less. The kit sets the type of its own menus and
readouts. No font file is added by the game. Text is sentence case, in American spelling.

## Layout

`drawOverlay` reads `kit.hud.layout()` every frame and places everything inside `free`, with a margin of
20px on a wide view and 12px on a phone.

| Layout | Brush row and paint | Prompt |
| --- | --- | --- |
| wide | top right | at the canvas: top center; elsewhere: below the crosshair |
| upright phone | top left, under the suggestion | at the canvas: under the brush row; elsewhere: below the crosshair |
| short (phone on its side) | top left | at the canvas: top center; elsewhere: just below the crosshair |

The prompt is dropped if it would meet the brush row. The camera widens from 62 to at most 82 degrees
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
- Don't add a timer, a warning color or a locked thing.
- Don't draw more words over the canvas or the window. Let Bob say it.

## Validation

Checked on the production export from `npm run build`, served under a subpath in headless Chromium
with software WebGL. A stepped clock ran the kit's own frame loop, so whole days could be played.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | passes, 19 source files clean |
| `npx tsc --noEmit` | passes |
| A 3 minute day by keyboard: easel, 19 dabs of all six kinds, mixing, washing, picking a brush, acorns, squirrel, walk outside, lake shore, sunset, end screen, play again | 13 of 13, no console errors |
| Mouse, controller, hold and sweep, restart, a player who does nothing, the evening lamp; low quality and reduced motion | 8 of 8, no console errors |
| Touch: buttons, stick and look drag at 390x844 and 844x390; title and controls at 320x568 | works; screenshots inspected, nothing overlaps |
| Seasons, times of day, wall and end screen | screenshots inspected at 960x540, and at 1280x720 for the title and easel |
| Scene cost with 21 things painted | about 300,000 triangles and 140 draw calls |

The design probe (`taste.mjs`) timed out on the real export, because software rendering is too slow for its
screenshots. It was run on a copy with only the WebGL draw calls stubbed, which leaves the page itself the same.
The first run found the season choice cut by 21px at 320 wide; the shorter label "Fall" in `src/game/index.ts` fixed it.
On the final build 14 of 16 checks pass. The two that do not:

- `chrome`: border and shadow together on the kit's menu panel (`src/platform/shell.css`). Not the game's to change.
- `share`: no favicon, description, og:title or og:image. These belong in `index.html`, which is protected.

### Better Interface review

| Domain | Coverage | Findings |
| --- | --- | --- |
| Accessibility | Checked: keyboard, controller and touch paths, reduced motion, captions as status text | Selection is shown by shape as well as color. Text drawn on the overlay canvas is not exposed to screen readers. |
| Layout | Checked at 320, 390, 844, 960 and 1280 wide | HIGH, fixed: with four actions the kit's buttons covered Bob's captions on a phone. Now three (`index.ts`, `actions`). |
| Writing | Checked | LOW, fixed: mixed British and American spelling. |
| Typography | Checked | No finding left. |
| Colors | Computed for overlay pairs | No finding left. Text over the moving scene without a panel is the kit's, and was not measured. |
| UI | Checked | MEDIUM, fixed: the prompt covered the canvas being painted; it now moves above it. |

### Not checked

- Frame rate on a real graphics card. Only software rendering was available, so 30 frames a second is not confirmed.
- Sound by ear. The output level was measured and is not silent; the balance needs a listener.
- Real phones, real controllers, Safari and Firefox, and a screen reader.

# Happy Little Trees: design and validation

This describes the finished game, after stage 3 of 3. All of it is in `src/game`. The menus,
the readouts and the touch buttons belong to the platform kit (`src/platform`), which is read-only.

To see the built game: `npm install`, `npm run build`, then `npx vite preview` and open the address it prints.
`npm run dev` runs it from source. The addresses inside `dist/` are relative, so it also works from a subfolder.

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
in three sets that rotate with the paintings made. A missed aim costs nothing and is never mentioned. While the rainbow is asked for and not yet seen it stays
until the golden hour (`linger` in `weather.ts`), and sparks show which way to look. A winter day asks for something else, as snow leaves none.

Nothing painted ever gives up its place in the valley: when a batch of shapes is full, `grove.ts` starts another.

### The paintings on the wall

`album.ts` keeps the last four in the kit's saved values, 360 letters each. Up to fifty-one things are kept one by one (kind, place, seed, color,
petal paint, planted or not) and painted again just as they were. A fuller canvas is kept as a 27 by 18 picture in sixteen colors, and
`Painting.show` lays it down in broad strokes. Paintings saved by the first version still open.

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
- Warm light is kept for what people make: the fire, the lanterns, lit windows and the lamp over the painting.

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
| wide | top right | a card of words at top left; pictures at the easel once something is painted, so the canvas stays clear | at the canvas: top center; elsewhere: below the crosshair |
| upright phone | top left, under the suggestion | under the paint name, including at the easel; short labels in two columns when the space above the painting is shallow | at the canvas: just under the aims, or in the kit's objective slot when there is less room; elsewhere: below the crosshair |
| short (phone on its side) | top left | the same card at top right, with shorter labels when the full card would reach the canvas | at the canvas: between the brush and aim cards; elsewhere: just below the crosshair |

The full mobile card uses 21px rows. The two-column card uses 18px rows, and the brush swatch and labels above it use a 36px panel.
Away from the easel, the prompt moves down past panels and goes just above the crosshair when there is room.
On touch, the prompt skips the button name when space is tight. The touch button has its own label.
While the painting is hung the overlay is empty. The camera widens from 62 to at most 82 degrees
on an upright view, and the easel shortcut stops 0.35 m further back there (`easelZ`). Turning upright
from the settled landscape shortcut pose adjusts the distance once. The player keeps control of movement and look.

The kit's title and end panels stand in the middle of an upright view and leave a strip above. `viewAngle` moves the lens up, without tilting it, so that strip holds
the easel and the valley on the title screen and the hung painting in the evening. Wide views keep the panel on the left and the room on the right.

## Elevation & depth

Overlay panels are flat, with no border or shadow. Depth is in the world:

- One sun with soft shadows over the cabin and near valley. The shadow map is redrawn every other frame (`valley.ts`).
- A dark patch under every painted tree and cabin, and under the furniture (`cabin.ts`).
- Haze with distance, lake mist in the morning, and shafts of light through the window when the sun is low (`beams` in `cabin.ts`).
- One room made in code that everything reflects (`surroundings` in `draw.ts`).
- Bloom, a limit on glints and slightly darker corners, in one chain of passes (`createDraw` in `draw.ts`).

What each quality setting draws:

| | Low | Medium | High |
| --- | --- | --- | --- |
| Shadows | none; the dark patches stay | 1024 map | 2048 map |
| Bloom and darker corners | none | yes, 2 samples | yes, 4 samples |
| Tufts of grass | 1,500 | 3,400 | 5,400 |
| Raindrops or snowflakes | 260 | 520 | 820 |

The setting can be changed in the middle of a day. Bloom, its samples and shadows follow at once; counts and the shadow map keep the size they were first made at.
The buffers for bloom are exactly the size of the drawing buffer (`draw.ts`).

## Materials

Every surface is a lit material with a texture and relief made in code (`textures.ts`): peeled pine with knots for the logs,
pale chinking between them, sawn boards on floor and ceiling, shingles, river stone, wool, canvas, fur and grass. `boxMap` in `util.ts` lays a texture
on a shape by the way each face points, so logs and rocks do not stretch. The lake, grass, leaves, clouds and mountains add
a little shader work to the same lit material. Only the sky, flames and window light are drawn by shaders of their own.

## Motion and effects

Every act answers with movement, light and sound.

| Event | What is seen | What is heard |
| --- | --- | --- |
| Dab | flecks of paint, a glow where the thing grows, the thing springing up | bristles on canvas, a rising note |
| Load, wash, mix | the brush tip changes color, drops fly from the wash can (fewer, and clear, from a clean brush) | a palette knife, water |
| Take an acorn from the bowl | a reaching hand and six warm motes above the rim, or three with Reduce motion | a pickup sound |
| Pick or grind petals, plant, light a lantern | sparks or flecks in that color | a sound for each |
| Going to the easel | a short glide | a soft sweep (`glide`) |
| Shower | overcast sky, drops, splashes on the lake and ground | rain on the roof indoors, drips from the eaves |
| Sunset | the painting is carried to the wall, a ring of sparks, the picture lamp lights | `hung` |

Always moving: Bob (he paints and blinks), the squirrel, visiting animals, grass, leaves, clouds, lake, fire, chimney smoke,
and leaves falling in the fall. `glow.ts` draws every particle: `glow` for light, `smoke` for smoke, `bits` for leaves, raindrop splashes and paint.

## Sound

All of it is made in `sound.ts` with `kit.audio` and goes to `kit.audio.out` through one limiter: a slow plucked guitar with a bass note
to each bar, wind, birds by day, crickets, frogs and an owl later, the lake, the fire, rain, and chimes on the porch. The fire, birds, crickets and guitar
have a place from left to right, and the fire's follows the way the player faces. What is heard changes with the hour, the weather and whether the player is indoors.

## Shapes

Panels have a 12px radius, the prompt 14px, the brush marker 8px and the button chip 7px. Icons are filled
silhouettes drawn on the canvas (`icon` in `overlay.ts`).

## Components

- **Brush row** (`overlay.ts`): six icons. The one in hand is marked by a filled tile as well as by color, and named below.
- **Aims** (`aimCard` and `aimTiles` in `overlay.ts`): a round or picture beside each label, ticked when met. Aims that count show progress, including the target beside abbreviated labels. A completed row briefly lights up. The wide easel's icon strip shows a completion message beneath it.
- **Hour** (`hourName` in `aims.ts`): the kit's meter carries the time of day as its name and fills as the sun goes over.
- **Planting ring** (`garden.ts`): shows where the acorn would go before the button is pressed.
- **Prompt** (`overlay.ts`): a chip with the button for the device in use, then what it does. It starts with a verb.
- **Spot** (`Spot` in `index.ts`): a thing the player can use: a place, a size, a reach, a label and an act. An empty label hides the prompt.
- **Caption** (`speak` and `maybe` in `index.ts`): Bob's lines from `words.ts`, through the kit's status line. `maybe` waits rather than talk over him.
- **Hand** (`hand.ts`): the held brush. It reaches for the canvas and shows the mixture on its tip.
- **Grove** (`grove.ts`): instanced shapes for one kind of painted thing, with the growing motion.

- **Trees** (`grove.ts`): crowns are leaf cards on a branching trunk; `solids()` keeps the player out of crowns that hang at head height.

Reduced motion removes walking sway, dust, camera glides (a short fade instead), the drift of the title and evening views and the overshoot as things grow.

## Do's and don'ts

- Do place anything new on the overlay from `kit.hud.layout()`.
- Do make every new act forgiving: it always does something, and never takes anything away.
- Do keep the accent for what is in hand or can be pressed.
- Don't cover the canvas with words at the easel.
- Don't add a timer, a warning color or a locked thing.
- Don't draw more words over the canvas or the window. Let Bob say it.

## Validation

Checked on the production export from `npm run build`, in headless Chromium with software WebGL, inside a host page like the publisher's.
The kit's own frame loop was driven by a stepped clock, so whole days could be played.

### Reopened review

Reproduced all three reports on the previous export and checked the revision in Chromium at a local
`/preview/` subpath. The 390px title showed the studio, the game name and Play in the first viewport.

| Better Interface domain | Evidence and result |
| --- | --- |
| Accessibility | Touch showed all five optional labels and the heading before and after the Easel shortcut at 390×844, 844×390 and 320×568 (`src/game/overlay.ts:277`). The compact card shows a tick as well as a highlight for completion. The pickup emitted three motes with Reduce motion as selected in Settings. The title's keyboard focus ring was visible. |
| Layout | The prompt started at y=300 at 390×844. At 844×390 it fit between the brush and aim panels, and at 320×568 it moved to the existing objective slot. Canvas text bounds and kit control bounds were checked against one another, with rendered screenshots at all three sizes and at 1280×720. On rotation to 390×844, the projected bottom canvas corners moved from x=−19.61 and x=409.61 to x=21.85 and x=368.15. A look away before rotation preserved the player's position (`src/game/index.ts:546`). |
| Writing | The short aims retain the optional heading, begin with a verb and show the target on counting rows. The objective-slot prompt names the selected brush's subject. |
| Typography | Measured the existing 14px card text and 16px prompt in Chromium. The columns size to their labels. Rechecked the later aim lists, including a winter substitution, at 320×568 and 844×390. |
| Colors | The row highlight now peaks at 16% accent opacity. Compositing the declared panel and highlight on white gives a worst-case text contrast of 4.82:1. The moving backdrop was visually inspected in the recorded views. |
| UI | Pressing F by the bowl raised the acorn count from 0 to 1 with six warm motes in each of the first two 50ms frames. The previous export raised the count with zero local motes (`src/game/index.ts:434`). The existing reach and pickup sound still run on success. |

`npm run build` passed the publisher's check on 24 files and produced the static export. `tsc --noEmit` passed.
The shipped module is byte-for-byte the built module. Its relative URL uses the tracked asset name
with the current Vite hash as a query so the export is included without an ignore rule change.
The pinned `taste.mjs` passed 14 of 16 checks with the browser's WebGL draw calls stubbed for the probe.
The two remaining checks concern the kit's title panel styling and the template HTML's missing share metadata.
Gameplay screenshots used real WebGL drawing.

Stepped the six-minute day from Play through the sunset results with a keyboard, emulated touch and
a simulated gamepad. Each run took the Easel shortcut, painted a fir and ended with the painting on
the wall. A full pocket stopped both the acorn count and the burst. Chromium reported no page
errors or failed resources in the packaged export checks, and requested only its local files.

WebKit could not launch because the host lacked browser libraries. The revision review used emulated touch and
software WebGL. Physical device behavior, laptop frame rate, native zoom and screen-reader output were outside those checks.

### Prior revision

Each reported defect was reproduced on the earlier build first, then checked on the new one.

| Check | Before | Now |
| --- | --- | --- |
| `npm run build` (publisher's source check, then Vite) and `npx tsc --noEmit` | pass | pass, 24 source files clean |
| Upright title, 390x844 | logs and rug; no easel | easel, canvas and valley above the panel; Play on the first screen |
| Bloom buffers, 390x844 at 2x, drawing buffer 780x1688 | 1560x3376 | 780x1688 |
| Samples asked for, High then Medium in the middle of a day | stays 4 | 4, then 2 |
| 15th cabin | 14 stand; the first is replaced | 15 stand; the first has not moved |
| Past the old limit in every other kind (93 firs, 83 leafy trees, 33 clouds, 19 mountains, 73 flowers) | not run | all stand |
| Aims in words before painting, 390x844, 844x390, 360x640, 667x375 | pictures only (two larger sizes run) | five labels, with "Today, if you like" |
| Easel shortcut, 390x844 | canvas cut at both sides | whole canvas, about 22 px clear at each side |
| One planted tree, no dabs, to sunset | "A quiet day by the window", Open sky | "Your painting is on the wall", 1 subject |
| End screen with reduced motion, six readings of the camera | x moves 2.169 to 2.209 | x stays 2.220 |
| Clean brush in the wash can | 0 drops | 7 drops |
| Rainbow, at the easel until 0.8 of the day | not run | still there; looking up meets the aim |
| Buffer of fallen acorns, 60 frames | written every frame by the code; not run | written only while one is growing (17), then left alone |
| Painting of 12 things, next day | not run | the same picture in the frame |
| Painting of 70 and more things | newest 69 only | the whole canvas as a small picture; the cabin and peaks can be made out |
| Saving and reading a painting, old saves included | not run | 8 of 8 |
| Console errors in these runs | none | none, apart from the browser's note that sound waits for a click |

### Earlier in stage 3

| Check | Result |
| --- | --- |
| Summer day by keyboard with every activity, end, play again, pause, resume | 16 of 16; all five aims met |
| Mouse, controller and touch paths | 5 of 5, 6 of 6, works |
| A long fall day doing nothing, reduced motion | ends kindly at 474 seconds |
| Scene at dusk with 25 things painted, medium | 345,561 triangles, 160 draw calls; 142 lit meshes, all textured |
| Sound beds, measured from an offline recording | -22 to -29 dB average, peaks no higher than -8 dB |
| Requests | only the game's own files |

The design probe (`taste.mjs`) was run on a copy of the export with the WebGL draw calls stubbed and its frame loop slowed, because software
rendering is too slow for its screenshots. 14 of 16 checks pass. The two that do not are in files the brief protects:

- `chrome`: border and shadow together on the kit's menu panel (`src/platform/shell.css`).
- `share`: no favicon, description, og:title or og:image. These belong in `index.html`.

### Prior Better Interface review

| Domain | Coverage | Findings |
| --- | --- | --- |
| Accessibility | Checked: touch, reduced motion, contrast on the title screen (probe) | HIGH: the prior revision restored written aims in the morning room on taller phones. LOW, fixed: the evening view drifted with reduced motion (`src/game/index.ts:705`). Aims are told apart by a tick as well as color. The current revision covers the easel and short upright phones. The overlay canvas is outside screen-reader coverage. |
| Layout | Checked at 320x568, 360x640, 390x844, 667x375, 844x390, 768x900 and 1280x720 | HIGH, fixed: the upright title and end panels hid the easel and the painting (`src/game/index.ts:515`). MEDIUM, fixed: the easel shortcut cut the canvas at 390 wide (`src/game/index.ts:536`). HIGH, fixed: the brushes and a stale prompt stayed over the painting as it was hung (`src/game/overlay.ts:188`, `src/game/index.ts:857`). MEDIUM, fixed: the prompt covered the crosshair on very small phones (`src/game/overlay.ts:293`). LOW, open: at 320 wide a two-line prompt at the palette still touches the crosshair, as there is no room above it. |
| Writing | Checked: title, tagline, briefing, prompts, captions, results | LOW, fixed: the briefing now says what to do, what comes of it and how it ends (`src/game/index.ts:1082`). MEDIUM, fixed: the end screen called a planted painting open sky (`src/game/index.ts:740`). |
| Typography | Checked | No finding. Two overlay sizes, as before. |
| Colors | Same tokens and pairs as stage 1 | No finding. Text over the moving scene without a panel is the kit's, and was not measured. |
| UI | Checked | MEDIUM, fixed: at sunset the view flew through the wall if the player was outside; it fades now (`src/game/index.ts:858`). MEDIUM, fixed: tree crowns could fill the view (`src/game/grove.ts:495`). HIGH, fixed: a full grove replaced its oldest painted thing (`src/game/grove.ts:37`). |

### Prior validation limitations

- Frame rate on a real graphics card, so 30 frames a second at 1280x720 is not confirmed. A day with several hundred leafy trees draws more than before, as none is taken away; trees after the first eighty use a plainer crown to keep that down.
- Two-sample buffers in effect: the software renderer rounds them up to four. What the game asks for was checked.
- Sound by ear. It was measured, not heard.
- Real phones, Safari, Firefox and screen readers.
- The kit's own season control runs slightly past its panel at 320 wide (`src/platform/shell.css`); it was left alone.

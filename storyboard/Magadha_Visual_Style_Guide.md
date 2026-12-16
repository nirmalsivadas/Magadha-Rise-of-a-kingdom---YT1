# Magadha Short — Visual Style Guide

**Purpose:** Shared art direction for storyboard approval and later production. Direction only; no image or scene is generated here.

## Overall art direction

Cinematic low-poly historical documentary: tactile terrain, restrained human scale, carefully composed vertical frames, and polished map/infographic overlays. Low-poly form is an intentional visual simplification, not evidence of exact appearance. The user references guide atmosphere, map relief, forest depth and dramatic composition; do not reproduce a reference image literally.

Move between broad geographic context and close environmental details, then use clean graphics for political changes. Favor readable evidence and clear caveats over invented spectacle. Avoid fantasy palaces, heroic portraits, unsupported flags, ornate battle elephants, and definitive-looking walls.

## Lighting and atmosphere

- **Fields and river plain:** warm daylight, light haze and soft directional shadows; readable greens and blue water.
- **Forest:** cooler layered shade with warm rim light; retain phone-size subject clarity.
- **Rajagriha basin:** gentle dawn or neutral low-angle light. Hills define the valley; avoid ominous fortress lighting.
- **Maps:** warm parchment, subtle relief shadow, crisp high-contrast labels. Avoid grunge that reduces legibility.
- No night scenes are needed by this narration. Use the Make 3D Video skill's soft sun and hemisphere fill rather than complex multi-light setups.

## Colour palette

| Use | Colour |
|---|---|
| Map surface | warm ivory #E8D8B5 |
| Main ink | charcoal navy #25313A |
| Ganga / tributaries | muted blue #4F91A0 |
| Fertile plain | rice green #758B5B |
| Forest | deep leaf #355B48 |
| Relief / soil | ochre brown #A77B50 |
| Magadha focus | antique gold #D6AE5A |
| Iron access | slate #555B5D |
| Qualification accent | muted coral #C97461 |

Keep river and forest hues consistent. Gold marks Magadha's focus, not a historical royal color. Do not assign invented flag colors to the polities. Use coral sparingly for caveats, not as a danger/alarm signal.

## Terrain and environment design

Build around four reusable sets: (1) shallow parchment relief map; (2) Ganga plain and patchwork fields; (3) layered forest edge; (4) Rajagriha basin ringed by hills. A fifth neutral map/leadership graphic can be made from the same map-table base.

Use primitives supported by the installed renderer: planes, boxes, cylinders, faceted spheres, trees and mountains. Favor silhouette and shape over texture. Leave negative space for captions. Detailed skyline and court interiors are unnecessary; geography is better supported by the evidence.

Rajagriha's hill setting is clear. If a fortification appears, make it a faint broken/dotted schematic line and label “fortification chronology debated.” Never attribute the surviving Cyclopean wall to a named king as settled fact.

## Character design principles

- No real-person likeness or definitive ruler portrait. Use map nodes or small, faceless low-poly silhouettes.
- Keep any clothing simple, neutral and explicitly interpretive; do not imply specific costume, jewelry, crown, armor or weapon details without evidence.
- Avoid a modern-looking recurring guide character. Continuity should come from map colors, caption typography, camera language and reused sets.
- Show elephants in a forest context without armor/howdah embellishment or heroic battle posing.

## Map and infographic design

Use two map scales: subcontinental locator, then eastern Ganga/Magadha. Region washes are translucent and approximate; do not equate ancient territory with modern Bihar boundaries. Add “schematic / approximate” where a map could otherwise look authoritative.

The sixteen are a textual list, not a definitive simultaneous census; opening graphics may label selected polities only. Vajji must always be a linked collective/confederacy, never a single king's realm. Show Bimbisara's Kosala alliance as a diplomatic connector and Anga as a broad eastward expansion in literary accounts. For iron, use a regional access cue, not a mine point inside Magadha. Keep grain surplus as an unnumbered explanatory chain; no invented taxes, army counts, distances or dates.

## Typography and captions

Use one documentary serif for spoken captions and a clean sans serif for map labels. Keep captions verbatim, with balanced line breaks, no more than two lines. Voice tags are not spoken and must not appear as captions. Use a restrained shadow or dark translucent backing for contrast.

Place captions above Shorts interface overlays and outside the lower map-label area. Keep labels away from the top corners and lower caption band. Small explanatory labels should be short: “approximate core,” “literary tradition,” “role debated,” “fortification chronology debated.” Avoid year counters because the script supplies no dates; hide HUD when it would clutter a map.

## Camera and animation principles

Open with a descending map reveal. Alternate wide terrain, close resource details and diagram shots. Favor slow dolly, lateral drift and controlled map tilts; avoid fast spins, shaky movement and constant motion. Animate one information change per beat: label, route, field patch, symbol, connection or map scale. Use match transitions such as river-to-map line, leaf wipe, route-to-expansion arrow and a returning opening composition at the end.

Reuse set builders and change camera, overlay and one main animated element per return. Scene updates must be deterministic from shot time for still-render compatibility; avoid accumulated state and unseeded randomness.

## Visual continuity rules

1. Magadha focus is always antique gold.
2. Rivers stay muted blue; fields and forest greens remain distinct.
3. Approximate boundaries remain dashed or translucent.
4. Vajji stays a linked collective.
5. Rajagriha remains a hill basin; wall treatment is qualified.
6. Pataliputra is later than early-capital Rajagriha.
7. Rulers stay symbolic, small and non-portrait-like.
8. The same icon family and typography serve all maps.
9. Warm light signals discovery, not glorification of conquest.
10. Reuse the opening map framing for the ending, transformed by the larger Mauryan sphere.

## Renderer fit and implementation challenges

The skill supports Three.js low-poly geometry, reusable outdoor sets, labels, cards, caption/HUD overlays and deterministic camera/shot updates. This guide stays within those capabilities.

- **Vertical composition:** examples are mostly landscape. Later previews must explicitly render at 1080×1920 and be framed for that aspect ratio.
- **Map density:** sixteen labels will crowd a phone screen; show selected named polities in the hook, then use close regional maps.
- **Captions and labels:** qualification tags must not collide with captions or Shorts UI-safe zones.
- **Historical reconstruction:** costumes, walls, ironworking and battle particulars exceed secure evidence; use diagrams and restrained silhouettes.
- **Timing:** the shot timings are pause/word-count estimates; preview review should adjust cuts to actual speech without changing audio.
- **Assets:** original geometry and graphic overlays are sufficient; no paid services or new dependencies are needed by this plan.

**Approval boundary:** These documents plan the production only. No images, characters, 3D scenes, animation code or videos were created.


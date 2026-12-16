# Magadha Short — Full Production Blueprint

**Video:** “The Rise of Magadha: Why Did One Kingdom Win?”  
**Planning status:** Proposed production plan; no production scene or full video rendered by this blueprint.  
**Source of truth:** The approved 28-shot storyboard, exact narration script and original ElevenLabs audio.

## Production basis and implementation plan

- **Master:** 1080 × 1920, vertical 9:16, 30 fps. `ffprobe` reports the supplied mono MP3 at 44.1 kHz and **108.120812 s**. The storyboard’s shot boundaries below are the current pause/word-count estimates, not word-level timestamps. During implementation, use the original audio as timing truth and nudge boundaries to natural pauses without changing its content or file.
- **Frame alignment:** Quantize cumulative cut boundaries to the nearest 30 fps frame, then derive each shot’s frame count from adjacent cumulative boundaries. The audio duration corresponds to about 3243.624 frames; the nearest video endpoint is 3244 frames (108.133 s), roughly 12.5 ms longer. Hold the final image across that tiny frame/audio difference rather than trimming speech.
- **Renderer:** Installed Make 3D Video renderer (`studio/render.js`), Three.js 0.160.0, Playwright 1.66.0, Playwright-managed Chromium and FFmpeg. It accepts `--size 1080x1920 --fps 30`, renders `shots.js` shot-by-shot, and muxes the supplied audio via `--audio`. It supports deterministic `update(t,k)`, camera dolly, low-poly Three.js geometry, sprites/labels, cards and captions. A full edit should live in a *new* production folder under `project files`; do not point its stills workflow at any existing preview folder.
- **Editing language:** No full-frame cross-dissolve is built into the renderer’s normal shot concatenation. Use motivated match cuts, composition matches and animated scene elements at each cut. If an actual dissolve is later desired, it would be an edit-stage decision after approval.
- **Reusable set builders:** `MAP` = parchment map board, river lines, approximate region washes, node/arrow toolkit; `PLAIN` = agricultural low-poly terrain, parcels, rows, curved channels, trees and hills; `FOREST` = layered trees, path and elephant silhouette; `RAJ` = basin terrain, generic settlement masses and paths; `INFO` = reusable grain/resource/leadership cards and node diagrams. Recreate a set per shot through shared builder functions; the renderer disposes each shot’s scene after rendering, so live Three.js objects cannot be shared between registered shots.
- **Visual continuity:** Serif titles (Georgia-like), clean sans-serif labels, verbatim two-line captions with dark translucent backing, mobile-safe clear areas. Charcoal #25313A, parchment #E8D8B5, river blue #4F91A0, field green #758B5B, forest green #355B48, soil ochre #A77B50, Magadha antique gold #D6AE5A; gold is a visual focus, not a claimed ancient royal color. Hide the HUD. Put labels outside Shorts UI/caption zones.
- **Approved references:** The v2 opening map and v3 Ganga still guide their respective treatments. The separate Rajagriha and final-map reference images mentioned by the user have not yet been supplied in this project, so those two compositions remain provisional until they arrive. Treat all references as inspiration, not evidence or templates to copy.

## Shot-by-shot plan

Caption text in every item is the spoken narration, verbatim and without ElevenLabs delivery tags. Separate labels/qualifiers are editorial overlays, not added narration. Cue labels/graphics on the matching spoken phrase; word-level trigger times remain unmeasured until a waveform/transcript alignment pass.

### 01 — The sixteen · 00:00.00–00:05.00
**Narration/caption:** “Imagine a time when ancient India was divided into sixteen powerful Mahajanapadas.”  
**Scene/geometry:** `MAP`: parchment relief board, shallow Himalayan/river-plain relief, sixteen small subdued markers; show only a few readable labels while the marker field implies the textual list. No flags or character.  
**Camera/light:** Begin nearly overhead at (0, 0, 11), aim at map centre; descend and pitch to a shallow oblique over five seconds. Warm key grazing from upper left, soft fill, subtle paper shadow.  
**Text/transition:** “SIXTEEN MAHAJANAPADAS”; small “textual list · approximate geography.” End on the Ganga as a broad blue curve; match-cut that curve into shot 02’s map line.  
**Reuse/accuracy:** First use of `MAP`, reused in 02–06, 09, 14, 16–23, 27–28. Do not depict the textual list as a definitive census or draw exact ancient borders.

### 02 — Rivals · 00:05.00–00:09.80
**Narration/caption:** “Kosala, Avanti, Vatsa and Vajji were all competing for power.”  
**Scene/geometry:** Same map; four translucent regional washes and four clear labels. Vajji is several linked nodes, while the others remain broad washes.  
**Camera/light:** Lateral move east-to-west at low oblique over the board; warm map light and restrained relief shadows.  
**Text/transition:** “KOSALA · AVANTI · VATSA · VAJJI”; “Vajji: confederacy.” The Vajji node links draw as the map folds/zooms east toward Magadha.  
**Reuse/accuracy:** Reuse `MAP`. Locations/boundaries approximate; Vajji is a confederacy, not a single monarch’s territory.

### 03 — Gradual rise · 00:09.80–00:13.74
**Narration/caption:** “But eventually, one kingdom rose above the rest.”  
**Scene/geometry:** Regional washes dim subtly; Magadha’s approximate gold focus gains opacity over several beats. Avoid a victory stamp or abrupt border expansion.  
**Camera/light:** Slow push toward east-central Ganga plain; use a modest warm highlight and stable shadows.  
**Text/transition:** “A GRADUAL RISE.” The gold wash expands to fill the frame and becomes shot 04’s localized map focus.  
**Reuse/accuracy:** `MAP`; the rise is cumulative and not attributed to one decisive battle.

### 04 — Magadha named · 00:13.74–00:15.94
**Narration/caption:** “That kingdom was Magadha.”  
**Scene/geometry:** Focus the approximate Magadha core on the regional map; faint river and neighbor references remain visible.  
**Camera/light:** Short, controlled push to the gold focus, map surface warmly lit.  
**Text/transition:** “MAGADHA · approximate core.” Gold point becomes a raised contour/terrain edge for shot 05.  
**Reuse/accuracy:** `MAP`; no precise border or modern-state equivalence.

### 05 — Why? · 00:15.94–00:17.81
**Narration/caption:** “But why Magadha?”  
**Scene/geometry:** Gold MAGADHA lettering lifts a few units above the map board; shadow falls across a terrain relief mesh beginning to emerge.  
**Camera/light:** Push closer at a shallow angle; warm edge light, no dramatic fortress mood.  
**Text/transition:** “WHY MAGADHA?” The shadow resolves into three simple infographic tokens in shot 06.  
**Reuse/accuracy:** Reuse `MAP` plus `INFO`; shallow lettering is a graphic metaphor, not an artifact.

### 06 — Three factors · 00:17.81–00:20.43
**Narration/caption:** “What made it so powerful?”  
**Scene/geometry:** Three tokens—contour, grain and neutral ruler/node—arrange above the map; each is a clean graphic, not an archaeological object.  
**Camera/light:** Near-overhead, gentle orbit/settle; consistent soft warm map lighting.  
**Text/transition:** “GEOGRAPHY · RESOURCES · RULERS.” Tokens separate toward the landscape/map features that open shot 07.  
**Reuse/accuracy:** `MAP` + `INFO`; this is an interpretive framework, not a sourced ancient formula.

### 07 — Geography · 00:20.43–00:26.49
**Narration/caption:** “Magadha had something its rivals couldn't easily match: a combination of geography,”  
**Scene/geometry:** A map-table edge transforms into a small 3D relief with open Ganga plain, forest band and Rajagriha hill basin. Rivers and terrain labels are 2D overlays.  
**Camera/light:** Elevated glide from plain toward low hills; warm daylight, haze in distance, readable soft shadows.  
**Text/transition:** “GEOGRAPHY · schematic terrain.” River curve leads to the field-level Ganga landscape in shot 10; a forest canopy shape can bridge shot 08.  
**Reuse/accuracy:** Reuse terrain components from `PLAIN`, `FOREST`, `RAJ`; Rajagriha is not shown on the Ganga bank. Terrain/ancient river courses schematic.

### 08 — Resources and leadership · 00:26.49–00:28.58
**Narration/caption:** “natural resources and ambitious rulers.”  
**Scene/geometry:** Grain, leaf/canopy and slate-rock symbols settle around a neutral map node; a tiny faceless silhouette may suggest leadership without a portrait.  
**Camera/light:** Three-quarter map view, short lateral move; soft golden key, charcoal text, uncluttered backdrop.  
**Text/transition:** “RESOURCES · POLITICAL LEADERSHIP.” Icons re-form into the locator-map focus for shot 09.  
**Reuse/accuracy:** `INFO` over `MAP`; no crowns, costume, emblem, mine or historically specific tool inferred.

### 09 — Location · 00:28.58–00:31.25
**Narration/caption:** “Located in present-day Bihar,”  
**Scene/geometry:** Schematic subcontinent relief, then eastern Ganga region focus; a thin modern Bihar outline/reference is separate and explicitly labelled modern.  
**Camera/light:** Smooth zoom from overhead national/regional scale to the approximate Magadha core; neutral parchment lighting.  
**Text/transition:** “MAGADHA · approximate core”; “modern Bihar for orientation.” Regional outline carries forward into shot 10.  
**Reuse/accuracy:** `MAP`; ancient borders did not match present-day Bihar. No exact boundary required.

### 10 — Rivers and fields · 00:31.25–00:37.08
**Narration/caption:** “Magadha possessed fertile agricultural land watered by rivers like the Ganga and its tributaries.”  
**Scene/geometry:** `PLAIN`: varied low-poly terrain, visible irregular field parcels, rows/furrows, scattered tree clusters, main river and narrow curved schematic tributary with joined confluence.  
**Camera/light:** Elevated tracking move parallel to the Ganga, then lower toward a field edge; warm directional daylight, soft shadows, atmospheric distance separation.  
**Text/transition:** “GANGA PLAIN”; “Ganga + tributaries · schematic.” River channel sweeps into a close crop/harvest graphic in shot 11.  
**Reuse/accuracy:** Reuse `PLAIN` in 11 and 25. Keep tributary geometry explicitly schematic; do not imply precise ancient courses or equal fertility throughout Magadha.

### 11 — Surplus · 00:37.08–00:43.44
**Narration/caption:** “This meant more crops, more food surplus and greater revenue for its rulers.”  
**Scene/geometry:** Close field parcel with furrows; a few abstract grain symbols flow through three unnumbered stages: harvest, surplus, revenue. No granary interior, tax ledger or measured stacks.  
**Camera/light:** Low field-level push to a graphic-card close-up; golden sidelight on crops, soft shadow and muted green fill.  
**Text/transition:** “HARVEST → SURPLUS → REVENUE”; “explanatory model.” Grain symbols dissolve into foreground leaves in shot 12.  
**Reuse/accuracy:** `PLAIN` + `INFO`; causal chain is an explanatory model, with no invented quantities or tax rates.

### 12 — Beyond farmland · 00:43.44–00:45.62
**Narration/caption:** “But that wasn't all.”  
**Scene/geometry:** A close low-poly leaf cluster sweeps across camera; layered forest silhouettes come into view.  
**Camera/light:** Short lateral move with strong near/far parallax; forest shade with a warm rim, not night or ominous darkness.  
**Text/transition:** Spoken caption only. Leaf wipe reveals the elephant silhouette in shot 13.  
**Reuse/accuracy:** `FOREST`; foliage is an illustrative environment, not a species/site claim.

### 13 — Timber and elephants · 00:45.62–00:48.96
**Narration/caption:** “The nearby forests provided timber and war elephants,”  
**Scene/geometry:** Faceted trees at three depths, a distant unarmored elephant silhouette on a path, small timber symbol overlay only. No logging activity or battle gear.  
**Camera/light:** Slow lateral slide between trunks; warm backlight, soft canopy shade, elephant kept small and calm.  
**Text/transition:** “FORESTS · TIMBER · ELEPHANTS.” Elephant’s path becomes a thin regional line in the map for shot 14.  
**Reuse/accuracy:** `FOREST` reused in 26; regional access only, not a documented source-route or exact inventory. No armor/howdah.

### 14 — Iron access · 00:48.96–00:54.43
**Narration/caption:** “while access to iron deposits helped produce stronger agricultural tools and weapons.”  
**Scene/geometry:** Regional map arrow points toward the neighboring iron-access region; abstract slate rock and generic tool/blade silhouettes appear beside it. No mine interior or point inside Magadha.  
**Camera/light:** Follow arrow across map, then close on the neutral silhouettes; a single cool highlight against warm parchment.  
**Text/transition:** “IRON ACCESS”; “source regions and role debated.” The line becomes a river/valley contour leading into shot 15.  
**Reuse/accuracy:** `MAP` + `INFO`; ore distribution, exploitation location/timing, and causal weight are debated; never claim Magadha possessed exclusive local mines.

### 15 — Rajagriha · 00:54.43–00:59.90
**Narration/caption:** “Its early capital, Rajagriha, was surrounded by hills, making it naturally defensible.”  
**Scene/geometry:** `RAJ`: basin floor ringed by uneven hills with natural gaps; small irregular generic settlement masses and paths. If shown, surviving fortification is only a faint broken schematic trace.  
**Camera/light:** Begin elevated and wide at approximately (0, 14, 27), descend toward (0, 10, 21), look across valley; warm dawn key and gentle fill, shadows readable but not ominous.  
**Text/transition:** “RAJAGRIHA · basin among hills”; “may have offered defensive advantages”; “fortification chronology debated.” Camera settles on open valley; path line becomes shot 16’s political network.  
**Reuse/accuracy:** Reuse `RAJ` in shot 25. Hills are supported geography; defensive value is interpretation. Do not date or attribute the surviving walls to a named ruler.

### 16 — Agency · 00:59.90–01:02.86
**Narration/caption:** “But resources alone don't build kingdoms.”  
**Scene/geometry:** Return to `MAP`; terrain/resource icons pause while neutral political nodes and connecting routes appear.  
**Camera/light:** Pull up from valley into map perspective; balanced warm map-table light.  
**Text/transition:** “RESOURCES ≠ OUTCOME.” Network line leads to the Magadha–Kosala connector in shot 17.  
**Reuse/accuracy:** `MAP` + `INFO`; avoid implying resources alone determine political outcomes.

### 17 — Bimbisara’s alliance · 01:02.86–01:05.36
**Narration/caption:** “Bimbisara expanded Magadha through marriage alliances”  
**Scene/geometry:** Regional map with approximate Magadha and Kosala markers joined by one thin gold-neutral diplomatic line; a small generic ruler node, no human scene.  
**Camera/light:** Lateral move between the two map nodes; soft gold connector against parchment.  
**Text/transition:** “BIMBISARA”; “Kosala alliance · literary tradition.” The line turns east into shot 18’s Anga arrow.  
**Reuse/accuracy:** `MAP`; marriage accounts are literary tradition. No wedding, spouse depiction, dialogue or dowry props.

### 18 — Anga · 01:05.36–01:09.28
**Narration/caption:** “and military conquest, including the annexation of Anga.”  
**Scene/geometry:** Broad eastward arrow from Magadha reaches the Anga/Campa label; wash changes softly, no battle animation.  
**Camera/light:** Follow the arrow east at map level; clear parchment relief, subdued contrast.  
**Text/transition:** “ANGA · CAMPA”; “Magadhan control in textual accounts.” Campa dot becomes the northern regional map in shot 19.  
**Reuse/accuracy:** `MAP`; textual tradition supports the broad claim, but the battle itself and tactical details are not established by this plan.

### 19 — Vajji conflict · 01:09.28–01:14.28
**Narration/caption:** “His successor, Ajatashatru, further expanded its power through conflicts with neighbouring states,”  
**Scene/geometry:** Map widens north of the Ganga; separate Magadha and Vajji zones; Vajji is linked nodes. A faint contact-zone pulse, no army/weapon/siege engine.  
**Camera/light:** Slow northward tilt and push; restrained cooler edge at the contact zone while preserving the same palette.  
**Text/transition:** “AJATASHATRU”; “conflict in literary accounts.” Hold separate polities, then let Vajji nodes resolve as shot 20 begins.  
**Reuse/accuracy:** `MAP`; narrative is literary-historical, no precise campaign sequence or victory claim added.

### 20 — Confederacy · 01:14.28–01:15.95
**Narration/caption:** “including the Vajji confederacy.”  
**Scene/geometry:** Several Vajji nodes join into a loose assembly/ring; Magadha remains a separate central marker.  
**Camera/light:** Short overhead settle; even map lighting and high label contrast.  
**Text/transition:** “VAJJI · CONFEDERACY.” The node ring becomes a timeline marker for shot 21.  
**Reuse/accuracy:** `MAP` + `INFO`; no single Vajji king, throne or monarchy symbol.

### 21 — Nanda consolidation · 01:15.95–01:18.95
**Narration/caption:** “Later, the Nandas consolidated Magadha's dominance,”  
**Scene/geometry:** Timeline/map hybrid; “NANDA” label appears, regional Magadha wash gains layered nodes but stops short of a precise frontier.  
**Camera/light:** Controlled pullback, steady soft parchment illumination.  
**Text/transition:** “NANDAS · CONSOLIDATION.” Layered map planes stack into shot 22.  
**Reuse/accuracy:** `MAP` + `INFO`; no army numbers, invented emblem or exact conquest boundary.

### 22 — Foundations · 01:18.95–01:22.29
**Narration/caption:** “building upon the foundations laid by earlier rulers.”  
**Scene/geometry:** Three transparent layers over the same base map: geography relief, resource symbols, political links.  
**Camera/light:** Vertical parallax and slight upward angle; warm key and soft shadows.  
**Text/transition:** “GEOGRAPHY · RESOURCES · STATE-BUILDING.” Layers open outward into the broader but partial regional map in shot 23.  
**Reuse/accuracy:** `MAP` + `INFO`; continuity, not exact institutional reconstruction.

### 23 — Mauryan Empire · 01:22.29–01:27.75
**Narration/caption:** “Eventually, Magadha became the foundation of the Mauryan Empire under Chandragupta Maurya.”  
**Scene/geometry:** `MAP` shifts to subcontinental schematic. Magadha core remains a small solid gold focus; a separate translucent/dashed wider sphere covers only an approximate regional area. Add Pataliputra label. No portraits/palace.  
**Camera/light:** Pull back in stages from Magadha; warm parchment with crisp river, coastline and labels.  
**Text/transition:** “MAURYA · CHANDRAGUPTA”; “later capital: Pataliputra”; “approximate sphere · no exact borders.” Partial sphere softens into the layered explanation in shot 24.  
**Reuse/accuracy:** `MAP`; Rajagriha is the earlier capital and Pataliputra the later one. No unsupported dates or whole-subcontinent claim.

### 24 — No single cause · 01:27.75–01:32.74
**Narration/caption:** “So, Magadha didn't rise because of one king or one battle.”  
**Scene/geometry:** Wider sphere recedes; a lone neutral ruler marker fades while several geographic/resource/political layers remain.  
**Camera/light:** Smooth pullback and lower toward relief, stable light.  
**Text/transition:** “NO SINGLE CAUSE.” River contour draws across the landscape and becomes shot 25’s plain.  
**Reuse/accuracy:** `MAP` + `INFO`; no single-hero or single-battle thesis.

### 25 — Geography · 01:32.74–01:36.13
**Narration/caption:** “It rose because geography gave it opportunities,”  
**Scene/geometry:** `PLAIN` returns with Ganga and schematic tributary; a small inset/contour refers to Rajagriha’s hills, not as a Ganga-side town.  
**Camera/light:** Elevated diagonal track across fields toward a separate hill-basin relief; warm daylight, haze and soft depth shadows.  
**Text/transition:** “GEOGRAPHY → OPPORTUNITY.” River line becomes a thin connector into resource symbols in shot 26.  
**Reuse/accuracy:** Reuse `PLAIN` and `RAJ` components. Geography offered opportunities; avoid deterministic arrows or precise channels.

### 26 — Resources · 01:36.13–01:37.80
**Narration/caption:** “resources gave it strength,”  
**Scene/geometry:** Three compact icons—grain, forest canopy, iron-access arrow—appear around a Magadha-region map inset.  
**Camera/light:** Short, controlled scale-up of each symbol, no camera spin; warm fill with slate iron accent.  
**Text/transition:** “RESOURCES → CAPACITY”; small “iron role debated.” Icons feed into a map-node chain for shot 27.  
**Reuse/accuracy:** `INFO`, `FOREST`, `MAP`; no mine inside the core, quantity or proven single-cause claim.

### 27 — Successive rulers · 01:37.80–01:42.70
**Narration/caption:** “and successive rulers knew how to turn both into power.”  
**Scene/geometry:** Four neutral map nodes labelled Bimbisara, Ajatashatru, Nandas, Chandragupta connect geography/resources to expanding political links; no faces or regalia.  
**Camera/light:** Measured forward drift along the node sequence; gradual gold accent and warm map light.  
**Text/transition:** Names and “SUCCESSIVE RULERS.” Connection curves back toward the original opening-map framing for shot 28.  
**Reuse/accuracy:** `MAP` + `INFO`; labels summarize sequence; no invented dates, portraits, uniforms or emblems.

### 28 — From polity to empire · 01:42.70–01:48.12
**Narration/caption:** “And that's how one among sixteen Mahajanapadas became the centre of an empire!”  
**Scene/geometry:** Return to shot 01’s map composition; subdued textual-list markers remain, Magadha is gold, partial approximate Mauryan sphere appears separately.  
**Camera/light:** Reverse the opening move into a slow final pullback; same parchment relief and warm grazing light. Hold through the original audio tail.  
**Text/transition:** “MAGADHA → MAURYAN EMPIRE”; “textual sixteen · approximate political geography.” End on a stable map frame; no additional final shot.  
**Reuse/accuracy:** Reuse `MAP` composition from 01 with changed overlays; no precise border, all-India control fill or crown/hero image.

## Risks, missing inputs and production checks

1. **Timing:** The MP3 is 108.120812 s. Existing cuts are estimates based on 21 detected silences at −38 dB/0.35 s and word counts; Whisper word timestamps were unavailable in the storyboard workflow. Speech pauses can shift. During implementation, run local timing against the exact beat text, inspect waveform/silences, and manually align sentence boundaries; do not rewrite the script/audio. Accumulated per-shot rounding can drift, so quantize cumulative boundaries only.
2. **References:** The separate Rajagriha and final-map images cited in the request are not yet available in the project. Keep those two scenes provisional and compare composition/atmosphere once supplied; never use them to establish historical facts.
3. **Historical uncertainty:** Regional boundaries, ancient watercourses, crop and surplus visualizations, resource sourcing, iron’s causal role, marriage details, Anga campaign particulars, Vajji war details, Nanda extent, Mauryan sphere and Rajagriha fortification chronology all need the qualifications listed in the research dossier. Never add precise dates or numerical claims absent approval and sourcing.
4. **Assets:** The project’s `assets` directory is empty; `audio` contains the original narration MP3 only. No licensed music or sound-effect files were found. The visual plan can be built with original local geometry and graphics. Optional music/SFX should wait for approved, licensed local files; otherwise keep the mix to narration (and, if approved later, modest generated ambience). Do not download or use paid services.
5. **Renderer:** `--stills` deletes the target project’s `stills` directory before writing, then attempts an optional contact sheet. The installed FFmpeg build does not support the renderer’s glob input, so individual stills render but the sheet step errors. Use only a fresh production folder for the still workflow and inspect individual stills; this limitation does not block full video encoding. Scene updates must remain deterministic, and each shot must rebuild its own scene.
6. **Vertical readability and workload:** Dense map labels, captions and overlays can collide on a 1080 × 1920 phone frame. Keep selected labels per shot, preserve UI-safe margins, and review a still for every shot before full rendering. The renderer streams frames through software Chromium/FFmpeg; 1080×1920 is substantially heavier than its landscape examples. Full-render speed is not yet benchmarked at this resolution.
7. **Caption handling:** Captions should reproduce the supplied spoken words exactly, excluding bracketed ElevenLabs delivery cues. Do not caption music cues or add explanatory labels as spoken narration. Balance long lines into at most two lines and time them against the original voice.
8. **Output and preservation:** Build in a new production project subfolder; leave v1/v2/v3 previews and all supplied source files untouched. Preserve the exact MP3, and retain `shots.js`, source graphics, render settings and final mux command alongside the output.

**Approval boundary:** This file is a planning blueprint only. It does not create or modify shots, narration, audio, storyboard, research, master prompts, installed skills or existing previews; no full-video render is proposed until the blueprint is approved.
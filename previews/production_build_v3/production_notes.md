# Production Build V3 — Production Notes

## Output

- `renders/final_v3/Magadha_Rise_Final_v3.mp4`
- `renders/final_v3/Magadha_Rise_Final_v3_CFR.mp4`
- `previews/production_build_v3/contact_sheets/final_v3_contact_sheet.png`
- `previews/production_build_v3/production_manifest.csv` and `.json`
- `previews/production_build_v3/technical_verification.json`

## Source mapping and timing

The 28 source PNGs were mapped by numeric filename `Shot1.png` through `Shot28.png`; contact-sheet order matches the approved 28-shot storyboard. Every source is 756×1344 (9:16). No source asset was modified. Storyboard cut estimates were quantized to 30 fps. The supplied original narration MP3 (44.1 kHz mono, 108.120813 seconds) was retained as the audio source. Video is 3244 CFR frames (108.133 seconds), holding the end image over the frame-grid/audio difference.

## Animation and transitions

Each flattened image receives an individually chosen, restrained 2–5% camera move (push, pullback, lateral/diagonal drift, map focus, river track or basin descent) selected for the shot subject. Transitions vary among short dissolves, directional wipes and smooth directional blends, with the type listed in the manifest. Conservative moves avoid stretching the images or introducing unsafe cutout seams. The source illustrations are flattened, so no fabricated depth masks, inpainting or independent object animation was applied; environmental motion such as river flow or moving trees is not claimed.

## Technical verification

- Video: h264 1080×1920, frame rate 30/1, pixel format yuv420p.
- Audio: aac, 44100 Hz, 1 channel(s).
- Container duration: 108.133333 seconds. Full-file decode completed without FFmpeg errors.
- All 28 source images are represented once in storyboard order; final contact sheet was sampled at shot midpoints.
- Source-review note: the approved Shot 24 image contains a prominent crown-like object, and some map images contain generated in-image lettering. These are retained unchanged as supplied; review them before publication if they read as factual artifacts or labels.

## Review limitations

The storyboard times are documented as approximate pause/word-count estimates; the existing MP3’s detected pauses do not provide word-level alignment for every cut. The manifest records these approved estimates. Final output uses still-image motion and composed transitions, not a re-painted or truly layered animation. The motion-test clips are provided for visual review.


## QC spot-check additions

- FFmpeg decoded the complete CFR file and black-frame detection found no unintended black intervals.
- Sampled rendered frames across the opening, middle and ending show the expected shot order and no stretched aspect ratio or clipped frame edges. The final map resolves through the final narration.
- Audio peak measured at -3.10 dBFS; no digital clipping detected. The source MP3 was used as the only audio source and encoded to AAC for delivery.
- Source-art caveats: generated map lettering is baked into several supplied images and was not edited; Shot 24 includes a prominent crown-like object. These are source-image content, not overlays added during editing, and should be considered in publication review.
- No independent environmental animation or layered parallax was manufactured: the inputs are flattened illustrations. Movement comes from individually framed camera drift and shot-specific transitions. Motion tests: shots 01, 13 and 15.


## Captioned steady-frame delivery update

The delivered captioned version is `renders/final_v3/Magadha_Rise_Final_v3_CFR_Captions.mp4`. Captions reproduce the approved narration in phrase-level chunks, white Arial with no backing panel, positioned over the lower scroll/safe band. The picture is locked within each shot; the existing 27 transitions remain. Captions are scheduled from the approved storyboard shot boundaries and phrase lengths, not word-level forced alignment. Separate editable captions are in `previews/production_build_v3/captions_v3.srt`.


## Caption clarity refinement

The canonical captioned MP4 uses the same narration words, cue timings, static framing and 27 transitions. Caption style is refined to crisp Georgia Bold white type (40 px at 1080×1920), a thin dark outline for contrast, no shadow blur and no background panel, centered in the existing lower scroll area. The previous caption version is retained separately.


## Caption overlay on selected final CFR video

The canonical captioned output now uses `Magadha_Rise_Final_v3_CFR.mp4` as its base, with only the approved medium-small white captions overlaid at the bottom scroll area. No background panel or bold Georgia restyle. Shot frames, camera motion, timing, transitions and the AAC audio stream are from the selected base; audio is stream-copied. The earlier static-camera caption render is retained as `Magadha_Rise_Final_v3_CFR_Captions_StaticCamera_Alt.mp4`.

import csv
import json
import math
import os
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


PROJECT = Path(r"C:\Users\Nirmal\Social Media\The Rise of Magadha Why Did One Kingdom Win")
SOURCE = PROJECT / "assets" / "references" / "shots"
AUDIO = PROJECT / "audio" / "ElevenLabs_2026-12-13T18_35_14_Bunty - Warm and Clear_pvc_s50_sim75_v4.mp3"
PREVIEW = PROJECT / "previews" / "production_build_v3"
FINAL_DIR = PROJECT / "renders" / "final_v3"
FPS = 30
W, H = 1080, 1920
TRANSITION_FRAMES = 10

# Approved storyboard estimates, quantized to 30 fps. Audio remains the timing truth;
# the last video frame holds across the 12.5 ms audio/frame-grid difference.
BOUNDARIES = [0, 5.00, 9.80, 13.74, 15.94, 17.81, 20.43, 26.49, 28.58,
              31.25, 37.08, 43.44, 45.62, 48.96, 54.43, 59.90, 62.86,
              65.36, 69.28, 74.28, 75.95, 78.95, 82.29, 87.75, 92.74,
              96.13, 97.80, 102.70, 108.12]
TITLES = ["The sixteen", "Rival polities", "Gradual rise", "Magadha named", "Why Magadha?",
          "Three factors", "Geography", "Resources and leadership", "Location", "Rivers and fields",
          "Harvest and surplus", "Beyond farmland", "Timber and elephants", "Iron access", "Rajagriha",
          "Resources aren't destiny", "Bimbisara and Kosala", "Anga and Campa", "Ajatashatru and Vajji conflict",
          "Vajji confederacy", "Nanda consolidation", "Foundations", "Mauryan Empire", "No single cause",
          "Geography creates opportunity", "Resources build capacity", "Successive rulers", "From sixteen to empire"]
MOTIONS = ["map descent", "horizontal map drift", "slow focus push", "controlled focus push",
           "short terrain push", "gentle infographic settle", "aerial diagonal glide", "lateral resource drift",
           "locator zoom", "river-parallel track", "field-level push", "leaf-edge drift", "forest lateral drift",
           "rock-detail push", "basin aerial descent", "network pullback", "diplomatic connector drift",
           "eastward map track", "northward map drift", "node-ring settle", "regional pullback",
           "vertical layer reveal", "imperial-map pullback", "system reveal pullback", "plain-to-basin drift",
           "resource detail push", "succession forward drift", "closing map pullback"]
TRANSITIONS = ["dissolve", "smoothleft", "fade", "smoothup", "dissolve", "smoothleft", "dissolve",
               "smoothright", "dissolve", "fade", "wipeleft", "dissolve", "fade", "dissolve", "fade",
               "smoothleft", "dissolve", "smoothup", "dissolve", "fade", "dissolve", "smoothright",
               "fade", "smoothleft", "dissolve", "fade", "dissolve"]
CAMERAS = [
    (1.000,1.040,.48,.53,.54,.46),(1.040,1.000,.56,.46,.50,.56),(1.000,1.035,.49,.50,.56,.46),(1.020,1.050,.50,.50,.51,.48),
    (1.000,1.035,.47,.50,.54,.46),(1.035,1.000,.54,.44,.48,.55),(1.000,1.035,.57,.48,.56,.47),(1.015,1.045,.56,.46,.48,.54),
    (1.045,1.000,.48,.58,.48,.48),(1.000,1.040,.43,.55,.50,.47),(1.000,1.035,.54,.48,.58,.48),(1.040,1.010,.54,.44,.46,.54),
    (1.000,1.035,.55,.48,.48,.56),(1.035,1.000,.47,.54,.55,.47),(1.000,1.045,.49,.54,.53,.47),(1.030,1.000,.51,.46,.47,.54),
    (1.000,1.035,.46,.57,.50,.49),(1.035,1.000,.58,.44,.50,.55),(1.000,1.035,.54,.48,.47,.55),(1.025,1.000,.50,.46,.48,.55),
    (1.000,1.040,.48,.54,.55,.48),(1.020,1.045,.52,.48,.48,.55),(1.050,1.000,.54,.46,.50,.52),(1.035,1.000,.48,.55,.54,.48),
    (1.000,1.040,.45,.57,.53,.47),(1.035,1.000,.53,.48,.48,.55),(1.000,1.040,.46,.56,.53,.47),(1.045,1.000,.54,.47,.50,.52)
]


def run(args, log_path=None):
    p = subprocess.run([str(x) for x in args], stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                       text=True, encoding="utf-8", errors="replace")
    if log_path:
        Path(log_path).write_text(p.stdout, encoding="utf-8")
    if p.returncode:
        raise RuntimeError(f"Command failed ({p.returncode}): {' '.join(map(str,args))}\n{p.stdout[-7000:]}")
    return p.stdout


def ffprobe(path):
    out = run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path])
    return json.loads(out)


def discover():
    mapping = {}
    for p in SOURCE.iterdir():
        m = re.fullmatch(r"Shot(\d+)\.(png|jpe?g|webp)", p.name, re.I)
        if m:
            n = int(m.group(1))
            if n in mapping:
                raise RuntimeError(f"Duplicate source for shot {n}: {mapping[n].name}, {p.name}")
            mapping[n] = p
    if sorted(mapping) != list(range(1, 29)):
        raise RuntimeError(f"Expected Shot1..Shot28 exactly; found {sorted(mapping)}")
    return mapping


def build_manifest(mapping):
    # Integer frame boundaries preserve CFR and quantize approved timing estimates.
    frame_bounds = [round(t * FPS) for t in BOUNDARIES]
    frame_bounds[-1] = round(108.120813 * FPS)
    manifest = []
    for i in range(28):
        p = mapping[i + 1]
        with Image.open(p) as im:
            w, h = im.size
            fmt = (im.format or p.suffix.lstrip(".")).upper()
        if abs(w / h - 9 / 16) > .002:
            raise RuntimeError(f"Unexpected aspect ratio for {p.name}: {w}x{h}")
        manifest.append({
            "shot": i + 1, "storyboard_title": TITLES[i], "source_filename": p.name,
            "source_path": str(p), "source_dimensions": f"{w}x{h}", "source_format": fmt,
            "aspect_ratio": "9:16", "start_sec_storyboard": BOUNDARIES[i],
            "end_sec_storyboard": BOUNDARIES[i + 1],
            "start_frame": frame_bounds[i], "end_frame": frame_bounds[i + 1],
            "duration_frames": frame_bounds[i + 1] - frame_bounds[i],
            "duration_sec_cfr": (frame_bounds[i + 1] - frame_bounds[i]) / FPS,
            "animation": MOTIONS[i],
            "transition_out": TRANSITIONS[i] if i < 27 else "hold to end",
            "output_filename": f"shot_{i + 1:02d}.mp4"
        })
    PREVIEW.mkdir(parents=True, exist_ok=True)
    for sub in ["stills", "layers", "masks", "animations", "transitions", "contact_sheets", "motion_tests", "logs"]:
        (PREVIEW / sub).mkdir(parents=True, exist_ok=True)
    FINAL_DIR.mkdir(parents=True, exist_ok=True)
    with (PREVIEW / "production_manifest.csv").open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(manifest[0].keys()))
        w.writeheader(); w.writerows(manifest)
    (PREVIEW / "production_manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    return manifest


def source_contact(mapping):
    cw, ch, cols = 180, 326, 7
    sheet = Image.new("RGB", (cw * cols, ch * 4), (28, 33, 39))
    draw = ImageDraw.Draw(sheet)
    try: font = ImageFont.truetype("arial.ttf", 15)
    except OSError: font = ImageFont.load_default()
    for n in range(1, 29):
        im = Image.open(mapping[n]).convert("RGB")
        im.thumbnail((160, 284), Image.Resampling.LANCZOS)
        x, y = ((n - 1) % cols) * cw + 10, ((n - 1) // cols) * ch + 4
        sheet.paste(im, (x, y)); draw.text((x, y + 288), f"SHOT {n:02d}", font=font, fill="white")
    sheet.save(PREVIEW / "contact_sheets" / "source_assets.png", optimize=True)


def ease(expr):
    return f"(0.5-0.5*cos(PI*on/{expr}))"


def motion_filter(frames, variant):
    # Deliberately restrained 2–5% camera move. No masks/cutouts are forced onto flattened art.
    z0, z1, x0, x1, y0, y1 = CAMERAS[variant % len(CAMERAS)]
    den = max(1, frames - 1)
    e = ease(str(den))
    z = f"{z0:.5f}+({z1-z0:.5f})*{e}"
    x = f"(iw-iw/zoom)*({x0:.4f}+({x1-x0:.4f})*{e})"
    y = f"(ih-ih/zoom)*({y0:.4f}+({y1-y0:.4f})*{e})"
    return (f"scale={W}:{H}:flags=lanczos,zoompan=z='{z}':x='{x}':y='{y}':d={frames}:s={W}x{H}:fps={FPS},"
            "eq=contrast=1.025:saturation=0.985:brightness=0.002,setsar=1,format=yuv420p")


def render_tests(mapping, manifest):
    # Three representative short motion tests: cartographic, forest, and Rajagriha.
    samples = [(1, 1), (13, 2), (15, 0)]
    for n, variant in samples:
        out = PREVIEW / "motion_tests" / f"shot_{n:02d}_motion_test.mp4"
        graph = f"[0:v]{motion_filter(90, variant)}[v]"
        run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "warning", "-i", mapping[n], "-filter_complex", graph,
             "-map", "[v]", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-r", FPS,
             "-fps_mode", "cfr", "-pix_fmt", "yuv420p", out], PREVIEW / "logs" / f"motion_test_{n:02d}.log")


def render_final(mapping, manifest):
    args = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "warning"]
    for n in range(1, 29): args += ["-i", mapping[n]]
    args += ["-i", AUDIO]
    graph = []
    lengths = [m["duration_frames"] + (TRANSITION_FRAMES if i < 27 else 0) for i, m in enumerate(manifest)]
    # xfade's endpoint convention drops one frame across the chained graph; hold the final view one extra frame.
    lengths[-1] += 1
    for i, n in enumerate(range(1, 29)):
        graph.append(f"[{i}:v]{motion_filter(lengths[i], i)}[v{i}]")
    current = "v0"
    cumulative = manifest[0]["duration_frames"]
    for i in range(1, 28):
        nxt = f"xf{i}"
        offset = cumulative / FPS
        graph.append(f"[{current}][v{i}]xfade=transition={TRANSITIONS[i-1]}:duration={TRANSITION_FRAMES/FPS:.6f}:offset={offset:.6f}[{nxt}]")
        current = nxt
        cumulative += manifest[i]["duration_frames"]
    graph.append(f"[{current}]fps={FPS},format=yuv420p[vout]")
    fc = ";".join(graph)
    out = FINAL_DIR / "Magadha_Rise_Final_v3.mp4"
    args += ["-filter_complex", fc, "-map", "[vout]", "-map", "28:a:0",
             "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-profile:v", "high", "-level:v", "4.2",
             "-pix_fmt", "yuv420p", "-r", FPS, "-fps_mode", "cfr", "-color_primaries", "bt709",
             "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv",
             "-bsf:v", "h264_metadata=video_full_range_flag=0:colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1",
             "-c:a", "aac", "-b:a", "192k",
             "-ar", "44100", "-ac", "1", "-t", "108.133333", "-movflags", "+faststart", out]
    # Audio is input 28 after the 28 still image inputs.
    run(args, PREVIEW / "logs" / "full_render.log")
    cfr = FINAL_DIR / "Magadha_Rise_Final_v3_CFR.mp4"
    run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "warning", "-i", out, "-i", AUDIO,
         "-map", "0:v:0", "-map", "1:a:0", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
         "-r", FPS, "-fps_mode", "cfr", "-pix_fmt", "yuv420p", "-color_primaries", "bt709",
         "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv",
         "-bsf:v", "h264_metadata=video_full_range_flag=0:colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1",
         "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
         "-ac", "1", "-t", "108.133333", "-movflags", "+faststart", cfr], PREVIEW / "logs" / "cfr_delivery.log")
    return out, cfr


def extract_contact(cfr):
    # One decoded frame per storyboard midpoint, preserving order.
    frames_dir = PREVIEW / "contact_sheets" / "_frames"
    frames_dir.mkdir(exist_ok=True)
    for n, (a, b) in enumerate(zip(BOUNDARIES[:-1], BOUNDARIES[1:]), 1):
        t = (a + b) / 2
        out = frames_dir / f"shot_{n:02d}.jpg"
        run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", f"{t:.3f}", "-i", cfr,
             "-frames:v", "1", "-vf", "scale=240:426:flags=lanczos", "-q:v", "2", out])
    cw, ch, cols = 260, 470, 7
    sheet = Image.new("RGB", (cw * cols, ch * 4), (28, 33, 39))
    draw = ImageDraw.Draw(sheet)
    try: font = ImageFont.truetype("arial.ttf", 17)
    except OSError: font = ImageFont.load_default()
    for n in range(1, 29):
        im = Image.open(frames_dir / f"shot_{n:02d}.jpg").convert("RGB")
        im.thumbnail((240, 426), Image.Resampling.LANCZOS)
        x, y = ((n - 1) % cols) * cw + 10, ((n - 1) // cols) * ch + 4
        sheet.paste(im, (x, y)); draw.text((x, y + 432), f"SHOT {n:02d}", font=font, fill="white")
    sheet.save(PREVIEW / "contact_sheets" / "final_v3_contact_sheet.png", optimize=True)
    # Remove only this generated temporary frame directory after the contact sheet is assembled.
    for p in frames_dir.iterdir(): p.unlink()
    frames_dir.rmdir()


def verify(cfr, manifest):
    info = ffprobe(cfr)
    video = next(s for s in info["streams"] if s["codec_type"] == "video")
    audio = next(s for s in info["streams"] if s["codec_type"] == "audio")
    report = {
        "video": {k: video.get(k) for k in ["codec_name", "width", "height", "r_frame_rate", "avg_frame_rate", "pix_fmt", "color_space", "color_transfer", "color_primaries", "duration", "nb_frames"]},
        "audio": {k: audio.get(k) for k in ["codec_name", "sample_rate", "channels", "duration"]},
        "container_duration": info["format"].get("duration"),
        "source_images": 28, "source_assets_modified": False,
        "expected_storyboard_frames": sum(m["duration_frames"] for m in manifest),
        "transitions": TRANSITIONS,
        "notes": ["Image-based restrained Ken Burns movement; no depth masks were forced on flattened source art.",
                  "Storyboard timing estimates were quantized to 30 fps; original narration MP3 was muxed unchanged as source audio then encoded to AAC.",
                  "CFR delivery produced by dedicated transcode; inspect contact sheet and motion tests."]
    }
    (PREVIEW / "technical_verification.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    if (video.get("width"), video.get("height")) != (W, H): raise RuntimeError("Wrong output resolution")
    if video.get("codec_name") != "h264" or video.get("avg_frame_rate") != "30/1": raise RuntimeError("Wrong video codec or CFR")
    if audio.get("codec_name") != "aac" or audio.get("sample_rate") != "44100": raise RuntimeError("Wrong audio codec/rate")
    # Decode complete output to null to catch corruption.
    run(["ffmpeg", "-v", "error", "-i", cfr, "-f", "null", "-"], PREVIEW / "logs" / "full_decode_check.log")
    return report


def report(manifest, qc):
    text = f"""# Production Build V3 — Production Notes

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

- Video: {qc['video']['codec_name']} {qc['video']['width']}×{qc['video']['height']}, frame rate {qc['video']['avg_frame_rate']}, pixel format {qc['video']['pix_fmt']}.
- Audio: {qc['audio']['codec_name']}, {qc['audio']['sample_rate']} Hz, {qc['audio']['channels']} channel(s).
- Container duration: {qc['container_duration']} seconds. Full-file decode completed without FFmpeg errors.
- All 28 source images are represented once in storyboard order; final contact sheet was sampled at shot midpoints.
- Source-review note: the approved Shot 24 image contains a prominent crown-like object, and some map images contain generated in-image lettering. These are retained unchanged as supplied; review them before publication if they read as factual artifacts or labels.

## Review limitations

The storyboard times are documented as approximate pause/word-count estimates; the existing MP3’s detected pauses do not provide word-level alignment for every cut. The manifest records these approved estimates. Final output uses still-image motion and composed transitions, not a re-painted or truly layered animation. The motion-test clips are provided for visual review.
"""
    (PREVIEW / "production_notes.md").write_text(text, encoding="utf-8")


def main():
    mapping = discover()
    manifest = build_manifest(mapping)
    source_contact(mapping)
    if len(sys.argv) > 1 and sys.argv[1] == "prepare":
        print(f"PREPARED: 28 mapped assets; manifest at {PREVIEW / 'production_manifest.csv'}")
        return
    render_tests(mapping, manifest)
    if len(sys.argv) > 1 and sys.argv[1] == "tests":
        print(f"MOTION_TESTS={PREVIEW / 'motion_tests'}")
        return
    out, cfr = render_final(mapping, manifest)
    extract_contact(cfr)
    qc = verify(cfr, manifest)
    report(manifest, qc)
    print(json.dumps({"final": str(out), "cfr": str(cfr), "contact_sheet": str(PREVIEW / 'contact_sheets' / 'final_v3_contact_sheet.png'), "qc": qc}, indent=2))


if __name__ == "__main__":
    main()

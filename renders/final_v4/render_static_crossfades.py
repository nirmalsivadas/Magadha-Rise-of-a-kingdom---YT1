"""Rebuild the documentary cut with static shot framing and smooth dissolves."""

from __future__ import annotations

import json
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "previews" / "production_build_v3" / "production_manifest.json"
SOURCES = ROOT / "assets" / "references" / "shots"
AUDIO_SOURCE = ROOT / "renders" / "final_v3" / "Magadha_Rise_Final_v3_CFR.mp4"
OUTPUT = Path(__file__).resolve().parent / "Magadha_Rise_Final_v4_Static_Crossfade_CFR.mp4"
LOG = Path(__file__).resolve().parent / "render.log"

FPS = 30
WIDTH, HEIGHT = 1080, 1920
DISSOLVE_FRAMES = 12  # 0.4 seconds at 30 fps


def main() -> None:
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    if len(manifest) != 28:
        raise RuntimeError(f"Expected 28 storyboard entries, got {len(manifest)}")

    args: list[str] = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "warning"]
    for shot in range(1, 29):
        source = SOURCES / f"Shot{shot}.png"
        if not source.is_file():
            raise FileNotFoundError(source)
        args += ["-loop", "1", "-framerate", str(FPS), "-i", str(source)]
    if not AUDIO_SOURCE.is_file():
        raise FileNotFoundError(AUDIO_SOURCE)
    args += ["-i", str(AUDIO_SOURCE)]

    # Extend each still by the dissolve length so transitions overlap at the
    # storyboard cut, while the total timeline remains at the same duration.
    lengths = [int(item["duration_frames"]) + DISSOLVE_FRAMES for item in manifest]
    lengths[-1] += 1  # preserve the final CFR frame at the audio endpoint

    graph: list[str] = []
    for index, length in enumerate(lengths):
        graph.append(
            f"[{index}:v]scale={WIDTH}:{HEIGHT}:flags=lanczos,"
            "eq=contrast=1.025:saturation=0.985:brightness=0.002,"
            f"setsar=1,fps={FPS},format=yuv420p,trim=end_frame={length},"
            f"settb=1/{FPS},setpts=PTS-STARTPTS[shot{index}]"
        )

    current = "shot0"
    elapsed_frames = int(manifest[0]["duration_frames"])
    for index in range(1, len(manifest)):
        next_name = f"xfade{index}"
        offset_seconds = elapsed_frames / FPS
        graph.append(
            f"[{current}][shot{index}]xfade=transition=fade:"
            f"duration={DISSOLVE_FRAMES / FPS:.6f}:offset={offset_seconds:.6f}"
            f"[{next_name}]"
        )
        current = next_name
        elapsed_frames += int(manifest[index]["duration_frames"])
    graph.append(f"[{current}]fps={FPS},format=yuv420p[vout]")

    args += [
        "-filter_complex", ";".join(graph),
        "-map", "[vout]", "-map", "28:a:0",
        "-c:v", "libx264", "-preset", "medium", "-crf", "18",
        "-profile:v", "high", "-level:v", "4.2", "-pix_fmt", "yuv420p",
        "-r", str(FPS), "-fps_mode", "cfr",
        "-color_primaries", "bt709", "-color_trc", "bt709",
        "-colorspace", "bt709", "-color_range", "tv",
        "-bsf:v", "h264_metadata=video_full_range_flag=0:colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1",
        "-c:a", "copy", "-t", "108.133333", "-movflags", "+faststart",
        str(OUTPUT),
    ]

    result = subprocess.run(args, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                            text=True, encoding="utf-8", errors="replace")
    LOG.write_text(result.stdout, encoding="utf-8")
    if result.returncode:
        raise RuntimeError(f"FFmpeg failed with {result.returncode}; see {LOG}\n{result.stdout[-8000:]}")
    print(f"Rendered: {OUTPUT}")
    print(f"Shot count: {len(manifest)}; dissolve: {DISSOLVE_FRAMES / FPS:.3f}s; fps: {FPS}")


if __name__ == "__main__":
    main()

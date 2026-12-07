#!/usr/bin/env python3
"""Create expressive Brazilian Portuguese narration with Kokoro TTS.

Each scene is synthesized separately so the video can follow the real speech
duration instead of forcing narration into a fixed, potentially clipped timeline.
"""
import json
import math
import os
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "content/video.json").read_text(encoding="utf-8"))
OUTPUT_DIR = ROOT / "public/audio"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

VOICE = os.environ.get("KOKORO_VOICE", DATA.get("voice", "pm_alex"))
SPEED = float(os.environ.get("KOKORO_SPEED", "0.96"))
FPS = 30
SAMPLE_RATE = 24000
PAUSE_BETWEEN_SCENES = 0.28
VISUAL_TAIL_SECONDS = 1.05
TRANSITION_FRAMES = 20

pipeline = KPipeline(lang_code="p")
scene_audio = []

for index, text in enumerate(DATA["narrationSegments"]):
    chunks = []
    for _, _, audio in pipeline(text, voice=VOICE, speed=SPEED):
        if hasattr(audio, "detach"):
            audio = audio.detach().cpu().numpy()
        chunks.append(np.asarray(audio, dtype=np.float32).reshape(-1))

    if not chunks:
        raise RuntimeError(f"Kokoro returned no audio for scene {index + 1}")

    samples = np.concatenate(chunks)
    scene_audio.append(samples)
    duration = len(samples) / SAMPLE_RATE
    print(f"Scene {index + 1}: {duration:.2f}s ({VOICE})")

silence = np.zeros(int(SAMPLE_RATE * PAUSE_BETWEEN_SCENES), dtype=np.float32)
combined = []
scene_frames = []

for index, samples in enumerate(scene_audio):
    combined.append(samples)
    scene_duration = len(samples) / SAMPLE_RATE
    scene_frames.append(math.ceil((scene_duration + VISUAL_TAIL_SECONDS) * FPS))
    if index < len(scene_audio) - 1:
        combined.append(silence)

audio = np.concatenate(combined)
sf.write(OUTPUT_DIR / "narration.wav", audio, SAMPLE_RATE, subtype="PCM_16")

total_frames = sum(scene_frames) - TRANSITION_FRAMES * (len(scene_frames) - 1)
timings = {
    "fps": FPS,
    "transitionFrames": TRANSITION_FRAMES,
    "sceneFrames": scene_frames,
    "durationInFrames": total_frames,
    "voice": VOICE,
    "audioDurationSeconds": round(len(audio) / SAMPLE_RATE, 3)
}
(OUTPUT_DIR / "timings.json").write_text(
    json.dumps(timings, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8"
)
print(f"Generated {OUTPUT_DIR / 'narration.wav'}")
print(f"Composition duration: {total_frames / FPS:.2f}s")

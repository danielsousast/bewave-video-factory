# Bewave Video Factory

Automated educational video production for Blitz using Remotion and Kokoro TTS.

## What's improved in v0.2

- Kokoro-82M replaces the robotic Piper voice with a neural Brazilian Portuguese voice (default: `pm_alex`).
- Narration is generated per scene, so each visual section follows its own speech duration.
- The video timeline is calculated from the generated audio timing data.
- Animated word-by-word titles, timeline drawing, staggered infographic cards, visual emphasis and scene transitions.
- Vertical 9:16 output at 1080 × 1920.

## Render

1. Open **Actions → Render Blitz video → Run workflow**.
2. Wait for the render to finish.
3. Download the `blitz-video` artifact.

The workflow installs Kokoro, generates the Portuguese narration, renders the Remotion composition and uploads the MP4.

## Voice options

The default voice is `pm_alex` (Brazilian Portuguese male). You can test other native Brazilian Portuguese voices by changing `KOKORO_VOICE` in the workflow to `pm_santa` or `pf_dora`. Kokoro lists these voices for pt-BR. See the upstream [voice list](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md).

## Edit the video

Edit `content/video.json`:
- `narrationSegments`: one narration text per scene.
- `scenes`: the matching infographic scene copy and type.

Keep the number and order of narration segments aligned with the scenes. The TTS script writes `public/audio/narration.wav` and `public/audio/timings.json`; do not edit those generated files manually.

## Run locally

Requirements: Node.js 20+, Python 3.11+, FFmpeg and espeak-ng.

```bash
npm install
python -m pip install kokoro soundfile numpy
# Install espeak-ng using your OS package manager.
python scripts/narrate.py
npx remotion render src/index.ts BlitzLawVideo out/blitz-video.mp4
```

Kokoro model and dependencies are downloaded at runtime. The pipeline avoids paid video-generation APIs; GitHub Actions usage is still subject to GitHub's current limits and policies.

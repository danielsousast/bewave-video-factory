# Bewave Video Factory

Automated educational video production for Blitz using Remotion, React, Piper TTS and GitHub Actions.

## What is included

- Vertical 9:16 motion-graphics composition built with Remotion.
- Editable script and scene copy in `content/video.json`.
- Brazilian Portuguese narration generated locally with Piper TTS.
- FFmpeg audio/video merge.
- GitHub Actions workflow that uploads the MP4 as an artifact.

## First video: anterioridade penal

The first composition explains:
- No crime or penalty without a prior law (Federal Constitution, art. 5º, XXXIX; Penal Code, art. 1º).
- A later, harsher criminal law does not apply retroactively.
- A later, more favorable criminal law may retroact (Federal Constitution, art. 5º, XL; Penal Code, art. 2º).

## Run in GitHub

1. Open the repository's **Actions** tab.
2. Select **Render Blitz video**.
3. Click **Run workflow** on the `main` branch.
4. When the run finishes, download the `blitz-anterioridade` artifact.

The workflow installs Node.js, Python, FFmpeg and Piper, downloads the configured Brazilian Portuguese voice model, generates narration, renders the Remotion composition and merges the audio.

## Run locally

Requirements: Node.js 20+, Python 3.11+, FFmpeg and a Brazilian Portuguese Piper voice model (.onnx plus its matching .onnx.json file).

```bash
npm install
python -m pip install piper-tts
mkdir -p models public/audio out
PIPER_MODEL=models/pt_BR-faber-medium.onnx python scripts/narrate.py
npx remotion render src/index.ts BlitzLawVideo out/video-silent.mp4
ffmpeg -y -i out/video-silent.mp4 -i public/audio/narration.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest out/blitz-anterioridade.mp4
```

## Project structure

- `src/BlitzLawVideo.tsx`: animated video composition.
- `src/Root.tsx` and `src/index.ts`: Remotion entry points.
- `content/video.json`: editable scenes and narration.
- `scripts/narrate.py`: Piper speech generation.
- `.github/workflows/render-video.yml`: automated rendering pipeline.

## Voice model and costs

The workflow downloads the Faber medium Brazilian Portuguese voice from the Piper voice collection at build time; model files are not committed to this repository. Review the voice model card/license before publishing. The pipeline avoids paid video-generation APIs, but GitHub Actions usage is still subject to GitHub's current limits and policies.

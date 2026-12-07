#!/usr/bin/env python3
"""Generate a Brazilian Portuguese narration WAV using the local Piper CLI."""
import json
import os
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "content/video.json").read_text(encoding="utf-8"))
MODEL = Path(os.environ.get("PIPER_MODEL", ROOT / "models/pt_BR-faber-medium.onnx"))
OUTPUT = ROOT / "public/audio/narration.wav"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

if not MODEL.is_file():
    raise SystemExit(
        f"Piper model not found: {MODEL}. Set PIPER_MODEL to a downloaded .onnx voice model."
    )

subprocess.run(
    ["piper", "--model", str(MODEL), "--output_file", str(OUTPUT)],
    input=DATA["narration"].strip(),
    text=True,
    check=True,
)
print(f"Narration generated: {OUTPUT}")

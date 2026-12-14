#!/usr/bin/env python3
"""Озвучка эпизода: assets/voice/epXX/*.mp3 + src/epXX_lines.json -> build/epXX/voice/*.wav, build/epXX/lines.json
python3 tools/voice.py ep01"""
import json, subprocess, os, sys, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = sys.argv[1] if len(sys.argv) > 1 else "ep01"
FPS, SR = 30, 44100
out = os.path.join(ROOT, "build", EP, "voice"); os.makedirs(out, exist_ok=True)
lines = json.load(open(os.path.join(ROOT, "src", f"{EP}_lines.json")))
for l in lines:
    src = os.path.join(ROOT, "assets", "voice", EP, l["id"] + ".mp3")
    fin = os.path.join(out, l["id"] + ".wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.02" + (",highpass=f=75,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=1.5" if EP >= "ep07" else ""),
                    "-ac", "1", "-ar", str(SR), fin], check=True)
    with wave.open(fin) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    hop = SR // FPS
    env = [float(np.sqrt(np.mean(x[i:i + hop] ** 2))) for i in range(0, len(x), hop)]
    m = max(env) or 1
    l["env"] = [round(min(1.0, (e / m) ** 0.7 * 1.15), 3) for e in env]
    l["dur"] = round(len(x) / SR, 3); l["file"] = fin; l["text"] = l["ky"]
    print(f'{l["id"]} {l["speaker"]:7s} {l["start"]:6.2f} -> {l["start"]+l["dur"]:6.2f}  {l["ky"]}')
json.dump(lines, open(os.path.join(ROOT, "build", EP, "lines.json"), "w"), ensure_ascii=False)

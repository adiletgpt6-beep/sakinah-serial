#!/usr/bin/env python3
"""Нарезка озвучки ElevenLabs (assets/voice/*.mp3) по репликам + огибающая для липсинка.
Результат: build/voice/*.wav, build/lines.json
"""
import json, subprocess, os, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "voice")
OUT = os.path.join(ROOT, "build", "voice"); os.makedirs(OUT, exist_ok=True)
FPS, SR = 30, 44100

# id, говорящий, файл, начало, конец (сек в исходнике), старт в ролике, текст, тон (полутоны), темп
LINES = [
    ("l1", "hero", "hero1.mp3", 0.12, 2.19, 0.40, "Лучше уже не будет!", 0, 1.0),
    ("l2", "hero", "hero2.mp3", 0.20, 1.95, 8.45, "Это не мои руки...", 0, 1.0),
    ("l3", "hero", "hero2.mp3", 2.10, 3.40, 10.35, "Я где вообще?", 0, 1.0),
    ("l4", "hero", "hero3.mp3", 0.12, 1.31, 13.25, "Ты кто?", 0, 1.0),
    ("l5", "girl", "girl.mp3", 0.12, 1.92, 15.30, "Мама! Мам!", 3.0, 1.0),
    ("l6", "girl", "girl.mp3", 2.04, 3.55, 17.10, "Он проснулся!", 3.0, 1.0),
    ("l7", "mom",  "mom.mp3",  0.12, 1.96, 18.62, "Опять допился.", 0, 1.08),
]

meta = []
for lid, spk, src, a, b, start, text, semis, tempo in LINES:
    fin = os.path.join(OUT, f"{lid}.wav")
    r = 2 ** (semis / 12.0)
    af = [f"atrim={a}:{b}", "asetpts=PTS-STARTPTS"]
    if semis: af += [f"asetrate=44100*{r:.5f}", f"aresample={SR}", f"atempo={1/r:.5f}"]
    if tempo != 1.0: af += [f"atempo={tempo}"]
    af += ["afade=t=in:d=0.02", "areverse", "afade=t=in:d=0.06", "areverse"]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(SRC, src), "-af", ",".join(af),
                    "-ac", "1", "-ar", str(SR), fin], check=True)
    with wave.open(fin) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    hop = SR // FPS
    env = [float(np.sqrt(np.mean(x[i:i + hop] ** 2))) for i in range(0, len(x), hop)]
    m = max(env) or 1
    env = [round(min(1.0, (e / m) ** 0.7 * 1.15), 3) for e in env]
    meta.append(dict(id=lid, speaker=spk, text=text, start=start, dur=round(len(x) / SR, 3), env=env, file=fin))
    print(f"{lid} {spk:5s} {start:6.2f}s +{len(x)/SR:4.2f}s -> {start+len(x)/SR:5.2f}  {text}")

json.dump(meta, open(os.path.join(ROOT, "build", "lines.json"), "w"), ensure_ascii=False)

#!/usr/bin/env python3
"""Озвучка реплик (Piper TTS, офлайн) + огибающая громкости для липсинка.

Использование: python3 tools/voice.py <папка_с_голосами_piper>
Результат: build/voice/*.wav, build/lines.json
"""
import json, subprocess, sys, wave, os
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "voices")
OUT = os.path.join(ROOT, "build", "voice")
os.makedirs(OUT, exist_ok=True)
FPS = 30
SR = 44100

# id, говорящий, голос, текст, старт (сек), сдвиг тона (полутоны), темп
LINES = [
    ("l1", "hero",  "dmitri", "Лучше уже не будет!",            0.55, 0.0, 1.00),
    ("l2", "hero",  "dmitri", "Это не мои руки...",              8.55, -1.0, 0.82),
    ("l3", "hero",  "dmitri", "Я где вообще?",                  10.70, -1.0, 0.88),
    ("l4", "hero",  "dmitri", "Ты кто?",                        13.35, -1.0, 0.85),
    ("l5", "girl",  "irina",  "Мама! Мам!",                     15.45, 4.5, 0.92),
    ("l6", "girl",  "irina",  "Он проснулся!",                  17.20, 4.5, 0.92),
    ("l7", "mom",   "irina",  "Опять допился.",                 18.45, -1.5, 1.05),
]


def tts(voice, text, path, length_scale):
    model = os.path.join(VOICES, f"ru_RU-{voice}-medium.onnx")
    subprocess.run([sys.executable, "-m", "piper", "-m", model, "-f", path,
                    "--length-scale", str(length_scale), "--sentence-silence", "0.05"],
                   input=text.encode(), check=True, capture_output=True)


def pitch(src, dst, semis):
    """Сдвиг тона без изменения длительности: asetrate + atempo (ffmpeg)."""
    r = 2 ** (semis / 12.0)
    af = f"asetrate=22050*{r:.5f},aresample={SR},atempo={1/r:.5f},highpass=f=70,"\
         f"acompressor=threshold=-18dB:ratio=3:attack=5:release=80,volume=1.6"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", af, "-ac", "1", dst], check=True)


def read(path):
    with wave.open(path) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return a, w.getframerate()


meta = []
for lid, spk, voice, text, start, semis, tempo in LINES:
    raw = os.path.join(OUT, f"{lid}_raw.wav")
    fin = os.path.join(OUT, f"{lid}.wav")
    tts(voice, text, raw, 1.0 / tempo)
    pitch(raw, fin, semis)
    a, sr = read(fin)
    # обрезаем тишину по краям
    idx = np.where(np.abs(a) > 0.02)[0]
    a = a[max(0, idx[0] - 400): idx[-1] + 2000]
    hop = sr // FPS
    env = [float(np.sqrt(np.mean(a[i:i + hop] ** 2))) for i in range(0, len(a), hop)]
    m = max(env) or 1
    env = [round(min(1.0, (e / m) ** 0.7 * 1.15), 3) for e in env]
    with wave.open(fin, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
    meta.append(dict(id=lid, speaker=spk, text=text, start=start,
                     dur=round(len(a) / sr, 3), env=env, file=fin))
    print(f"{lid} {spk:5s} {start:6.2f}s  {len(a)/sr:5.2f}s  {text}")

with open(os.path.join(ROOT, "build", "lines.json"), "w") as f:
    json.dump(meta, f, ensure_ascii=False)

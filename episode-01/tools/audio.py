#!/usr/bin/env python3
"""Музыка и звуковые эффекты — синтез кодом (numpy) + сведение с озвучкой.
Результат: build/audio.wav
"""
import json, os, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
DUR = float(os.environ.get("DUR", "20.6"))
N = int(SR * DUR)
t = np.arange(N) / SR
rnd = np.random.default_rng(1)
L = np.zeros(N); R = np.zeros(N)

def add(sig, start, gain=1.0, pan=0.0):
    i = int(start * SR); j = min(N, i + len(sig))
    if j <= i: return
    s = sig[: j - i] * gain
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))

def env(n, a=0.01, r=0.3):
    e = np.ones(n); ai = int(a * SR); ri = int(r * SR)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return e

def lp(x, k):  # простой однополюсный фильтр НЧ
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc += k * (x[i] - acc); y[i] = acc
    return y

def note(f, d, harm=(1, .5, .25, .12), decay=3.0):
    tt = np.arange(int(d * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * f * (k + 1) * tt) for k, a in enumerate(harm))
    return s * np.exp(-decay * tt) * env(len(tt), 0.005, 0.05)

def pad(freqs, d, vib=0.0):
    tt = np.arange(int(d * SR)) / SR
    s = sum(np.sin(2 * np.pi * f * tt + vib * np.sin(2 * np.pi * 5 * tt)) + 0.3 * np.sin(2 * np.pi * f * 2.003 * tt) for f in freqs)
    return s / len(freqs) * env(len(tt), 0.4, 0.6)

def hz(n): return 440 * 2 ** ((n - 69) / 12)

# ---------- 0–5 c: беззаботная поездка на закате ----------
bpm = 112; beat = 60 / bpm
chords = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
for i in range(int(5.0 / (beat * 2))):
    c = chords[(i // 2) % 4]
    add(pad([hz(n) for n in c], beat * 2 + 0.4), i * beat * 2, 0.10)
    add(note(hz(c[0] - 24), beat * 2, (1, .3), 1.5), i * beat * 2, 0.22)
mel = [72, 76, 79, 76, 74, 72, 71, 74, 76, 72]
for i, n in enumerate(mel):
    add(note(hz(n), 0.5, (1, .4, .2), 4), 0.3 + i * beat, 0.09, 0.2)
for i in range(int(4.8 / beat)):  # бочка + хэт
    tt = np.arange(int(0.25 * SR)) / SR
    add(np.sin(2 * np.pi * (50 + 90 * np.exp(-30 * tt)) * tt) * np.exp(-12 * tt), i * beat, 0.35)
    add(rnd.normal(0, 1, int(0.05 * SR)) * np.exp(-np.arange(int(0.05 * SR)) / SR * 80), i * beat + beat / 2, 0.05, -0.3)
# ветер
wind = lp(rnd.normal(0, 1, int(5.1 * SR)), 0.02) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * np.arange(int(5.1 * SR)) / SR))
add(wind * env(len(wind), 0.3, 0.1), 0, 0.5)

# ---------- 3.7–5.1: гудок, визг шин, удар ----------
d = 1.2; tt = np.arange(int(d * SR)) / SR
horn = (np.sign(np.sin(2 * np.pi * 415 * tt)) + np.sign(np.sin(2 * np.pi * 523 * tt))) * 0.5
horn = lp(horn, 0.15) * np.linspace(0.3, 1, len(tt)) * env(len(tt), 0.02, 0.05)
add(horn, 3.75, 0.25)
d = 0.95; tt = np.arange(int(d * SR)) / SR
scr = np.sin(2 * np.pi * (2400 + 300 * np.sin(2 * np.pi * 9 * tt)) * tt) * (0.6 + 0.4 * rnd.random(len(tt)))
add(scr * env(len(tt), 0.05, 0.05) * np.linspace(0.4, 1, len(tt)), 4.15, 0.09)
d = 2.0; tt = np.arange(int(d * SR)) / SR
crash = rnd.normal(0, 1, len(tt)) * np.exp(-tt * 5) + np.sin(2 * np.pi * (40 + 60 * np.exp(-tt * 8)) * tt) * np.exp(-tt * 3) * 2
add(crash, 5.05, 0.5)
# звон в ушах
d = 2.6; tt = np.arange(int(d * SR)) / SR
add(np.sin(2 * np.pi * 3900 * tt) * np.exp(-tt * 1.2) * env(len(tt), 0.1, 0.4), 5.1, 0.05)

# ---------- 5.1–20: тревожная грустная тема в квартире ----------
drone = pad([hz(45), hz(52), hz(57)], DUR - 5.4, vib=0.002)
add(drone, 5.4, 0.16)
piano = [(6.2, 69), (7.2, 72), (8.2, 76), (9.6, 74), (10.6, 72), (11.6, 71), (12.8, 69), (13.8, 72), (15.1, 76), (15.8, 77), (16.6, 76), (17.4, 74), (18.4, 72), (19.2, 69)]
for st, n in piano:
    add(note(hz(n), 2.2, (1, .45, .2, .1), 2.2), st, 0.12, 0.25)
    add(note(hz(n - 12), 2.2, (1, .3), 2.0), st, 0.07, -0.25)
add(pad([hz(64), hz(69), hz(72)], 5.4, vib=0.004), 15.0, 0.07)  # струнные под девочку
# часы тикают
for k in range(int(5.6 * 2), int(15.0 * 2)):
    tick = rnd.normal(0, 1, int(0.012 * SR)) * np.exp(-np.arange(int(0.012 * SR)) / SR * 400)
    add(tick, k / 2, 0.10 if k % 2 else 0.07, 0.5)
# сердцебиение
for st in np.arange(8.1, 12.6, 0.85):
    for o, g in ((0, 1), (0.18, 0.7)):
        tt = np.arange(int(0.2 * SR)) / SR
        add(np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 22), st + o, 0.5 * g)
# скрип двери перед девочкой
d = 0.9; tt = np.arange(int(d * SR)) / SR
creak = np.sin(2 * np.pi * (300 + 180 * tt + 40 * np.sin(2 * np.pi * 23 * tt)) * tt) * (0.5 + 0.5 * rnd.random(len(tt)))
add(lp(creak, 0.3) * env(len(tt), 0.05, 0.2), 14.75, 0.05, 0.6)

# ---------- озвучка + приглушение музыки под речь ----------
music = np.stack([L, R]); voice = np.zeros(N)
for l in json.load(open(os.path.join(ROOT, "build", "lines.json"))):
    with wave.open(l["file"]) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    i = int(l["start"] * SR); j = min(N, i + len(x)); voice[i:j] += x[: j - i]
duck = lp(np.abs(voice) > 0.02, 0.0005).astype(np.float64)
duck = 1 - 0.45 * np.clip(duck * 3, 0, 1)
music *= duck
music /= max(1e-9, np.abs(music).max()) / 0.45
voice /= max(1e-9, np.abs(voice).max()) / 0.9
mix = music + voice
fade = int(0.35 * SR); mix[:, -fade:] *= np.linspace(1, 0, fade)
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open(os.path.join(ROOT, "build", "audio.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
print("audio ok", DUR, "s")

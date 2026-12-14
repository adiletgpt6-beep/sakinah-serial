#!/usr/bin/env python3
"""Музыка и SFX для «Чакыруу» 3-бөлүм (синтез кодом) + сведение с озвучкой -> build/ep02/audio.wav"""
import json, os, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = "ep03"; SR = 44100; OFF = 0.0; DUR = 59.9; N = int(SR * (OFF + DUR))  # OFF — заставка сериала
rnd = np.random.default_rng(3)
L = np.zeros(N); R = np.zeros(N)
def add(sig, st, g=1.0, pan=0.0):
    i = int((st + OFF) * SR); j = min(N, i + len(sig))
    if j <= i or i < 0: return
    s = sig[: j - i] * g; L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
def T(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.01, r=0.2):
    e = np.ones(n); ai, ri = int(a * SR), int(r * SR)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    if ri: e[-ri:] *= np.linspace(1, 0, ri)
    return e
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, k):
    y = np.empty_like(x); a = 0.0
    for i in range(len(x)): a += k * (x[i] - a); y[i] = a
    return y
def pluck(f, d=0.9, bright=0.5):  # Karplus-Strong — звучит как комуз
    n = int(d * SR); p = max(2, int(SR / f)); buf = rnd.uniform(-1, 1, p); out = np.empty(n)
    for i in range(n):
        out[i] = buf[i % p]; nxt = buf[(i + 1) % p]
        buf[i % p] = 0.497 * (buf[i % p] + nxt)
    return out * env(n, 0.002, 0.05)
def pad(fs, d, a=0.5):
    t = T(d); s = sum(np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2.004 * t) for f in fs) / len(fs)
    return s * env(len(t), a, a)
def kick(): t = T(0.3); return np.sin(2 * np.pi * (45 + 100 * np.exp(-30 * t)) * t) * np.exp(-10 * t)
def hat(): n = int(0.05 * SR); return rnd.normal(0, 1, n) * np.exp(-np.arange(n) / SR * 90)
def noise(d, k=0.2): return lp(rnd.normal(0, 1, int(d * SR)), k)

def ding(st, g=0.12, f=1760): t = T(1.0); add(np.sin(2 * np.pi * f * t) * np.exp(-6 * t), st, g)
def clink(st, g=0.3):
    t = T(0.6); add((np.sin(2 * np.pi * 2900 * t) + 0.6 * np.sin(2 * np.pi * 4350 * t) + 0.4 * np.sin(2 * np.pi * 6100 * t)) * np.exp(-9 * t), st, g)
# --- 0–6 напоминание: мечтательная арфа -> скрип «Эмне?!» ---
add(pad([hz(65), hz(69), hz(72), hz(76)], 4.4, 0.8), 0, 0.12)
for i, m in enumerate([77, 81, 84, 88, 84, 81, 77, 81, 84, 89]): add(pluck(hz(m), 1.0), 0.1 + i * 0.42, 0.13, (i % 2) - 0.5)
t = T(0.45); add(lp(rnd.normal(0, 1, len(t)), 0.3) * np.sin(2 * np.pi * (14 - 20 * t) * t) * env(len(t), 0.005, 0.1), 4.25, 0.5)
# --- 6–17.1 драма: грустный минорный пэд + медленный комуз ---
add(pad([hz(45), hz(52), hz(57), hz(60)], 6.0, 1.2), 6.0, 0.13); add(pad([hz(41), hz(48), hz(53), hz(57)], 5.4, 1.0), 11.8, 0.13)
for i, m in enumerate([69, 72, 76, 74, 72, 69, 67, 69, 72, 71, 69, 64]): add(pluck(hz(m), 1.4), 6.2 + i * 0.85, 0.12, 0.2)
clink(15.95, 0.24); clink(16.25, 0.12)  # кольцо падает на стол
# --- 17.1 «Токтогула!» — стоп + бодрый комуз (админка) ---
add(kick()[:int(0.25 * SR)] * 2 + noise(0.25, 0.3) * np.exp(-12 * T(0.25)), 17.1, 0.45)
bpm = 120; b = 60 / bpm; riff = [69, 72, 74, 76, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 74]
for i in range(int((29.1 - 17.6) / (b / 2))):
    st = 17.6 + i * b / 2
    add(pluck(hz(riff[i % 16]), 0.5, 0.5), st, 0.12, -0.2)
    if i % 2 == 0: add(kick(), st, 0.26 if i % 4 == 0 else 0.12)
    add(pluck(hz([45, 45, 43, 41][(i // 8) % 4]), 0.5), st, 0.1 if i % 4 == 0 else 0)
add(noise(0.35, 0.6) * env(int(0.35 * SR), 0.2, 0.1), 21.5, 0.3)  # свуш на крупный план
for st in (22.0, 22.7): add(np.sin(2 * np.pi * 1200 * T(0.08)) * np.exp(-40 * T(0.08)), st, 0.25)
ding(28.9, 0.14)
# --- 29.3–42 облегчение и примирение: весёлый бас, потом нежность ---
bpm = 128; b = 60 / bpm
for i in range(int((37.0 - 29.3) / b)):
    st = 29.3 + i * b
    add(pluck(hz([50, 57, 53, 55][(i // 4) % 4] + (12 if i % 2 else 0)), 0.4), st, 0.22)
    if i % 2 == 0: add(kick(), st, 0.28)
    add(hat(), st + b / 2, 0.05, 0.3)
add(pad([hz(62), hz(66), hz(69), hz(74)], 4.9, 0.8), 37.2, 0.12)
for i, m in enumerate([74, 78, 81, 86, 83, 81, 78, 81, 86, 90]): add(pluck(hz(m), 1.0), 37.3 + i * 0.45, 0.12, (i % 2) - 0.5)
for k, m in enumerate([88, 93, 98]): add(np.sin(2 * np.pi * hz(m) * T(0.9)) * np.exp(-5 * T(0.9)), 41.3 + k * 0.08, 0.13)  # «звёздочка»
# --- 42–48 звонок: рингтон, тревожный пэд ---
for k in range(2):
    for j, m in enumerate([84, 88, 91, 88]): add(np.sin(2 * np.pi * hz(m) * T(0.12)) * env(int(0.12 * SR), 0.005, 0.04), 42.0 + k * 0.45 + j * 0.1, 0.12)
add(pad([hz(46), hz(49), hz(53)], 5.2, 1.0), 42.9, 0.12)
# --- 48 «Кантип?!»: удар + дун-дун ---
add(kick() * 2.2, 48.05, 0.55); add(noise(0.6, 0.2) * np.exp(-5 * T(0.6)), 48.05, 0.3)
t = T(0.45); add(np.sin(2 * np.pi * (300 + 900 * t) * t) * env(len(t), 0.01, 0.1), 48.2, 0.1)
# --- 50–59.9 студия ---
add(pad([hz(62), hz(66), hz(69), hz(74)], 5.2, 0.6), 50.0, 0.11); add(pad([hz(59), hz(62), hz(66), hz(71)], 5.0, 0.6), 54.9, 0.11)
for i, m in enumerate([74, 78, 81, 78, 76, 74, 78, 86, 83, 81, 78, 76, 74, 78, 81, 86]): add(pluck(hz(m), 1.0), 50.1 + i * 0.6, 0.18, 0.2)
for st in (52.2, 54.3): add(np.sin(2 * np.pi * 1320 * T(0.3)) * np.exp(-12 * T(0.3)), st, 0.12)
for k, m in enumerate([88, 93]): add(np.sin(2 * np.pi * hz(m) * T(0.8)) * np.exp(-5 * T(0.8)), 57.45 + k * 0.09, 0.16)
music = np.stack([L, R]); voice = np.zeros(N)
for l in json.load(open(os.path.join(ROOT, "build", EP, "lines.json"))):
    with wave.open(l["file"]) as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    x = x / (np.abs(x).max() + 1e-9) * 0.85
    i = int((l["start"] + OFF) * SR); j = min(N, i + len(x)); voice[i:j] += x[: j - i]
duck = 1 - 0.5 * np.clip(lp((np.abs(voice) > 0.02).astype(float), 0.0005) * 3, 0, 1)
music *= duck; music /= np.abs(music).max() / 0.42
mix = music + voice; f = int(0.4 * SR); mix[:, -f:] *= np.linspace(1, 0, f)
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open(os.path.join(ROOT, "build", EP, "audio.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
print("audio ok")

#!/usr/bin/env python3
"""Музыка и SFX для «Чакыруу» 2-бөлүм (синтез кодом) + сведение с озвучкой -> build/ep02/audio.wav"""
import json, os, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = "ep02"; SR = 44100; OFF = 0.0; DUR = 53.9; N = int(SR * (OFF + DUR))  # OFF — заставка сериала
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

# --- 0–4 напоминание: ночная тревога + пинг уведомления ---
add(pad([hz(38), hz(45)], 4.0, 0.8), 0, 0.16)
add(np.sin(2 * np.pi * 1320 * T(0.4)) * np.exp(-8 * T(0.4)) + np.sin(2 * np.pi * 1760 * T(0.4)) * np.exp(-8 * T(0.4)), 0.15, 0.13)
# --- 4–13.2 утро: нервный комедийный бас + тиканье ---
bpm = 110; b = 60 / bpm
for i in range(int((13.0 - 4.0) / b)):
    st = 4.0 + i * b
    add(pluck(hz([45, 45, 48, 47][(i // 4) % 4] + (12 if i % 2 else 0)), 0.4), st, 0.2)
    add(hat() * 0.6, st + b / 2, 0.08, 0.4)
add(pad([hz(57), hz(60), hz(64)], 4.6, 0.6), 8.6, 0.08)
add(kick()[:int(0.25 * SR)] * 2 + noise(0.25, 0.3) * np.exp(-12 * T(0.25)), 13.0, 0.5)  # дверь хлопнула
# --- 13.2–17 звонок ---
for k in range(2):  # гудки
    add(np.sin(2 * np.pi * 425 * T(0.35)) * env(int(0.35 * SR), 0.01, 0.05), 13.25 + k * 0.5, 0.1)
add(pad([hz(50), hz(53), hz(57)], 3.8, 0.5), 13.2, 0.1)
# --- 17–25.6 Дос и админка: бодрый комуз ---
bpm = 120; b = 60 / bpm; riff = [69, 72, 74, 76, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 74]
for i in range(int((25.4 - 17.0) / (b / 2))):
    st = 17.0 + i * b / 2
    add(pluck(hz(riff[i % 16]), 0.5, 0.5), st, 0.13, -0.2)
    if i % 2 == 0: add(kick(), st, 0.28 if i % 4 == 0 else 0.14)
    add(pluck(hz([45, 45, 43, 41][(i // 8) % 4]), 0.5), st, 0.11 if i % 4 == 0 else 0)
add(noise(0.35, 0.6) * env(int(0.35 * SR), 0.2, 0.1), 18.75, 0.3)  # свуш на крупный план
for st in (19.0, 20.0, 21.8): add(np.sin(2 * np.pi * 1200 * T(0.08)) * np.exp(-40 * T(0.08)), st, 0.25)  # клики UI
t = T(1.0); add(np.sin(2 * np.pi * 1760 * t) * np.exp(-6 * t), 24.2, 0.12)  # «дзынь» — апаң!
# --- 25.6 «Апам?!» ---
t = T(0.5); add(np.sin(2 * np.pi * (300 + 900 * t) * t) * env(len(t), 0.01, 0.1), 25.7, 0.12)
# --- 27.2–36.4 апа: весёлый прыгающий бас ---
bpm = 128; b = 60 / bpm
for i in range(int((36.2 - 27.2) / b)):
    st = 27.2 + i * b
    add(pluck(hz([50, 57, 53, 55][(i // 4) % 4] + (12 if i % 2 else 0)), 0.4), st, 0.24)
    if i % 2 == 0: add(kick(), st, 0.3)
    add(hat(), st + b / 2, 0.05, 0.3)
add(pad([hz(62), hz(66), hz(69)], 3.0, 0.5), 33.2, 0.1)  # облегчение
# --- 36.4–41.1 мечтательно: арфа ---
add(pad([hz(65), hz(69), hz(72), hz(76)], 4.8, 0.8), 36.4, 0.12)
for i, m in enumerate([77, 81, 84, 88, 84, 81, 77, 81, 84, 89]): add(pluck(hz(m), 1.0), 36.5 + i * 0.42, 0.13, (i % 2) - 0.5)
# --- 41.1 «Эмне?!»: скрип пластинки, тишина, глоток ---
t = T(0.45); add(lp(rnd.normal(0, 1, len(t)), 0.3) * np.sin(2 * np.pi * (14 - 20 * t) * t) * env(len(t), 0.005, 0.1), 41.05, 0.5)
t = T(0.25); add(np.sin(2 * np.pi * (180 - 120 * t / 0.25) * t) * env(len(t), 0.01, 0.1), 42.75, 0.35)  # «глоть»
# --- 44–53.9 студия (как в 1-бөлүм) ---
add(pad([hz(62), hz(66), hz(69), hz(74)], 5.2, 0.6), 44.0, 0.11); add(pad([hz(59), hz(62), hz(66), hz(71)], 5.0, 0.6), 48.9, 0.11)
for i, m in enumerate([74, 78, 81, 78, 76, 74, 78, 86, 83, 81, 78, 76, 74, 78, 81, 86]): add(pluck(hz(m), 1.0), 44.1 + i * 0.6, 0.18, 0.2)
for st in (46.2, 48.3): add(np.sin(2 * np.pi * 1320 * T(0.3)) * np.exp(-12 * T(0.3)), st, 0.12)
for k, m in enumerate([88, 93]): add(np.sin(2 * np.pi * hz(m) * T(0.8)) * np.exp(-5 * T(0.8)), 51.45 + k * 0.09, 0.16)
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

#!/usr/bin/env python3
"""Музыка и SFX для «Чакыруу» 1-бөлүм (синтез кодом) + сведение с озвучкой -> build/ep01/audio.wav"""
import json, os, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = "ep01"; SR = 44100; DUR = 67.5; N = int(SR * DUR)
rnd = np.random.default_rng(3)
L = np.zeros(N); R = np.zeros(N)
def add(sig, st, g=1.0, pan=0.0):
    i = int(st * SR); j = min(N, i + len(sig))
    if j <= i: return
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

# ================= v2 таймлайн (67.5 с) =================
def boom(d=1.6, f0=38): t = T(d); return lp(np.sin(2 * np.pi * (f0 + 60 * np.exp(-6 * t)) * t) * np.exp(-2.2 * t) + 0.4 * rnd.normal(0, 1, len(t)) * np.exp(-9 * t), 0.2)
def whoosh(d=0.6, up=True): t = T(d); e = (t / d) ** 2 if up else (1 - t / d) ** 2; return lp(rnd.normal(0, 1, len(t)), 0.12) * e
def ping(f=1320, d=0.5): t = T(d); return (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-7 * t)
def buzz(d=0.45): t = T(d); return np.sign(np.sin(2 * np.pi * 150 * t)) * (np.sin(2 * np.pi * 16 * t) > 0) * env(len(t), 0.01, 0.05)
def click(f=1800): t = T(0.04); return np.sin(2 * np.pi * f * t) * np.exp(-90 * t) + rnd.normal(0, 0.3, len(t)) * np.exp(-120 * t)
def heart(st, en, bpm=74, g=0.5):
    b = 60 / bpm; k = st
    while k < en: add(kick(), k, g); add(kick(), k + 0.22, g * 0.6); k += b
# --- 0–6.5 зал тоя: тёплый пэд, комуз, гул гостей ---
add(pad([hz(62), hz(66), hz(69)], 3.0, 0.4), 0, 0.12)
add(noise(6.5, 0.03) * env(int(6.5 * SR), 0.5, 1.0), 0, 0.35)  # гул зала
for i, m in enumerate([74, 76, 78, 81, 78, 76]): add(pluck(hz(m), 1.0), 0.2 + i * 0.36, 0.2, 0.2)
add(buzz(), 1.2, 0.08); add(ping(), 1.3, 0.16)
add(pad([hz(50), hz(53)], 4.8, 0.8), 1.7, 0.14)  # тревожный бас
heart(1.9, 6.2)
# --- 6.5 титр ---
add(whoosh(0.5), 6.0, 0.35); add(boom(2.0), 6.5, 0.9)
for k in range(9): add(click(2400), 7.2 + k * 0.067, 0.2)
# --- 8.6–26.8 офис: бодрый грув ---
add(kick()[:int(0.25 * SR)] * 2 + noise(0.25, 0.3) * np.exp(-12 * T(0.25)), 8.6, 0.55)  # дверь
bpm = 120; b = 60 / bpm; riff = [69, 72, 74, 76, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 74]
for i in range(int((26.7 - 9.0) / (b / 2))):
    st = 9.0 + i * b / 2
    add(pluck(hz(riff[i % 16]), 0.5), st, 0.11, -0.2)
    if i % 2 == 0: add(kick(), st, 0.28 if i % 4 == 0 else 0.14)
    if i % 4 == 2: add(noise(0.12, 0.6) * np.exp(-25 * T(0.12)), st, 0.16)
    add(hat(), st, 0.04, 0.3)
    add(pluck(hz([45, 45, 43, 41][(i // 8) % 4]), 0.5), st, 0.12 if i % 4 == 0 else 0)
for k in range(12): add(click(1500 + (k % 3) * 200), 18.5 + k * 0.067, 0.14)  # печать имени
add(click(900), 19.45, 0.35); add(ping(1568, 0.6), 19.6, 0.14)  # «Чакыруу түзүү» + тост
for st in (20.15, 21.9, 22.55, 23.55): add(whoosh(0.3, False), st, 0.12)  # свайпы
add(click(900), 22.9, 0.3); add(click(900), 24.1, 0.3); add(ping(1760, 0.6), 24.15, 0.14)
for k in range(16): add(click(2600), 25.0 + k * 0.07 * (1 + k * 0.05), 0.12)  # скролл списка
add(boom(1.0, 55), 26.1, 0.45); add(lp(rnd.normal(0, 1, int(0.4 * SR)), 0.4) * np.exp(-6 * T(0.4)), 26.15, 0.1)  # стоп + маркер
# --- 26.8–35.8 холод: стинг, дрон, часы ---
add(boom(2.2, 34), 26.8, 0.8); add(whoosh(0.4, False), 26.8, 0.3)
add(pad([hz(38), hz(45), hz(50)], 7.0, 1.2), 26.9, 0.2)
for k in range(int(27.0 * 2), int(33.4 * 2)): add(click(3000) * 0.7, k / 2, 0.13, 0.5)
add(whoosh(1.2), 33.5, 0.3)
for k in range(18): add(ping(1800 + (k % 5) * 220, 0.25), 33.7 + k * 0.08, 0.05, (k % 3) - 1)
add(ping(1046, 1.0), 35.3, 0.18)
add(pad([hz(57), hz(60), hz(64)], 2.6, 0.6), 35.8, 0.12)
# --- 38.2–49.6 ночь ---
add(pad([hz(36), hz(43)], 11.4, 1.5), 38.2, 0.2)
for k in range(int(38.3 * 1), int(42.3 * 1)): add(click(4200) * 0.6, k + 0.5, 0.08)
add(buzz(), 39.0, 0.12); add(buzz(), 39.6, 0.1); add(ping(1320, 0.6), 40.05, 0.2)
add(whoosh(0.35), 41.15, 0.15)
heart(42.4, 47.8, 84, 0.55)
t = T(1.1); add(np.sin(2 * np.pi * (180 + 70 * np.sin(2 * np.pi * 3 * t) + 40 * t) * t) * env(len(t), 0.1, 0.3) * 0.5, 44.3, 0.18)  # скрип двери
add(boom(1.8, 32), 47.9, 0.95); add(ping(2400, 1.4) * 0.6, 47.9, 0.1)
# --- 49.6–55.2 ночной офис: нарастание, лог, глитч ---
t = T(5.4); add(np.sin(2 * np.pi * (40 + 30 * t / 5.4) * t) * (t / 5.4) ** 2, 49.6, 0.45)
heart(50.0, 54.4, 96, 0.35)
add(click(1500), 53.7, 0.3)
g = rnd.normal(0, 1, int(0.45 * SR)) * (np.sin(2 * np.pi * 37 * T(0.45)) > 0); add(g, 54.55, 0.22)
add(boom(1.0, 40), 55.0, 0.8)
for k, st in enumerate([55.3, 55.75, 56.2]):
    t = T(1.4 if k == 2 else 0.4); s2 = (np.sin(2 * np.pi * hz(36 - k) * t) + 0.6 * np.sign(np.sin(2 * np.pi * hz(48 - k) * t))) * np.exp(-2.5 * t)
    add(lp(s2, 0.15), st, 0.5)
# --- 57.7–67.5 тёплый аутро ---
add(pad([hz(62), hz(66), hz(69), hz(74)], 9.8, 0.8), 57.7, 0.11)
for i, m in enumerate([74, 78, 81, 78, 76, 74, 78, 86, 81, 78, 76, 74, 76, 78]): add(pluck(hz(m), 1.0), 57.8 + i * 0.66, 0.17, 0.2)
for i in range(int((67.0 - 57.8) / 0.5)): add(kick(), 57.8 + i * 0.5, 0.12 if i % 2 == 0 else 0); add(hat(), 57.8 + i * 0.5 + 0.25, 0.035)
add(ping(1568, 0.8), 60.4, 0.12)  # плашка WhatsApp

music = np.stack([L, R]); voice = np.zeros(N)
for l in json.load(open(os.path.join(ROOT, "build", EP, "lines.json"))):
    with wave.open(l["file"]) as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    x = x / (np.abs(x).max() + 1e-9) * 0.85
    i = int(l["start"] * SR); j = min(N, i + len(x)); voice[i:j] += x[: j - i]
duck = 1 - 0.5 * np.clip(lp((np.abs(voice) > 0.02).astype(float), 0.0005) * 3, 0, 1)
music *= duck; music /= np.abs(music).max() / 0.42
mix = music + voice; f = int(0.4 * SR); mix[:, -f:] *= np.linspace(1, 0, f)
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open(os.path.join(ROOT, "build", EP, "audio.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
print("audio ok")

#!/usr/bin/env python3
"""Музыка и SFX для «Чакыруу» 6-бөлүм (синтез кодом) + сведение с озвучкой -> build/ep02/audio.wav"""
import json, os, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = "ep10"; SR = 44100; OFF = 0.0; DUR = 64.7; N = int(SR * (OFF + DUR))  # OFF — заставка сериала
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

def studio_cues(st):
    add(pad([hz(62), hz(66), hz(69), hz(74)], 5.2, 0.6), st, 0.11); add(pad([hz(59), hz(62), hz(66), hz(71)], 5.0, 0.6), st + 4.9, 0.11)
    for i, m in enumerate([74, 78, 81, 78, 76, 74, 78, 86, 83, 81, 78, 76, 74, 78, 81, 86]): add(pluck(hz(m), 1.0), st + 0.1 + i * 0.6, 0.18, 0.2)
    for s2 in (st + 2.2, st + 4.3): add(np.sin(2 * np.pi * 1320 * T(0.3)) * np.exp(-12 * T(0.3)), s2, 0.12)
    for k, m in enumerate([88, 93]): add(np.sin(2 * np.pi * hz(m) * T(0.8)) * np.exp(-5 * T(0.8)), st + 7.45 + k * 0.09, 0.16)
def komuz_groove(a, b, bpm=120, g=1.0, root=[45, 45, 43, 41]):
    bb = 60 / bpm; riff = [69, 72, 74, 76, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 74]
    for i in range(int((b - a) / (bb / 2))):
        st = a + i * bb / 2
        add(pluck(hz(riff[i % 16]), 0.5, 0.5), st, 0.12 * g, -0.2)
        if i % 2 == 0: add(kick(), st, (0.26 if i % 4 == 0 else 0.12) * g)
        add(pluck(hz(root[(i // 8) % 4]), 0.5), st, (0.1 if i % 4 == 0 else 0) * g)
def comic_bass(a, b, bpm=110, notes=[45, 45, 48, 47], g=1.0):
    bb = 60 / bpm
    for i in range(int((b - a) / bb)):
        st = a + i * bb
        add(pluck(hz(notes[(i // 4) % 4] + (12 if i % 2 else 0)), 0.4), st, 0.2 * g)
        add(hat() * 0.6, st + bb / 2, 0.07 * g, 0.4)
def happy_bass(a, b): 
    bb = 60 / 128
    for i in range(int((b - a) / bb)):
        st = a + i * bb
        add(pluck(hz([50, 57, 53, 55][(i // 4) % 4] + (12 if i % 2 else 0)), 0.4), st, 0.22)
        if i % 2 == 0: add(kick(), st, 0.28)
        add(hat(), st + bb / 2, 0.05, 0.3)
def ringtone(st, n=2):
    for k in range(n):
        for j, m in enumerate([84, 88, 91, 88]): add(np.sin(2 * np.pi * hz(m) * T(0.12)) * env(int(0.12 * SR), 0.005, 0.04), st + k * 0.45 + j * 0.1, 0.12)
def hit(st, g=0.5): add(kick() * 2.2, st, g); add(noise(0.6, 0.2) * np.exp(-5 * T(0.6)), st, g * 0.55)
def scratch(st): t = T(0.45); add(lp(rnd.normal(0, 1, len(t)), 0.3) * np.sin(2 * np.pi * (14 - 20 * t) * t) * env(len(t), 0.005, 0.1), st, 0.5)
def whoosh(st): add(noise(0.35, 0.6) * env(int(0.35 * SR), 0.2, 0.1), st, 0.3)
def click(st): add(np.sin(2 * np.pi * 1200 * T(0.08)) * np.exp(-40 * T(0.08)), st, 0.25)
def ding(st, g=0.12, f=1760): t = T(1.0); add(np.sin(2 * np.pi * f * t) * np.exp(-6 * t), st, g)
def tense_pad(st, d): add(pad([hz(46), hz(49), hz(53)], d, 1.0), st, 0.12)
def sms(st): ding(st, 0.12, 1320); ding(st + 0.12, 0.1, 1760)
def knock(st):
    for k in range(2): add(kick() * 1.6, st + k * 0.22, 0.45); add(noise(0.12, 0.5) * np.exp(-30 * T(0.12)), st + k * 0.22, 0.3)
def applause(a, d, g=0.12):
    x = sum(lp(rnd.normal(0, 1, int(d * SR)), 0.5) * (np.sin(2 * np.pi * (6 + i) * T(d)) > 0.6) for i in range(5)); add(x * env(len(x), 0.3, 1.0), a, g)

tense_pad(0, 8.8); hit(9.0, 0.3)
applause(9.0, 3.0, 0.14); komuz_groove(9.1, 35.8, 124, 0.9); for_k = [clink(c, 0.25) for c in (15.5, 21.3, 26.2, 31.1)]
applause(34.6, 1.6, 0.1)
happy_bass(35.9, 44.3); for_k = [ding(35.9 + c, 0.1, 1760) for c in (3.2, 3.9, 4.6, 5.4)]; ding(42.6, 0.12, 2093)
add(pad([hz(62), hz(66), hz(69), hz(74)], 5.6, 0.6), 44.4, 0.12)
add(pad([hz(62), hz(66), hz(69), hz(74)], 2.4, 0.6), 50.6, 0.1); click(51.35); add(noise(0.18, 0.7) * np.exp(-18 * T(0.18)), 51.4, 0.35); applause(51.5, 1.3, 0.12)
studio_cues(52.8); applause(61.0, 3.5, 0.1)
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

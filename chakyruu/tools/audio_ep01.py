#!/usr/bin/env python3
"""Музыка и SFX для «Чакыруу» 1-бөлүм (синтез кодом) + сведение с озвучкой -> build/ep01/audio.wav"""
import json, os, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = "ep01"; SR = 44100; OFF = 2.5; DUR = 66.8; N = int(SR * (OFF + DUR))  # OFF — заставка сериала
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

# --- 0–9.4 романтика: пэд + комуз ---
add(pad([hz(62), hz(66), hz(69)], 5.2), 0, 0.12); add(pad([hz(59), hz(62), hz(66)], 5.0), 4.6, 0.12)
mel = [74, 76, 78, 81, 78, 76, 74, 76, 78, 76, 74, 71]
for i, m in enumerate(mel): add(pluck(hz(m), 1.2), 0.4 + i * 0.72, 0.22, 0.2)
for k in range(8): add(np.sin(2 * np.pi * hz(86 + (k % 4) * 2) * T(1.5)) * np.exp(-3 * T(1.5)), 4.7 + k * 0.12, 0.05, (k % 2) - 0.5)  # блёстки на «Ооба!»
# --- 9.4–19 комедия: прыгающий бас ---
bpm = 128; b = 60 / bpm
for i in range(int((19.0 - 9.4) / b)):
    st = 9.4 + i * b
    add(pluck(hz([50, 57, 53, 55][(i // 4) % 4] + (12 if i % 2 else 0)), 0.4), st, 0.28)
    if i % 2 == 0: add(kick(), st, 0.35)
    add(hat(), st + b / 2, 0.06, 0.3)
t = T(0.7); brass = sum(np.sign(np.sin(2 * np.pi * hz(m) * t)) for m in (62, 66, 69, 74)) / 4
add(lp(brass, 0.2) * env(len(t), 0.01, 0.4), 11.2, 0.35)  # «600!»
t = T(0.5); add(np.sin(2 * np.pi * (300 + 900 * t) * t) * env(len(t), 0.01, 0.1), 13.7, 0.12)  # «боинг» удивления
# --- 19–33.6 ошибка в приглашении ---
add(pad([hz(57), hz(60), hz(64)], 14.6, 1.0), 19.0, 0.08)
for k in range(int(19.2 * 2), int(29.4 * 2)): add(hat() * 0.6, k / 2, 0.12, 0.5)  # тиканье
t = T(1.2); add((np.sin(2 * np.pi * hz(45) * t) + 0.5 * np.sin(2 * np.pi * hz(46) * t)) * np.exp(-1.5 * t), 22.0, 0.5)  # саспенс-удар
t = T(1.0); add(np.sin(2 * np.pi * 1760 * t) * np.exp(-6 * t), 23.2, 0.12)  # обводка маркером «дзынь»
for i in range(16): add(noise(0.18, 0.5) * env(int(0.18 * SR), 0.01, 0.1), 29.5 + 0.3 + i * 0.18, 0.18, 0.3)  # шелест бумаги
for k, m in enumerate([55, 54, 53, 52]):  # грустный тромбон
    d = 0.45 if k < 3 else 1.1; t = T(d); f = hz(m) * (1 + 0.01 * np.sin(2 * np.pi * 6 * t) * (k == 3))
    add(lp(np.sign(np.sin(2 * np.pi * f * t)), 0.08) * env(len(t), 0.03, 0.1), 32.0 + k * 0.42, 0.25)
# --- 33.6–46.6 друг-спаситель: бодрый комуз + бит ---
add(kick()[:int(0.25 * SR)] * 2 + noise(0.25, 0.3) * np.exp(-12 * T(0.25)), 33.6, 0.5)  # хлопок двери
bpm = 120; b = 60 / bpm; riff = [69, 72, 74, 76, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 74]
for i in range(int((46.4 - 34.0) / (b / 2))):
    st = 34.0 + i * b / 2
    add(pluck(hz(riff[i % 16]), 0.5, 0.5), st, 0.14, -0.2)
    if i % 2 == 0: add(kick(), st, 0.3 if i % 4 == 0 else 0.15)
    if i % 4 == 2: add(noise(0.12, 0.6) * np.exp(-25 * T(0.12)), st, 0.18)
    add(pluck(hz([45, 45, 43, 41][(i // 8) % 4]), 0.5), st, 0.12 if i % 4 == 0 else 0)
add(noise(0.35, 0.6) * env(int(0.35 * SR), 0.2, 0.1), 39.75, 0.3)  # свуш на крупный план
for k, st in enumerate([38.7, 40.6, 41.25, 41.85]): add(np.sin(2 * np.pi * (900 + 300 * k) * T(0.08)) * np.exp(-40 * T(0.08)), st, 0.25)  # клики UI
add(noise(0.4, 0.7) * np.exp(-8 * T(0.4)), 43.0, 0.25)  # конфетти
# --- 46.6–56.9 ночь и драма ---
add(pad([hz(38), hz(45)], 10.3, 1.5), 46.6, 0.18)
t = T(0.5); add(np.sign(np.sin(2 * np.pi * 160 * t)) * (np.sin(2 * np.pi * 18 * t) > 0) * env(len(t), 0.01, 0.05), 47.1, 0.06)  # вибро
add(np.sin(2 * np.pi * 1320 * T(0.4)) * np.exp(-8 * T(0.4)) + np.sin(2 * np.pi * 1760 * T(0.4)) * np.exp(-8 * T(0.4)), 47.25, 0.15)  # пинг
t = T(3.4); add(np.sin(2 * np.pi * (40 + 25 * t / 3.4) * t) * (t / 3.4) ** 2, 50.8, 0.4)  # нарастание
for k, st in enumerate([54.4, 54.85, 55.3]):  # «дун-дун-дун»
    t = T(1.4 if k == 2 else 0.4); s = (np.sin(2 * np.pi * hz(36 - k) * t) + 0.6 * np.sign(np.sin(2 * np.pi * hz(48 - k) * t))) * np.exp(-2.5 * t)
    add(lp(s, 0.15), st, 0.55)
# --- 56.9–62 тёплый аутро ---
add(pad([hz(62), hz(66), hz(69), hz(74)], 5.2, 0.6), 56.9, 0.11); add(pad([hz(59), hz(62), hz(66), hz(71)], 5.0, 0.6), 61.8, 0.11)
for i, m in enumerate([74, 78, 81, 78, 76, 74, 78, 86, 83, 81, 78, 76, 74, 78, 81, 86]): add(pluck(hz(m), 1.0), 57.0 + i * 0.6, 0.18, 0.2)
for st in (59.1, 61.2): add(np.sin(2 * np.pi * 1320 * T(0.3)) * np.exp(-12 * T(0.3)), st, 0.12)  # появление строк плашки
for k, m in enumerate([88, 93]): add(np.sin(2 * np.pi * hz(m) * T(0.8)) * np.exp(-5 * T(0.8)), 64.35 + k * 0.09, 0.16)  # «жазылдыңыз» дзинь
# --- заставка сериала (до начала эпизода) ---
t = T(2.2); add((np.sin(2 * np.pi * 50 * t) * np.exp(-3 * t) + 0.4 * noise(2.2, 0.05)[:len(t)] * np.exp(-4 * t)), -OFF + 0.1, 0.6)  # удар
add(pad([hz(62), hz(69), hz(74), hz(78)], 2.4, 0.3), -OFF, 0.14)
for i, m in enumerate([62, 66, 69, 74, 78, 81]): add(pluck(hz(m), 1.2), -OFF + 0.15 + i * 0.09, 0.2, (i % 2) - 0.5)
t = T(1.2); add(sum(np.sin(2 * np.pi * hz(m) * t) for m in (93, 98, 100)) / 3 * np.exp(-3 * t), -OFF + 0.75, 0.1)  # блеск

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

#!/usr/bin/env python3
"""«Убада» ep16: музыка/SFX + озвучка -> build/ep16/audio.wav"""
import json, os
from ub_audio import *
setup("ep16")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep16", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("p00") + 1.2); ringtone(0.1, 1); sting(e("p00") + 1.0, 0.35)
sad_pad(e("p00") + 1.2, s("p06") - e("p00"), 0.1); heartbeat(e("p00") + 1.4, s("p02"), 96, 0.12); sad_komuz(s("p03"), e("p05"), 0.5)
happy_bass(s("p06"), e("p08") + 1.2); whoosh(s("p06") + 1.0); click(s("p06") + 1.9); click(s("p06") + 2.9); whoosh(s("p07") - 0.4); whoosh(s("p08") - 0.6)
for i in range(3): click(s("p08") - 0.4 + 0.9 + i * 0.7)
sad_pad(e("p08") + 1.2, s("p10") - e("p08") - 1.2, 0.09)
sting(s("p10") - 0.6, 0.5); heartbeat(s("p10") - 0.6, STU, 140, 0.25); sting(e("p10") + 0.15, 0.5); tense_pad(s("p10"), STU - s("p10"))
studio_cues(STU)
mixdown()

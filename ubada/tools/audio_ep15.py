#!/usr/bin/env python3
"""«Убада» 15-бөлүм: музыка/SFX + озвучка -> build/ep15/audio.wav"""
import json, os
from ub_audio import *
setup("ep15")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep15", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, 4.6); sting(4.4, 0.35)
sad_pad(4.6, e("o02") + 2.2 - 4.6, 0.09); heartbeat(4.8, s("o02"), 66, 0.1)
sad_pad(e("o02") + 2.2, e("o07") - e("o02"), 0.1); sad_komuz(s("o03"), e("o04") + 0.5, 0.5)
paper(en := e("o06") - 0.8); paper(e("o06") - 0.4)
add(pad([hz(60), hz(64), hz(67)], e("o07") - s("o06") + 1.0, 1.0), s("o06"), 0.08)
happy_bass(e("o07") + 2.2, s("o10") - 0.6); ding(s("o08") + 1.0, 0.06, 1760)
sting(s("o10") - 0.4, 0.45); tense_pad(s("o10") - 0.4, STU - s("o10") + 0.4); heartbeat(s("o10"), e("o10") + 1.0, 96, 0.18); sting(e("o10") + 0.15, 0.5)
studio_cues(STU)
mixdown()

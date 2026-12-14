#!/usr/bin/env python3
"""«Убада» ep23: музыка/SFX + озвучка -> build/ep23/audio.wav"""
import json, os
from ub_audio import *
setup("ep23")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep23", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("w00") + 0.8); sting(0.4, 0.3)
komuz_groove(e("w00") + 0.8, e("w02") + 2.2, 110, 0.6)
sad_pad(e("w02") + 2.2, e("w06") + 1.0 - e("w02") - 2.2, 0.08); sms(s("w06") - 0.3); click(s("w06"))
tense_pad(e("w06") + 1.0, STU - e("w06") - 1.0)
for k in range(3):
    door_slam(s("w07") - 1.7 + k * 0.35)
paper(s("w08") - 0.4); heartbeat(s("w08"), e("w10") + 1, 100, 0.2); sting(s("w09"), 0.4); sting(e("w10") + 0.15, 0.5)
studio_cues(STU)
mixdown()

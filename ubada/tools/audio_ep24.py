#!/usr/bin/env python3
"""«Убада» ep24: музыка/SFX + озвучка -> build/ep24/audio.wav"""
import json, os
from ub_audio import *
setup("ep24")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep24", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("x00") + 1.0); sting(0.4, 0.3)
sad_pad(e("x00") + 1.0, e("x02") + 2.2 - e("x00") - 1.0, 0.08)
happy_bass(e("x02") + 2.2, s("x06") - 0.4); whoosh(s("x03") - 0.5); click(s("x03") + 0.6); whoosh(s("x04") - 0.5); click(s("x04") + 0.5); whoosh(s("x05") - 0.5)
sms(s("x06") - 0.4); tense_pad(s("x06"), STU - s("x06")); sting(s("x07"), 0.35); door_slam(s("x08") - 0.8); heartbeat(s("x08"), e("x08") + 1, 100, 0.2); sting(e("x08") + 0.15, 0.5)
studio_cues(STU)
mixdown()

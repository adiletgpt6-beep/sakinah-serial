#!/usr/bin/env python3
"""«Убада» ep22: музыка/SFX + озвучка -> build/ep22/audio.wav"""
import json, os
from ub_audio import *
setup("ep22")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep22", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("v01") + 2.2); sting(0.4, 0.3)
happy_bass(e("v01") + 2.2, s("v06") - 0.3); whoosh(s("v03") - 0.4); click(s("v03") + 0.1); click(s("v03") + 2.8); whoosh(s("v04") - 0.5); click(s("v04") - 0.0)
ding(s("v06") - 0.3, 0.1, 1320); tense_pad(s("v06"), STU - s("v06")); heartbeat(s("v07"), e("v08") + 1, 110, 0.2); sting(s("v08"), 0.5); sting(e("v08") + 0.15, 0.5)
studio_cues(STU)
mixdown()

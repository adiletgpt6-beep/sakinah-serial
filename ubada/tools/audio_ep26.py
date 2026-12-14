#!/usr/bin/env python3
"""«Убада» ep26: музыка/SFX + озвучка -> build/ep26/audio.wav"""
import json, os
from ub_audio import *
setup("ep26")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep26", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("g00") + 0.8); sting(0.4, 0.3)
sad_pad(e("g00") + 0.8, e("g03") + 2.2 - e("g00") - 0.8, 0.08); ding(s("g02") + 1.0, 0.05, 1568)
happy_bass(e("g03") + 2.2, e("g07") + 2.0); whoosh(s("g05") - 0.5); click(s("g05") + 1.6); whoosh(s("g05") + 1.7); ding(s("g05") + 2.8, 0.07, 2093); whoosh(s("g06") - 0.4); click(s("g06") + 0.3); click(s("g06") + 1.6)
sad_pad(e("g07") + 2.2, STU - e("g07") - 2.2, 0.07); heartbeat(s("g09"), e("g09") + 1, 90, 0.2); sting(e("g09") + 0.15, 0.45)
studio_cues(STU)
mixdown()

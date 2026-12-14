#!/usr/bin/env python3
"""«Убада» ep25: музыка/SFX + озвучка -> build/ep25/audio.wav"""
import json, os
from ub_audio import *
setup("ep25")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep25", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("y00") + 1.0); sting(0.4, 0.3)
sad_pad(e("y00") + 1.0, e("y05") + 2.2 - e("y00") - 1.0, 0.08)
tense_pulse(e("y05") + 2.2, STU); rumble(s("y08") - 0.2, 1.8, 0.4); ringtone(s("y08") - 0.4, 1)
heartbeat(s("y08") + 1.6, e("y09") + 1, 120, 0.25); sting(s("y09"), 0.4); crash(e("y09") - 0.3, 0.3); sting(e("y09") + 0.15, 0.5)
studio_cues(STU)
mixdown()

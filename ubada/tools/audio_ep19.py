#!/usr/bin/env python3
"""«Убада» ep19: музыка/SFX + озвучка -> build/ep19/audio.wav"""
import json, os
from ub_audio import *
setup("ep19")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep19", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("s00") + 1.2); paper(0.3); sting(e("s00") + 1.0, 0.35)
tense_pulse(e("s00") + 1.2, e("s02") + 2.2, 0.6)
sad_pad(e("s02") + 2.2, e("s07") - e("s02"), 0.11); rumble(e("s02") + 2.2, 2.0, 0.15); sad_komuz(s("s04"), e("s07"), 0.5)
add(pad([hz(60), hz(64), hz(67)], e("s08") - e("s07"), 1.0), e("s07") + 2.2, 0.08); door_slam(e("s07") + 2.6)
sms(s("s09") - 0.2); sting(s("s09") + 1.5, 0.4); tense_pad(s("s09"), STU - s("s09")); heartbeat(s("s10"), e("s10") + 1, 96, 0.18); sting(e("s10") + 0.15, 0.5)
studio_cues(STU)
mixdown()

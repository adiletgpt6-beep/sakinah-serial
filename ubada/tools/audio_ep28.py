#!/usr/bin/env python3
"""«Убада» ep28: музыка/SFX + озвучка -> build/ep28/audio.wav"""
import json, os
from ub_audio import *
setup("ep28")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep28", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("i00") + 0.5); sting(0.4, 0.3)
tense_pad(e("i00") + 0.5, s("i02") - e("i00") - 0.5); ding(s("i02") + 0.6, 0.08, 1568); happy_bass(s("i02") + 0.6, e("i03") + 2.2)
komuz_groove(e("i03") + 2.2, e("i04") + 2.2, 110, 0.6)
happy_bass(e("i04") + 2.2, e("i08") + 2.0); whoosh(s("i06") - 0.5); whoosh(s("i06") + 1.7); click(s("i06") + 2.0); ding(s("i06") + 2.3, 0.06, 1568); ding(s("i06") + 2.6, 0.06, 1976)
whoosh(s("i07") - 0.4)
for k in range(4):
    click(s("i07") + 0.3 + k * 0.55)
tense_pulse(e("i08") + 2.2, STU); ringtone(s("i09") - 1.0, 1); heartbeat(s("i09"), e("i09") + 1, 100, 0.2); sting(e("i09") + 0.15, 0.5)
studio_cues(STU)
mixdown()

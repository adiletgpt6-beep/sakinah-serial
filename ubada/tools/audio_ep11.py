#!/usr/bin/env python3
"""«Убада» 11-бөлүм: музыка/SFX + озвучка -> build/ep11/audio.wav"""
import json, os
from ub_audio import *
setup("ep11")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep11", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, 6.0); sting(5.8, 0.3)
tense_pad(6.0, e("k03") + 2.0 - 6.0); ding(s("k01") + 0.1, 0.07, 1320); ding(s("k02") + 0.1, 0.07, 1480); heartbeat(s("k02") + 0.5, e("k03"), 72, 0.14)
add(pad([hz(57), hz(60), hz(64)], e("k09") - e("k03") + 0.5, 0.9), e("k03") + 2.0, 0.08)
sad_komuz(s("k06"), e("k09") + 1.5, 0.6)
tense_pad(e("k09") + 2.2, STU - e("k09") - 2.2); sms(s("k10") - 0.4); sting(e("k11") + 0.2, 0.5)
studio_cues(STU)
mixdown()

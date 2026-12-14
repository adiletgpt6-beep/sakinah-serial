#!/usr/bin/env python3
"""«Убада» ep27: музыка/SFX + озвучка -> build/ep27/audio.wav"""
import json, os
from ub_audio import *
setup("ep27")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep27", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, s("h01")); sting(0.4, 0.25)
sad_pad(s("h01"), e("h02") + 2.2 - s("h01"), 0.09, ((60, 64, 67), (65, 69, 72), (67, 71, 74), (60, 64, 67))); ding(s("h02"), 0.08, 2093)
komuz_groove(e("h02") + 2.2, e("h04") + 2.2, 110, 0.7); clink(s("h03") + 0.5)
tense_pad(e("h04") + 2.2, e("h06") + 2.2 - e("h04") - 2.2); ding(s("h06"), 0.05, 1568)
tense_pulse(e("h06") + 2.2, STU); sms(s("h07") - 0.4); heartbeat(s("h07"), e("h07") + 0.5, 90, 0.2)
ringtone(s("h09") - 0.9, 1); crash(s("h09") - 0.2, 0.3); sting(s("h09"), 0.4); sting(e("h09") + 0.15, 0.5)
studio_cues(STU)
mixdown()

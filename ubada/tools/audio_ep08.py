#!/usr/bin/env python3
"""«Убада» 8-бөлүм: музыка/SFX + озвучка -> build/ep08/audio.wav"""
import json, os
from ub_audio import *
setup("ep08")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep08", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
sad_pad(0.0, 6.0, 0.09); sting(5.6, 0.3)
sad_komuz(6.2, s("h02") - 0.4, 0.4)
ringtone(s("h02") - 0.4, 2); tense_pad(s("h03") - 0.3, e("h03") - s("h03") + 0.5); hit(e("h03"), 0.25)
comic_bass(s("h04"), s("h05") - 0.3, 110, [45, 45, 48, 47], 0.5)
happy_bass(s("h05") - 0.3, e("h06") + 0.3); whoosh(s("h05") - 0.4); click(s("h05") + 0.9); ding(s("h05") + 1.0, 0.06, 1760); whoosh(s("h06") - 0.4); ding(s("h06") + 2.8, 0.07, 2093)
sting(s("h07"), 0.3); tense_pulse(s("h07") + 0.5, e("h07") + 1.4, 0.6)
sad_pad(e("h07") + 1.6, s("h10") - e("h07") - 1.4, 0.08, ((60, 64, 67), (57, 60, 64)))
hit(s("h09") - 0.1, 0.25); rumble(s("h10") + 0.4, 2.8, 0.4); sad_komuz(s("h10") + 3.0, e("h10") + 1.4, 0.4, (69, 72, 74, 72, 69, 67, 64, 67))
tense_pad(e("h10") + 1.6, STU - e("h10") - 1.6); heartbeat(e("h10") + 2.0, s("h11") - 1.6, 76, 0.2)
for k in range(3): hit(s("h11") - 1.5 + k * 0.4, 0.22); click(s("h11") - 1.5 + k * 0.4)
sting(e("h11") + 0.15, 0.5)
studio_cues(STU)
mixdown()

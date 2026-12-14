#!/usr/bin/env python3
"""«Убада» 13-бөлүм: музыка/SFX + озвучка -> build/ep13/audio.wav"""
import json, os
from ub_audio import *
setup("ep13")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep13", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, 4.6); sting(4.4, 0.3)
tense_pad(4.6, s("m02") - 4.6); ding(s("m02") + 0.2, 0.08, 1320); click(s("m02") + 1.7)
add(pad([hz(57), hz(62), hz(65)], e("m03") + 2.2 - s("m02"), 0.8), s("m02"), 0.08)
sad_pad(e("m03") + 2.2, e("m07") - e("m03"), 0.1); sad_komuz(s("m04"), s("m05") + 0.4, 0.5)
rumble(s("m05") + 0.6, 2.0, 0.25); paper(s("m05") + 2.0); sting(s("m05") + 3.2, 0.3)
sad_komuz(s("m07"), e("m07") + 1.6, 0.55)
tense_pulse(e("m07") + 2.2, e("m09") + 2.0, 0.7)
tense_pad(e("m09") + 2.2, STU - e("m09") - 2.2); sting(s("m10") - 0.2, 0.45); heartbeat(s("m10"), e("m10"), 88, 0.16); sting(e("m10") + 0.15, 0.5)
studio_cues(STU)
mixdown()

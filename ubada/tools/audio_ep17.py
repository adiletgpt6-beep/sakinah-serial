#!/usr/bin/env python3
"""«Убада» ep17: музыка/SFX + озвучка -> build/ep17/audio.wav"""
import json, os
from ub_audio import *
setup("ep17")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep17", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("q00") + 1.2); heartbeat(0.0, e("q00") + 1.2, 140, 0.22); sting(e("q00") + 1.0, 0.35)
sad_pad(e("q00") + 1.2, s("q05") - e("q00") - 1.2, 0.1); heartbeat(e("q00") + 1.4, s("q05") - 1.6, 70, 0.1)
sad_komuz(s("q05") - 1.6, e("q07") + 1.5, 0.55); add(pad([hz(60), hz(64), hz(67)], e("q07") - s("q05") + 2.0, 1.0), s("q05"), 0.06)
sad_pad(e("q07") + 2.2, s("q10") - e("q07") - 2.2, 0.12)
sting(s("q10") - 0.4, 0.4); tense_pad(s("q10") - 0.4, STU - s("q10") + 0.4); heartbeat(s("q10"), e("q10") + 1.0, 90, 0.2); sting(e("q10") + 0.15, 0.5)
studio_cues(STU)
mixdown()

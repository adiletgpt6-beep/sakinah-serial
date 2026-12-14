#!/usr/bin/env python3
"""«Убада» 12-бөлүм: музыка/SFX + озвучка -> build/ep12/audio.wav"""
import json, os
from ub_audio import *
setup("ep12")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep12", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, 6.2); sting(6.0, 0.3)
add(pad([hz(57), hz(60), hz(64)], e("l03") + 2.2 - 6.2, 0.9), 6.2, 0.08); sad_komuz(s("l02"), e("l03") + 1.5, 0.5)
happy_bass(e("l03") + 2.2, e("l07") + 2.2); whoosh(s("l05") - 0.4); click(s("l05") + 1.3); click(s("l05") + e("l05") - s("l05") - 0.8); whoosh(s("l06") - 0.4); click(s("l06") + 0.5); whoosh(s("l06") + 1.9); ding(s("l06") + 3.0, 0.07, 2093)
add(pad([hz(60), hz(64), hz(67)], e("l09") - e("l07"), 1.0), e("l07") + 2.2, 0.09); sad_komuz(s("l08"), e("l09") + 1.6, 0.55, (72, 71, 69, 67, 69, 71, 72, 76, 74, 72, 71, 69))
tense_pad(e("l09") + 2.2, STU - e("l09") - 2.2); paper(s("l10") - 0.6); sting(s("l10") + 0.3, 0.4); heartbeat(s("l10") + 0.5, e("l11"), 84, 0.16); sting(e("l11") + 0.15, 0.5)
studio_cues(STU)
mixdown()

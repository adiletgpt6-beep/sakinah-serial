#!/usr/bin/env python3
"""«Убада» 10-бөлүм: музыка/SFX + озвучка -> build/ep10/audio.wav"""
import json, os
from ub_audio import *
setup("ep10")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep10", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, 6.4); heartbeat(0.5, 6.0, 76, 0.18); sting(5.9, 0.3)
tense_pad(6.4, s("j03") - 6.4); paper(e("j02") + 2.0); paper(e("j02") + 3.2)
sting(s("j03"), 0.5); click(s("j03") + 0.2); tense_pulse(s("j03") + 0.4, e("j06") - 1.0, 0.8)
ding(s("j05") - 0.2, 0.08, 1320); paper(s("j06") + 0.6); sting(s("j06") + 4.0, 0.35)
sad_pad(s("j07"), e("j07") + 1.8, 0.09)
happy_bass(e("j07") + 2.2, e("j09") + 0.2); whoosh(s("j08") + 0.2); click(s("j08") + 1.3); whoosh(s("j08") + 3.1); whoosh(s("j09") - 0.3); whoosh(s("j09") + 1.7); ding(s("j09") + 2.6, 0.07, 2093)
add(pad([hz(57), hz(60), hz(64)], e("j10") - e("j09") + 1.0, 0.8), e("j09") + 0.2, 0.09)
tense_pad(e("j10") + 2.0, STU - e("j10") - 2.0); sting(s("j11") + 2.6, 0.35); sting(e("j11") + 0.15, 0.5)
studio_cues(STU)
mixdown()

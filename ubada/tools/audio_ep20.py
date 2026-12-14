#!/usr/bin/env python3
"""«Убада» ep20: музыка/SFX + озвучка -> build/ep20/audio.wav"""
import json, os
from ub_audio import *
setup("ep20")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep20", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("t00") + 1.2); sting(e("t00") + 1.0, 0.3)
happy_bass(e("t00") + 1.2, e("t04") + 2.2); ding(s("t04"), 0.05, 1760)
whoosh(s("t05") - 0.6); whoosh(s("t06") - 0.5); click(s("t06") + 0.5); whoosh(s("t06") + 1.6); ding(s("t06") + 2.7, 0.07, 2093); ding(s("t06") + 4.3, 0.07, 2093)
komuz_groove(e("t06") + 1.2, s("t11") - 1.0, 110, 0.8); clink(e("t08")); ding(e("t08") + 0.1, 0.08, 1568)
sting(s("t11") - 0.8, 0.4); tense_pad(s("t11") - 1.0, STU - s("t11") + 1.0); heartbeat(s("t11"), e("t11") + 1, 90, 0.2); sting(e("t11") + 0.15, 0.5)
studio_cues(STU)
mixdown()

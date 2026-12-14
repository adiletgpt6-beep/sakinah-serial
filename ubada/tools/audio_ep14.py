#!/usr/bin/env python3
"""«Убада» 14-бөлүм: музыка/SFX + озвучка -> build/ep14/audio.wav"""
import json, os
from ub_audio import *
setup("ep14")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep14", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, 6.6); sting(6.4, 0.3)
tense_pad(6.6, e("n02") + 2.2 - 6.6); sting(s("n02"), 0.35)
happy_bass(e("n02") + 2.2, e("n05") + 2.2); whoosh(s("n04") - 0.4); whoosh(s("n04") + 2.0); click(s("n04") + 2.9); whoosh(s("n05") - 0.7); ding(s("n05") + 1.4, 0.07, 2093); ding(s("n05") + 2.6, 0.07, 2093)
tense_pulse(e("n05") + 2.2, s("n09") - 0.3, 0.8); click(s("n08") + 0.6); sting(s("n08") + 3.0, 0.3)
sad_pad(s("n09") - 0.3, e("n09") - s("n09") + 0.6, 0.11); heartbeat(s("n09") + 1.0, s("n10") - 0.4, 96, 0.2)
crash(s("n10") - 0.3, 0.35); gasp(s("n10") - 0.6); sting(s("n10"), 0.5); sting(e("n10") + 0.15, 0.5); tense_pad(e("n10"), STU - e("n10"))
studio_cues(STU)
mixdown()

#!/usr/bin/env python3
"""«Убада» ep18: музыка/SFX + озвучка -> build/ep18/audio.wav"""
import json, os
from ub_audio import *
setup("ep18")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep18", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
sad_pad(0.0, e("r00") + 1.2, 0.1); heartbeat(0.0, e("r00") + 1.2, 80, 0.15); sting(e("r00") + 0.8, 0.3)
sad_pad(e("r00") + 1.2, s("r02") - e("r00") - 1.2, 0.1); heartbeat(e("r00") + 1.4, s("r02"), 60, 0.1)
add(pad([hz(60), hz(64), hz(67)], e("r04") - s("r02") + 2.0, 1.2), s("r02") - 0.4, 0.1); ding(s("r03"), 0.06, 1760)
happy_bass(e("r04") + 2.2, e("r09") + 2.2); whoosh(s("r06") - 0.6); whoosh(s("r07") - 0.6)
for i in range(8): click(s("r07") + 0.3 + i * 0.16)
click(s("r07") + 2.8); ding(s("r07") + 3.4, 0.06, 2093); whoosh(s("r08") - 0.7); click(s("r08") + 2.3)
sting(e("r09") + 2.0, 0.45); tense_pad(e("r09") + 2.2, STU - e("r09") - 2.2); paper(s("r10") + 1.0); sting(e("r10") + 0.15, 0.5)
studio_cues(STU)
mixdown()

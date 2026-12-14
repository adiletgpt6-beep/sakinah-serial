#!/usr/bin/env python3
"""«Убада» 9-бөлүм: музыка/SFX + озвучка -> build/ep09/audio.wav"""
import json, os
from ub_audio import *
setup("ep09")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep09", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, 6.0)
for k in range(3): hit(s("i00") + 2.4 + k * 0.35, 0.2); click(s("i00") + 2.4 + k * 0.35)
add(noise(1.0, 0.2) * env(int(1.0 * SR), 0.2, 0.5), s("i01") - 1.6, 0.2); sting(s("i01") - 0.4, 0.25)
sad_pad(s("i02"), s("i05") - s("i02") - 2.0, 0.09, ((60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62)))
sad_komuz(s("i03"), s("i05") - 2.4, 0.45, (69, 72, 74, 72, 69, 67, 64, 67))
add(noise(1.6, 0.05) * env(int(1.6 * SR), 0.6, 0.6), s("i05") - 2.4, 0.3)  # машина келди
sting(s("i05") - 0.4, 0.4); tense_pulse(s("i05"), s("i09") - 0.4, 0.8); hit(s("i07"), 0.45)
sad_pad(s("i09") - 0.4, 4.0, 0.07, ((60, 64, 67), (57, 60, 64)))
sting(s("i10"), 0.45); add(noise(1.6, 0.05) * env(int(1.6 * SR), 0.2, 1.0), e("i10") + 0.4, 0.3)
tense_pad(e("i10") + 2.2, STU - e("i10") - 2.2); heartbeat(s("i11") - 0.5, e("i11"), 78, 0.22)
sting(e("i11") + 0.15, 0.5)
studio_cues(STU)
mixdown()

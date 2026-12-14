#!/usr/bin/env python3
"""«Убада» ep29: музыка/SFX + озвучка -> build/ep29/audio.wav"""
import json, os
from ub_audio import *
setup("ep29")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep29", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("j00") + 0.8); sting(0.4, 0.3)
tense_pulse(e("j00") + 0.8, s("j03") - 1.4); door_slam(s("j03") - 1.4); sting(s("j03") - 0.6, 0.35)
sad_pad(s("j03"), e("j05") + 1.2 - s("j03"), 0.08); shutter(s("j05") - 0.1)
hit(e("j05") + 1.5, 0.6); hit(e("j05") + 1.8, 0.5); sting(s("j06") + 0.5, 0.35)
sad_pad(e("j06") + 0.4, e("j08") + 2.2 - e("j06") - 0.4, 0.09, ((60, 64, 67), (65, 69, 72), (67, 71, 74), (60, 64, 67)))
tense_pad(e("j08") + 2.2, STU - e("j08") - 2.2); paper(s("j09") + 2.0); heartbeat(s("j10"), e("j10") + 1.5, 90, 0.2); sting(e("j10") + 0.15, 0.5)
studio_cues(STU)
mixdown()

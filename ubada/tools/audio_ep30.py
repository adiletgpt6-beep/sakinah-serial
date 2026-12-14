#!/usr/bin/env python3
"""«Убада» ep30: музыка/SFX + озвучка -> build/ep30/audio.wav"""
import json, os
from ub_audio import *
setup("ep30")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep30", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("k00") + 0.6); sting(0.4, 0.25)
sad_komuz(e("k00") + 0.6, e("k03") + 2.2, 0.8); paper(s("k01") - 0.5); paper(s("k02") - 0.4)
komuz_groove(e("k03") + 2.2, s("k05") - 0.4, 120, 0.8); clink(s("k04") + 0.5); ding(s("k04") + 0.2, 0.06, 2093)
happy_bass(s("k05") - 0.4, e("k06") + 1.0); whoosh(s("k05") - 0.5); click(s("k05") + 1.2); click(s("k05") + 2.7); click(s("k05") + 4.2); whoosh(s("k06") - 0.3); click(s("k06") + 0.6); whoosh(s("k06") + 2.3); ding(s("k06") + 2.8, 0.07, 2093)
sad_pad(e("k06") + 1.0, e("k11") + 2.2 - e("k06") - 1.0, 0.09, ((60, 64, 67), (65, 69, 72), (67, 71, 74), (60, 64, 67)))
komuz_groove(e("k11") + 2.2, STU, 125, 0.9); ding(e("k13") + 0.2, 0.08, 2093); clink(e("k13") + 0.3)
studio_cues(STU)
mixdown()

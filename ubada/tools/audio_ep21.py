#!/usr/bin/env python3
"""«Убада» ep21: музыка/SFX + озвучка -> build/ep21/audio.wav"""
import json, os
from ub_audio import *
setup("ep21")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep21", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
tense_pad(0.0, e("u00") + 1.2); sting(e("u00") + 1.0, 0.35)
tense_pulse(e("u00") + 1.2, e("u05") + 2.2, 0.7); sting(s("u02") + 1.0, 0.3); sting(s("u03") - 0.2, 0.3)
sad_pad(e("u05") + 2.2, s("u08") - e("u05") - 2.2, 0.1); sad_komuz(s("u06"), e("u07"), 0.45)
sms(s("u08") - 0.2); sting(s("u08") + 2.0, 0.45); tense_pad(s("u08"), STU - s("u08")); heartbeat(s("u09") - 0.5, e("u09") + 1, 110, 0.2); sting(e("u09") + 0.15, 0.5)
studio_cues(STU)
mixdown()

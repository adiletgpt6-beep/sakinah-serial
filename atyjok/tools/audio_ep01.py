#!/usr/bin/env python3
"""«Аты жок конок» ep01: музыка/SFX + озвучка -> build/ep01/audio.wav"""
import json, os
from ub_audio import *
setup("ep01")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep01", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
T_COLD = e("a01") + 0.9; T_SELF = s("a02") - 0.6; T_PH = e("a11") + 0.4; T_AD3 = s("b04") - 0.8; NIGHT = e("b05") + 0.6
DROP = e("a14") + 0.5; FZ = e("b06") + 0.5
# холодное начало
tense_pad(0.0, T_COLD); heartbeat(0.3, T_COLD - 0.2, 66, 0.25); rumble(0.6, 3.2, 0.25); sting(6.25, 0.4)
hit(T_COLD + 0.1, 0.5)
# день: лёгкая музыка
happy_bass(T_SELF, T_PH - 0.2)
whoosh(s("a06") - 0.6); ding(s("a06") + 0.1, 0.08, 1760); click(s("a07") + 0.3); ding(s("a07") + 1.4, 0.06, 2093); ding(s("a07") + 2.7, 0.06, 2349)
whoosh(s("a10") - 0.5); ding(s("a11") + 0.2, 0.06, 1568)
# фото на полке: тревога
sting(s("b01") + 0.6, 0.3); tense_pad(T_PH, T_AD3 - T_PH); heartbeat(s("b03"), T_AD3, 72, 0.2)
# вечер: «Жалпы келет»
happy_bass(T_AD3, NIGHT - 0.3); whoosh(T_AD3 + 0.1); ding(T_AD3 + 2.6, 0.08, 2093)
# ночь
tense_pad(NIGHT, STU - NIGHT - 0.2); sms(s("a12") - 1.6); heartbeat(s("a13") - 0.4, e("a13") + 0.6, 84, 0.3); sting(s("a13") - 0.2, 0.3)
crash(DROP + 0.45, 0.45); sting(DROP + 0.5, 0.35)
sad_pad(e("a17") + 0.4, STU - e("a17") - 0.6, 0.09); sting(FZ, 0.45)
studio_cues(STU)
mixdown()

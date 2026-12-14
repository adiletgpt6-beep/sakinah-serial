#!/usr/bin/env python3
"""«Убада» 7-бөлүм: музыка/SFX + озвучка -> build/ep07/audio.wav"""
import json, os
from ub_audio import *
setup("ep07")
Ls = {l["id"]: l for l in json.load(open(os.path.join(ROOT, "build", "ep07", "lines.json")))}
s = lambda i: Ls[i]["start"]; e = lambda i: Ls[i]["start"] + Ls[i]["dur"]
STU = s("z1") - 0.7
# recap: эшик
tense_pad(0.0, 5.2); click(0.9); add(noise(0.6, 0.3) * env(int(0.6 * SR), 0.1, 0.3), 0.7, 0.25); sting(2.2, 0.35)
# Бакыт кирет — жасалма шайыр
comic_bass(5.3, s("g02") - 0.2, 104, [45, 45, 48, 47], 0.6)
tense_pulse(s("g02"), s("g10"), 0.7); paper(s("g03") + 0.3); sting(s("g03") + 1.6, 0.3); hit(s("g03") + 3.4, 0.3)
gasp(s("g07") + 1.3); sad_pad(s("g07") + 1.4, 3.0, 0.08)
heartbeat(s("g08"), e("g10"), 84, 0.22); sting(s("g10") + 3.2, 0.45); door_slam(e("g10") + 1.8)
# Аминанын үйү
sad_pad(e("g10") + 2.4, STU - e("g10") - 2.4, 0.09); hit(s("g11") + 0.1, 0.2); sting(s("g13"), 0.25)
sad_komuz(s("g14") - 0.5, e("g14") + 1.5, 0.45); sting(e("g14") + 0.15, 0.5)
studio_cues(STU)
mixdown()

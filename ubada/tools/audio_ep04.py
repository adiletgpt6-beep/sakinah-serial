#!/usr/bin/env python3
"""«Убада» 4-бөлүм: музыка/SFX + озвучка -> build/ep04/audio.wav"""
from ub_audio import *
setup("ep04")
sting(0.2, 0.25); add(pad([hz(46), hz(50), hz(53)], 7.4, 1.0), 0.2, 0.1)
# куда түшүү уландысы
tense_pad(7.8, 14.0); heartbeat(9.0, 14.0, 80, 0.15)
add(pad([hz(57), hz(60), hz(64)], 10.0, 0.8), 21.8, 0.08)
# түнкү көчө
tense_pulse(32.0, 48.0, 0.9); whoosh(32.0); sting(42.3, 0.3)
# Ильяс + Дос
comic_bass(48.2, 63.2, 112, [45, 45, 48, 47], 0.55); ding(56.5, 0.08, 1320)
# реклама: жеке чакыруу
happy_bass(63.3, 79.2); whoosh(63.2); ding(63.9, 0.06, 1760); ding(66.6, 0.06, 1760)
whoosh(72.1); for_ = [ding(72.6 + k * 0.5, 0.06, 1568 + k * 196) for k in range(3)]
# Бакыт телефондо
tense_pad(79.3, 12.0); heartbeat(80.0, 91.0, 76, 0.2); sting(87.4, 0.35)
hit(91.3, 0.45); heartbeat(91.4, 92.9, 110, 0.25)
studio_cues(92.96)
mixdown()

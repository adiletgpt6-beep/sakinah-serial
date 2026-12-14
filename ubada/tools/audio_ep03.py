#!/usr/bin/env python3
"""«Убада» 3-бөлүм: музыка/SFX + озвучка -> build/ep03/audio.wav"""
from ub_audio import *
setup("ep03")
sting(0.2, 0.25); add(pad([hz(46), hz(50), hz(53)], 5.4, 1.0), 0.2, 0.1)
tense_pulse(5.7, 9.8, 1.0); ringtone(7.8, 1)
# эртеси
sad_pad(9.9, 10.0, 0.08, ((60, 64, 67), (57, 60, 64))); sad_komuz(10.2, 19.8, 0.5)
# сандык
add(np.sin(2 * np.pi * 90 * T(0.6)) * np.exp(-4 * T(0.6)), 20.2, 0.3); for_ = [ding(21.1 + k * 0.18, 0.05, 1568 + k * 196) for k in range(4)]
add(pad([hz(57), hz(60), hz(64)], 8.0, 1.0), 22.0, 0.09); paper(22.1); whoosh(25.1); paper(25.2); sting(27.6, 0.4)
# Дос
comic_bass(30.0, 43.4, 112, [45, 45, 48, 47], 0.6); ding(30.1, 0.08, 1320)
# реклама: каалоолор
happy_bass(43.6, 52.7); whoosh(43.5); for_ = [ding(44.1 + k * 3.0, 0.06, 1760) for k in range(3)]
# «Б»
tense_pad(52.8, 18.6); heartbeat(58.5, 63.0, 72, 0.18); whoosh(66.0); sting(67.0, 0.3)
# куда түшүү
komuz_groove(71.5, 83.0, 124, 0.55, [50, 50, 55, 57]); ding(72.6, 0.06, 2093)
add(pad([hz(57), hz(60), hz(64)], 4.5, 0.5), 83.2, 0.08)
sting(87.8, 0.42); tense_pulse(88.4, 99.7, 0.8); hit(99.9, 0.45); heartbeat(100.0, 101.6, 110, 0.25)
studio_cues(101.72)
mixdown()

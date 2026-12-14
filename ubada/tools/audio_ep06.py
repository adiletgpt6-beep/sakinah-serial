#!/usr/bin/env python3
"""«Убада» 6-бөлүм: музыка/SFX + озвучка -> build/ep06/audio.wav"""
from ub_audio import *
setup("ep06")
sting(0.2, 0.25); add(pad([hz(46), hz(50), hz(53)], 5.6, 1.0), 0.2, 0.1); shutter(3.0)
# Токтосундун ачуусу
tense_pulse(5.9, 17.0, 0.8); sting(6.6, 0.3); tense_pad(17.0, 5.6)
sad_pad(22.6, 6.4, 0.08, ((60, 64, 67), (57, 60, 64)))
# Дос: үч чакыруу, карта, таймер, админка
comic_bass(29.0, 30.6, 112, [45, 45, 48, 47], 0.5); happy_bass(30.6, 44.0)
whoosh(30.5); for_ = [ding(31.0 + k * 0.5, 0.06, 1568 + k * 196) for k in range(3)]
whoosh(36.6); click(37.5); ding(37.8, 0.06, 1760); whoosh(39.2); whoosh(41.5); ding(41.8, 0.06, 2093)
add(pad([hz(57), hz(60), hz(64)], 5.6, 0.8), 44.0, 0.09)
# окушат
sms(49.9); sms(54.6); sad_komuz(50.0, 58.5, 0.35, (69, 72, 74, 72, 69, 67, 64, 67))
# админка
happy_bass(58.6, 65.3); ding(59.7, 0.08, 1760); ding(61.3, 0.08, 1760)
# бет маңдай
sting(66.9, 0.45); tense_pulse(67.0, 77.8, 0.9); heartbeat(73.0, 77.8, 80, 0.18)
# Бакыт келди
heartbeat(78.0, 80.4, 100, 0.25); for k in range(3): hit(80.4 + k * 0.3, 0.3)
sting(81.2, 0.45); hit(82.6, 0.5); heartbeat(82.7, 84.2, 110, 0.25)
studio_cues(84.32)
mixdown()

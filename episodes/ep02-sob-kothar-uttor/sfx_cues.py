# SFX cues for EP02
DRUMS_START = 6
DRUMS_OFF = [(C[24]['s0'] + 1.4, C[25]['s1']), (C[26]['t0'] - 1, 9999)]   # pause button + calm ending
for s in TL['scenes'][1:]:
    if s['name'] not in ('anger', 'tempt'): add(sfx, s['t0'] - .3, whoosh(.6), .22)
add(sfx, Wd(0, -2), slam(), .3)                                  # reply button crossed
add(sfx, BE(2) - .1, thud(), .6); add(sfx, BE(2) - .1, slam(), .25)   # snowball crash
add(sfx, B(5) - .2, pop(1100), .2)                               # "আজকেও লেট?" bubble
add(sfx, B(7) - .2, slam(), .2)                                  # angry burst
add(sfx, B(10) - .05, whoosh(.5, False), .35); add(sfx, B(10), ding(330), .15)   # freeze "তারপর?"
for k in range(9): add(sfx, B(11) + k / (1.2 + k * .25), pop(500 + k * 60), .15) # ping-pong argument
add(sfx, Wd(11, -6) + .3, slam(), .4)                            # "দিন নষ্ট!"
add(sfx, B(15) + .1, ding(), .13)                                # "শেষ ✓"
add(sfx, Wd(17, 4), ding(880), .1)                               # boundary shield
add(sfx, Wd(18, -3), slam(), .25)                                # ring crossed
add(sfx, B(19) - .2, ding(1760), .08)                            # lightbulb
for i in range(3): add(sfx, Wd(21, -6 + i * 2), pop(1300), .12)  # balloons fly off
add(sfx, B(24) + 1.5, whoosh(.4, False), .3)                     # pause button
add(sfx, B(28) + .2, shimmer(), .2); add(sfx, BE(28) + .1, shimmer(), .2)

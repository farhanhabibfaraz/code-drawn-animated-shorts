# SFX cues for EP01, times come from the caption timeline (see build_cut output for indices)
DRUMS_START = 7.5
DRUMS_OFF = [(113.5, 122)]          # quiet bed during the night-sky / prayer line
WORLD_STARTS = ['hook','hook2','shop','office','insight','waiting','books','contagion','contagion2','crowd','sky','recap','finale']
for s in TL['scenes']:
    if s['name'] in WORLD_STARTS and s['t0'] > 0: add(sfx, s['t0'] - .3, whoosh(.6), .22)   # iris transitions
for i in range(4): add(sfx, Wd(3, i) + .15, pop(700 + i * 120), .18)   # chal, dal, tel, lobon land on counter
add(sfx, B(8) + .1, slam(), .35)            # "আমি আগে!" stamp
add(sfx, C[20]['s0'] + .25, slam(), .4)     # deadline "মিস!" stamp
add(sfx, B(11) + 1.35, ding(), .12)         # 1-minute check
add(sfx, C0(19) + .8, ding(1568), .1)       # big task done
for i in range(6): add(sfx, B(25) + .45 + i * .2, thud(), .45)   # fat books stacking
add(sfx, B(9), whoosh(.7, False), .25)      # rewind
add(sfx, C[43]['s0'] - .1, shimmer(), .25); add(sfx, C[42]['s0'], shimmer(), .12)
add(sfx, B(21) - .1, ding(1760), .08)       # lightbulb
add(sfx, C[34]['s0'] - .1, whoosh(.4), .15) # spotlight

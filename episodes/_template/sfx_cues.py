# SFX + music settings. Available: add, sfx, TL, C, B, BE, C0, Wd, whoosh, thud, pop, ding, slam, shimmer
DRUMS_START = 6
DRUMS_OFF = []                       # [(t0, t1), ...] quiet moments
# MUSIC_GAIN = .32; SFX_GAIN = .6
for s in TL['scenes'][1:]:
    add(sfx, s['t0'] - .3, whoosh(.6), .22)        # iris transition whoosh
add(sfx, BE(len(C) - 1) + .1, shimmer(), .2)        # end card

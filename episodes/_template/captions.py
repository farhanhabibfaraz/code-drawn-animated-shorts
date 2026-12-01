# New episode, fill this after `./make.sh episodes/<ep> transcribe`
# CAP = (phrase start time in the RAW voiceover, caption text, scene name)
#   *word*  -> highlight     |  -> caption page break     None -> cut the phrase
CAP = [
    (0.50, "প্রথম লাইন, *হুক*", "hook"),
    (4.20, "দ্বিতীয় লাইন | আরেকটা পেজ", "story"),
    # (9.80, None, None),        # false start → cut
    (12.0, "শেষ লাইন, *মূল কথা।*", "end"),
]
END_OVERRIDE = {}      # {phrase_start: new_end}  trim an off-script tail
# GAP_SAME = 0.20; GAP_SCENE = 0.42; LEAD_IN = 0.45; TAIL = 2.2

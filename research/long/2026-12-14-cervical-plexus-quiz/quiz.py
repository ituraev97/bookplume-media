# Cervical Plexus Quiz (long QUIZ, Monday 2026-12-14). Plates: our own schematic drawings (s1 skin branches, s2 motor branches) + Gray's Anatomy 1918 Figs. 794, 806 (public domain).
TITLE = "Cervical Plexus Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

S1 = {"src": "plates/s1.png", "aspect": 1}
S2 = {"src": "plates/s2.png", "aspect": 1}
PH = {"src": "plates/phrenic.png", "aspect": 1736 / 2193}
NK = {"src": "plates/neck.png", "aspect": 1510 / 1793}

# printed label boxes on the phrenic plate (Fig. 806): 0 PHRENIC(left) 1 ANT.PRIM.DIV 2 BRACHIAL PLEXUS 3 INF.LARYNGEAL(left) 4 VAGUS(left) 5 ROOT OF LUNG 6 PERICARDIAL BRANCH
# 7 PERICARDIUM 8 DIAPHRAGM 9 PHRENICO-ABDOMINAL 10 SUP.VENA CAVA (rotated) 11 PHRENIC(right) 12 VAGUS(right) 13 RAMIFICATIONS 14 INF.LARYNGEAL(right) 15 THORACIC CARDIAC BR.
PHL = [[.197, .080, .095, .017], [.13, .018, .205, .045], [.18, .123, .105, .033], [.175, .214, .115, .026], [.145, .29, .065, .014], [.06, .363, .09, .027], [.012, .4, .135, .033],
       [.40, .523, .165, .02], [.164, .783, .152, .019], [.345, .90, .125, .041], [.298, .31, .22, .03, 72], [.66, .064, .10, .017], [.629, .009, .066, .015], [.69, .975, .16, .025],
       [.795, .318, .1, .014], [.78, .363, .12, .034]]
# printed label boxes on the neck plate (Fig. 794): 0 LEVATOR 1 SCAPULAE 2 TRAPEZIUS 3 SCALENUS ANTERIOR 4 SCALENUS MEDIUS 5 SPLENIUS 6 Internal Jugular Vein 7 Cervicalis descendens 8 SCM
NKL = [[.272, .42, .026, .07], [.27, .50, .03, .15], [.093, .705, .03, .19], [.36, .67, .026, .19], [.215, .82, .03, .10], [.23, .195, .03, .105], [.462, .43, .028, .17], [.44, .44, .025, .2], [.17, .085, .16, .07]]

def HB(L, hide, opn=()):
    """pick boxes from a label list; open indexes refer to the ORIGINAL list"""
    return dict(hide=[L[i] for i in hide], open=[hide.index(i) for i in opn])

INTRO = [
    "Cervical plexus anatomy. The nerve network in your neck that keeps your diaphragm working.",
    "The phrenic nerve starts in your neck and travels all the way down to your diaphragm. Can you name the other nerves of the cervical plexus?",
    "Twenty four questions, four levels. You get five seconds for each one.",
    "Keep score, and be honest with yourself. Level one is the four skin nerves. After that, it gets hard.",
]
LEVELS = [("The skin branches", "Level one. The skin branches."),
          ("Motor branches", "Level two. The motor branches. Muscles and the diaphragm."),
          ("In the atlas", "Level three. Real atlas pictures. The labels are covered, so no peeking."),
          ("Expert", "Level four. Expert. Roots, and the tricky ones.")]
Q = [
    # ---------- level 1: skin branches (own schematic s1)
    dict(level=0, plate=S1, zoom=(1.5, .28, .25), pin=(.279, .25), hide=[], open=[],
         q="The loops joining these nerve roots form the cervical plexus. Which spinal nerves are they?", options=["C1 to C4", "C5 to T1", "C1 and C2 only", "C4 to C8"], a=0, label="C1 to C4",
         ask="Number one. The loops joining these nerve roots make the cervical plexus. Which spinal nerves are they?",
         say=["C1 to C4. The ventral rami of the first four cervical nerves.", "The brachial plexus is the next one down. It starts at C5."]),
    dict(level=0, plate=S1, zoom=(1.5, .62, .16), pin=(.619, .138), hide=[], open=[],
         q="This branch climbs up to the scalp behind the ear. Name it.", options=["Lesser occipital nerve", "Great auricular nerve", "Transverse cervical nerve", "Supraclavicular nerves"], a=0, label="Lesser occipital nerve",
         ask="Number two. This branch climbs to the scalp behind the ear. Name it.",
         say=["It's the lesser occipital nerve.", "It comes mostly from C2, and it supplies the skin of the scalp behind the ear."]),
    dict(level=0, plate=S1, zoom=(1.5, .62, .24), pin=(.624, .222), hide=[], open=[],
         q="This one runs up to the skin over the ear. Name it.", options=["Lesser occipital nerve", "Great auricular nerve", "Transverse cervical nerve", "Supraclavicular nerves"], a=1, label="Great auricular nerve",
         ask="Number three. This one runs up to the ear. Name it.",
         say=["It's the great auricular nerve.", "Auricular means ear. It comes from C2 and C3, and it's the largest of the ascending branches."]),
    dict(level=0, plate=S1, zoom=(1.5, .6, .3), pin=(.58, .307), hide=[], open=[],
         q="This branch runs straight across to the front of the neck. Name it.", options=["Great auricular nerve", "Transverse cervical nerve", "Lesser occipital nerve", "Supraclavicular nerves"], a=1, label="Transverse cervical nerve",
         ask="Number four. This branch goes straight across to the front of the neck. Name it.",
         say=["It's the transverse cervical nerve.", "Transverse means across. It carries skin sensation from the front of the neck, from C2 and C3."]),
    dict(level=0, plate=S1, zoom=(1.4, .62, .45), pin=(.572, .40), hide=[], open=[],
         q="This one heads down toward the collarbone and shoulder. Name it.", options=["Transverse cervical nerve", "Supraclavicular nerves", "Great auricular nerve", "Lesser occipital nerve"], a=1, label="Supraclavicular nerves",
         ask="Number five. This one heads down to the collarbone and the shoulder. Name it.",
         say=["It's the supraclavicular nerve.", "Supra means above, so above the clavicle. It splits into three branches, and it comes from C3 and C4."]),
    dict(level=0, plate=S1, zoom=(1.3, .6, .66), pin=(.495, .70), hide=[], open=[],
         q="The skin branches come out from behind the edge of this muscle. Name it.", options=["Sternocleidomastoid", "Trapezius", "Scalenus anterior", "Platysma"], a=0, label="SCM",
         ask="Number six. The skin branches come out from behind the edge of this muscle. Name it.",
         say=["It's the sternocleidomastoid.", "The cervical plexus lies deep to it. The four skin nerves wrap around its back edge, near the middle."]),
    # ---------- level 2: motor branches (own schematic s2)
    dict(level=1, plate=S2, zoom=(1.3, .68, .62), pin=(.675, .672), hide=[], open=[],
         q="This nerve runs down toward the diaphragm. Name it.", options=["Phrenic nerve", "Vagus nerve", "Long thoracic nerve", "Accessory nerve"], a=0, label="Phrenic nerve",
         ask="Number seven. This nerve runs down toward the diaphragm. Name it.",
         say=["It's the phrenic nerve.", "It starts in the neck, from C3, C4, and C5, and it's the main motor nerve of the diaphragm."]),
    dict(level=1, plate=S2, zoom=(1.4, .66, .52), pin=(.635, .60), hide=[], open=[],
         q="The phrenic nerve runs down the front of this muscle. Name it.", options=["Scalenus anterior", "Scalenus medius", "Sternocleidomastoid", "Levator scapulae"], a=0, label="Scalenus anterior",
         ask="Number eight. The phrenic nerve runs down the front of this muscle. Name it.",
         say=["It's the scalenus anterior.", "It's the landmark for the phrenic nerve in the neck. The nerve runs down its front surface."]),
    dict(level=1, plate=S2, zoom=(1.8, .5, .46), pin=(.511, .464), hide=[], open=[],
         q="Name this loop of nerve in the front of the neck.", options=["Ansa cervicalis", "Cervical plexus", "Brachial plexus", "Sympathetic trunk"], a=0, label="Ansa cervicalis",
         ask="Number nine. Name this loop of nerve in the front of the neck.",
         say=["It's the ansa cervicalis.", "Ansa means loop. It sends branches to the strap muscles of the neck."]),
    dict(level=1, plate=S2, zoom=(1.4, .5, .15), pin=(.505, .133), hide=[], open=[],
         q="Some C1 fibers ride along this cranial nerve for a stretch. Which one?", options=["Hypoglossal nerve", "Vagus nerve", "Glossopharyngeal nerve", "Accessory nerve"], a=0, label="Hypoglossal nerve",
         ask="Number ten. Some C1 fibers ride along this cranial nerve for a stretch. Which one?",
         say=["It's the hypoglossal nerve, cranial nerve twelve.", "The C1 fibers hitch a ride on it, then leave to form the superior root of the ansa."]),
    dict(level=1, plate=S2, zoom=(1.5, .6, .33), pin=(.62, .347), hide=[], open=[],
         q="This is the inferior root of the ansa cervicalis. Which spinal nerves feed it?", options=["C2 and C3", "C1 only", "C4 and C5", "C5 and C6"], a=0, label="C2 and C3",
         ask="Number eleven. This is the inferior root of the ansa. Which spinal nerves feed it?",
         say=["C2 and C3.", "The superior root comes from C1. The inferior root comes from C2 and C3, and the two meet to form the loop."]),
    dict(level=1, plate=S2, zoom=(1.7, .2, .3), pin=(.185, .28), hide=[], open=[],
         q="Three strap muscles get the ansa. This one gets C1 through the hypoglossal instead. Name it.", options=["Thyrohyoid", "Sternohyoid", "Sternothyroid", "Omohyoid"], a=0, label="Thyrohyoid",
         ask="Number twelve. Three strap muscles get their nerve from the ansa. This one gets C1 through the hypoglossal instead. Name it.",
         say=["It's the thyrohyoid.", "The ansa supplies the sternohyoid, sternothyroid, and omohyoid. Thyrohyoid is the odd one out."]),
    # ---------- level 3: real atlas pictures
    dict(level=2, plate=PH, zoom=(1.5, .38, .6), pin=(.378, .60), **HB(PHL, [0, 11, 9, 13, 4, 12, 3, 14, 6, 5, 2, 15], []),
         q="Name this nerve running down beside the pericardium to the diaphragm.", options=["Phrenic nerve", "Vagus nerve", "Recurrent laryngeal nerve", "Long thoracic nerve"], a=0, label="Right phrenic nerve",
         ask="Number thirteen. A real atlas picture now. Name this nerve running down beside the pericardium to the diaphragm.",
         say=["It's the right phrenic nerve.", "The right one is shorter and more vertical than the left. It lies beside the superior vena cava."]),
    dict(level=2, plate=PH, zoom=(1.4, .5, .56), pin=(.52, .56), **HB(PHL, [0, 11, 9, 13, 4, 12, 7, 8, 10, 6, 5], [7]),
         q="The phrenic nerve gives sensation to this sac around the heart. Name it.", options=["Pericardium", "Pleura", "Peritoneum", "Diaphragm"], a=0, label="Pericardium",
         ask="Number fourteen. The phrenic nerve also gives sensation to this sac around the heart. Name it.",
         say=["It's the pericardium.", "The phrenic nerve supplies the pericardium and the lining of the chest. That's why heart and shoulder-tip pain are linked to C3, C4, and C5."]),
    dict(level=2, plate=PH, zoom=(1.4, .42, .32), pin=(.396, .273), **HB(PHL, [0, 11, 4, 12, 3, 14, 10, 2, 5, 6, 15], [10]),
         q="The right phrenic nerve runs beside this big vein. Name it.", options=["Superior vena cava", "Inferior vena cava", "Azygos vein", "Great cardiac vein"], a=0, label="Superior vena cava",
         ask="Number fifteen. The right phrenic nerve runs beside this big vein. Name it.",
         say=["It's the superior vena cava.", "The right phrenic lies lateral to it on the way down."]),
    dict(level=2, plate=PH, zoom=(1.5, .3, .78), pin=(.26, .80), **HB(PHL, [0, 11, 9, 13, 8, 6, 7], [8]),
         q="The phrenic nerve is the main motor supply of this muscle. Name it.", options=["Diaphragm", "Intercostal muscles", "Serratus anterior", "Pectoralis minor"], a=0, label="Diaphragm",
         ask="Number sixteen. The phrenic nerve is the main motor supply of this muscle. Name it.",
         say=["It's the diaphragm.", "Cut the phrenic nerve on one side, and that half of the diaphragm stops moving."]),
    dict(level=2, plate=NK, zoom=(1.6, .3, .55), pin=(.322, .545), **HB(NKL, [0, 1, 2, 3, 4, 5], [0, 1]),
         q="Small twigs from C3 and C4 enter this muscle that lifts the scapula. Name it.", options=["Levator scapulae", "Rhomboid minor", "Splenius capitis", "Serratus anterior"], a=0, label="Levator scapulae",
         ask="Number seventeen. Small twigs from C3 and C4 go into this muscle that lifts the scapula. Name it.",
         say=["It's the levator scapulae.", "It gets twigs from C3 and C4 of the cervical plexus, plus the dorsal scapular nerve."]),
    dict(level=2, plate=NK, zoom=(1.4, .12, .55), pin=(.105, .55), **HB(NKL, [0, 1, 2, 3, 4, 5], [2]),
         q="The accessory nerve and C3 and C4 both supply this big back muscle. Name it.", options=["Trapezius", "Latissimus dorsi", "Rhomboid major", "Deltoid"], a=0, label="Trapezius",
         ask="Number eighteen. The accessory nerve and C3 and C4 both supply this big back muscle. Name it.",
         say=["It's the trapezius.", "The accessory nerve gives its motor supply. C3 and C4 add sensory and pain fibers."]),
    # ---------- level 4: expert
    dict(level=3, plate=S1, zoom=(1.6, .28, .33), pin=(.279, .351), hide=[], open=[],
         q="The supraclavicular nerves come off this loop. Which two spinal nerves feed them?", options=["C3 and C4", "C1 and C2", "C2 and C3", "C4 and C5"], a=0, label="C3 and C4",
         ask="Number nineteen. Expert level. The supraclavicular nerves come off this loop. Which two spinal nerves feed them?",
         say=["C3 and C4.", "The great auricular and transverse cervical take C2 and C3. The supraclavicular nerves take the lowest roots."]),
    dict(level=3, plate=S1, zoom=(1.6, .3, .2), pin=(.33, .203), hide=[], open=[],
         q="The lesser occipital nerve comes mostly from which spinal nerve?", options=["C1", "C2", "C4", "C5"], a=1, label="C2",
         ask="Number twenty. The lesser occipital nerve comes mostly from which spinal nerve?",
         say=["C2.", "Sometimes C3 adds a few fibers, but C2 is the main source."]),
    dict(level=3, plate=S2, zoom=(1.8, .72, .33), pin=(.72, .35), hide=[], open=[],
         q="The phrenic nerve gets most of its fibers from which root?", options=["C3", "C4", "C5", "C6"], a=1, label="C4",
         ask="Number twenty one. The phrenic nerve gets most of its fibers from which root?",
         say=["C4.", "C3, 4, 5 keeps the diaphragm alive. C4 is the main one."]),
    dict(level=3, plate=S1, zoom=(1.8, .2, .12), pin=(.19, .12), hide=[], open=[],
         q="This is the C1 root. What is unusual about it?", options=["No skin area of its own", "It supplies the diaphragm", "It joins the brachial plexus", "It supplies the ear"], a=0, label="No skin area",
         ask="Number twenty two. This is the C1 root. What is unusual about it?",
         say=["It usually has no skin area of its own.", "C1 is almost all motor. It has no real dermatome, so the skin branches start at C2."]),
    dict(level=3, plate=S2, zoom=(1.5, .8, .5), pin=(.889, .545), hide=[], open=[],
         q="This bundle starts just below the cervical plexus, at C5. Name it.", options=["Brachial plexus", "Lumbar plexus", "Sacral plexus", "Ansa cervicalis"], a=0, label="Brachial plexus",
         ask="Number twenty three. This bundle starts just below the cervical plexus, at C5. Name it.",
         say=["It's the brachial plexus.", "It runs from C5 to T1, and it shares the C5 root with the phrenic nerve."]),
    dict(level=3, plate=NK, zoom=(1.6, .46, .55), pin=(.464, .545), **HB(NKL, [0, 1, 3, 4, 5, 6, 7], [6, 7]),
         q="The ansa cervicalis runs along the front of this big vein. Name it.", options=["Internal jugular vein", "External jugular vein", "Subclavian vein", "Brachiocephalic vein"], a=0, label="Internal jugular vein",
         ask="Number twenty four. Last one. The ansa cervicalis runs along the front of this big vein. Name it.",
         say=["It's the internal jugular vein.", "The ansa lies in front of it, inside the carotid sheath."]),
]
MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 4", title="The 4 skin nerves: LGTS", plate=S1, line="Let's Go To Sleep: 2 up, 1 across, 1 down",
         intro=["Quick memory trick. The cervical plexus has four skin nerves. L, G, T, S. Let's go to sleep. Two go up, one goes across, one goes down."],
         rows=[dict(tag="L", name="Lesser occipital", cue="L · up behind the ear", pin=(.619, .138), dir="r", off=[30, -35], say="L. Lesser occipital. Up behind the ear."),
               dict(tag="G", name="Great auricular", cue="G · up to the ear", pin=(.624, .222), dir="r", off=[30, 10], say="G. Great auricular. Up to the ear."),
               dict(tag="T", name="Transverse cervical", cue="T · across the neck", pin=(.58, .307), dir="r", off=[40, 20], say="T. Transverse cervical. Across the front of the neck."),
               dict(tag="S", name="Supraclavicular", cue="S · down to the shoulder", pin=(.572, .40), dir="r", off=[40, 20], say="S. Supraclavicular. Down to the collarbone and shoulder.")],
         end=["Let's go to sleep. Two up, one across, one down."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 3", title="Phrenic: C3, C4, C5", plate=S2, line="C3, 4, 5 keeps the diaphragm alive",
         intro=["Quick memory trick. The phrenic nerve comes from three roots. C3, 4, 5 keeps the diaphragm alive."],
         rows=[dict(tag="C3", name="C3", cue="C3 · the top root", pin=(.728, .279), dir="l", off=[-40, -30], say="C3. The top root."),
               dict(tag="C4", name="C4", cue="C4 · the main root", pin=(.72, .35), dir="l", off=[-40, 0], say="C4. The main root."),
               dict(tag="C5", name="C5", cue="C5 · shared with the arm", pin=(.73, .39), dir="l", off=[-40, 40], say="C5. The bottom root. It's shared with the brachial plexus.")],
         end=["C3, 4, 5 keeps the diaphragm alive."]),
    dict(after=2, kicker="MEMORY TRICK · NAME ALL 3", title="The ansa's 3 strap muscles", plate=S2, line="Sternohyoid, sternothyroid, omohyoid. Thyrohyoid rides with C1.",
         intro=["Quick memory trick. The ansa cervicalis feeds three strap muscles. Sternohyoid, sternothyroid, omohyoid. Thyrohyoid is not one of them."],
         rows=[dict(tag="SH", name="Sternohyoid", cue="sternum to hyoid", pin=(.245, .538), dir="r", off=[100, -20], say="Sternohyoid. Sternum to hyoid."),
               dict(tag="ST", name="Sternothyroid", cue="sternum to thyroid cartilage", pin=(.245, .666), dir="r", off=[100, 20], say="Sternothyroid. Sternum to thyroid cartilage."),
               dict(tag="OH", name="Omohyoid", cue="shoulder blade to hyoid", pin=(.245, .602), dir="r", off=[100, 0], say="Omohyoid. Shoulder blade to hyoid.")],
         end=["Three from the ansa. Thyrohyoid rides with C1."]),
    dict(after=3, kicker="MEMORY TRICK · NAME ALL 3", title="C1 hitches a ride: 3 exits", plate=S2, line="C1 rides the hypoglossal, then gets off at 3 stops",
         intro=["Bonus memory trick. C1 rides the hypoglossal nerve, then gets off at three stops."],
         rows=[dict(tag="1", name="Superior root", cue="down to the strap muscles", pin=(.497, .253), dir="r", off=[40, 0], say="One. The superior root of the ansa. Down to the strap muscles."),
               dict(tag="2", name="To thyrohyoid", cue="to the thyrohyoid", pin=(.268, .24), dir="l", off=[-10, 75], say="Two. The nerve to thyrohyoid."),
               dict(tag="3", name="To geniohyoid", cue="to the geniohyoid", pin=(.252, .158), dir="l", off=[-10, -50], say="Three. The nerve to geniohyoid.")],
         end=["C1 rides the hypoglossal. Three stops."]),
]
CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the cervical plexus better than most students.",
    "Tell me your score in the comments, and which nerve got you.",
    "Next time: what happens in your body when you get goosebumps.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Plexus pro"]]
HOOK = [("PHRENIC", "diaphragm", "phrenic"), ("PLEXUS", "C1 to C4", "plexus")]
NEXT = "What happens in your body when you get goosebumps"
THUMB = dict(big="NECK NERVES?", sub="CERVICAL PLEXUS QUIZ", q=4, zoom=1.6, hl=0, bg="yellow")
INTRO_IMG = "plates/s1.png"
EXTRA_DICT = """phrenic F R EH N IH K
plexus P L EH K S AH S
cervical S ER V IH K AH L
supraclavicular S UW P R AH K L AH V IH K Y AH L ER
occipital AA K S IH P IH T AH L
auricular AO R IH K Y AH L ER
ansa AE N S AH
cervicalis S ER V IH K EY L IH S
hypoglossal HH AY P OW G L AA S AH L
sternohyoid S T ER N OW HH AY OY D
sternothyroid S T ER N OW TH AY R OY D
omohyoid OW M OW HH AY OY D
thyrohyoid TH AY R OW HH AY OY D
geniohyoid JH IY N IY OW HH AY OY D
scalenus S K AH L IY N AH S
sternocleidomastoid S T ER N OW K L AY D OW M AE S T OY D
levator L AH V EY T ER
scapulae S K AE P Y AH L IY
trapezius T R AH P IY Z IY AH S
pericardium P EH R AH K AA R D IY AH M
rami R EY M AY
brachial B R EY K IY AH L
dermatome D ER M AH T OW M
glossopharyngeal G L AA S OW F ER IH N JH IY AH L
vagus V EY G AH S
vena V IY N AH
cava K EY V AH
azygos AE Z AH G AA S
jugular JH AH G Y AH L ER
brachiocephalic B R EY K IY OW S AH F AE L IH K
geniohyoid JH IY N IY OW HH AY OY D
omohyoid OW M OW HH AY OY D
platysma P L AH T IH Z M AH
rhomboid R AA M B OY D
splenius S P L IY N IY AH S
capitis K AE P AH T AH S
latissimus L AH T IH S AH M AH S
dorsi D AO R S AY
serratus S ER EY T AH S
pectoralis P EH K T ER AE L AH S
intercostal IH N T ER K AA S T AH L
laryngeal L ER IH N JH IY AH L
thoracic TH ER AE S IH K
hyoid HH AY OY D
practising P R AE K T IH S IH NG
warm-up W AO R M AH P
goosebumps G UW S B AH M P S
sacral S EY K R AH L
lumbar L AH M B AA R
"""

# Brachial Plexus Quiz (long QUIZ, Friday 2026-12-18). Plates: our own schematic (bp) + Gray's Anatomy 1918 Figs. 808, 809 (public domain).
TITLE = "Brachial Plexus Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

BP = {"src": "plates/bp.png", "aspect": 1}
A8 = {"src": "plates/a808.png", "aspect": 1848 / 1613}
A9 = {"src": "plates/a809.png", "aspect": 1950 / 1620}

# printed label boxes (fractions of the plate) -- Fig. 808 (A8) and Fig. 809 (A9)
H_SCAL = [.628, .10, .045, .35]        # SCALENUS ANTERIOR (rotated text)
H_SCALMED = [.525, .14, .05, .14]      # SCAL. MED.
H_SERR = [.400, .335, .05, .14]        # SERRATUS MAGNUS
H_LONGTH = [.33, .265, .12, .05]       # LONG THORACIC
H_CLAV = [.19, .395, .19, .09]         # CLAVICLE
H_DORS = [.385, .10, .15, .08]         # DORSALIS SCAPULAE
H_ANT4 = [.31, .035, .20, .08]         # ANTERIOR DIVISION OF FOURTH CERVICAL
H_BIC = [.05, .26, .33, .09]           # BICEPS (SHORT HEAD)
H_TRI1 = [.09, .455, .17, .045]        # TRICEPS
H_TRI2 = [.09, .505, .14, .03]         # (LONG HEAD)

INTRO = [
    "Brachial plexus anatomy. Five nerves in your neck run every muscle in your arm and hand.",
    "Together they weave into a web that has roots, trunks, divisions, cords, and branches. Can you name every part?",
    "Twenty four questions, four levels. You get five seconds for each one.",
    "Keep score, and be honest with yourself. Level one is the easy part. After that, it gets hard.",
]
LEVELS = [("Roots and trunks", "Level one. Roots and trunks."),
          ("Cords and branches", "Level two. Cords, divisions, and the big branches."),
          ("In the atlas", "Level three. Real atlas pictures. The labels are covered, so no peeking."),
          ("Expert", "Level four. Expert. Small branches, and where they come from.")]
Q = [
    # ---------- level 1
    dict(level=0, plate=BP, zoom=(1.0, .3, .42), pin=(.168, .423), hide=[], open=[],
         q="These five spinal nerves form the brachial plexus. Which are they?", options=["C5 to T1", "C1 to C5", "C4 to C8", "C6 to T2"], a=0, label="C5 to T1",
         ask="Number one. These five spinal nerves form the brachial plexus. Which are they?",
         say=["C five to T one.", "They are the front branches of the lower four cervical nerves and the first thoracic nerve."]),
    dict(level=0, plate=BP, zoom=(1.8, .3, .25), pin=(.34, .225), hide=[], open=[],
         q="C5 and C6 join to form this trunk. Name it.", options=["Upper trunk", "Middle trunk", "Lower trunk", "Posterior trunk"], a=0, label="Upper trunk",
         ask="Number two. C five and C six join to form this trunk. Name it.",
         say=["It's the upper trunk.", "It's also called the superior trunk. It sends off the suprascapular nerve."]),
    dict(level=0, plate=BP, zoom=(1.8, .3, .42), pin=(.31, .423), hide=[], open=[],
         q="C7 carries on alone as which trunk?", options=["Upper trunk", "Middle trunk", "Lower trunk", "Medial trunk"], a=1, label="Middle trunk",
         ask="Number three. C seven carries on alone as which trunk?",
         say=["The middle trunk.", "It's the only trunk made from a single root."]),
    dict(level=0, plate=BP, zoom=(1.8, .3, .6), pin=(.34, .615), hide=[], open=[],
         q="C8 and T1 join to form this trunk. Name it.", options=["Upper trunk", "Middle trunk", "Lower trunk", "Posterior trunk"], a=2, label="Lower trunk",
         ask="Number four. C eight and T one join to form this trunk. Name it.",
         say=["It's the lower trunk.", "Also called the inferior trunk. It sits right behind the subclavian artery."]),
    dict(level=0, plate=BP, zoom=(1.6, .8, .2), pin=(.868, .168), hide=[], open=[],
         q="Name this nerve. It supplies the biceps.", options=["Musculocutaneous nerve", "Axillary nerve", "Radial nerve", "Median nerve"], a=0, label="Musculocutaneous nerve",
         ask="Number five. Name this nerve. It supplies the biceps.",
         say=["It's the musculocutaneous nerve.", "It supplies the biceps brachii, the brachialis, and the coracobrachialis. All three muscles are on the front of the arm."]),
    dict(level=0, plate=BP, zoom=(1.6, .8, .68), pin=(.874, .684), hide=[], open=[],
         q="This is the nerve you hit when you bang your funny bone. Name it.", options=["Radial nerve", "Median nerve", "Ulnar nerve", "Axillary nerve"], a=2, label="Ulnar nerve",
         ask="Number six. This is the nerve you hit when you bang your funny bone. Name it.",
         say=["It's the ulnar nerve.", "It supplies most of the small muscles in the hand."]),
    # ---------- level 2
    dict(level=1, plate=BP, zoom=(1.6, .68, .25), pin=(.69, .235), hide=[], open=[],
         q="The anterior divisions of the upper and middle trunks unite to form this cord. Name it.", options=["Lateral cord", "Medial cord", "Posterior cord", "Superior cord"], a=0, label="Lateral cord",
         ask="Number seven. The anterior divisions of the upper and middle trunks unite to form this cord. Name it.",
         say=["It's the lateral cord.", "It gives off the musculocutaneous nerve, and half of the median nerve."]),
    dict(level=1, plate=BP, zoom=(1.6, .72, .45), pin=(.74, .45), hide=[], open=[],
         q="The posterior divisions of all three trunks unite here. Name this cord.", options=["Lateral cord", "Medial cord", "Posterior cord", "Anterior cord"], a=2, label="Posterior cord",
         ask="Number eight. The posterior divisions of all three trunks unite here. Name this cord.",
         say=["It's the posterior cord.", "It's the only cord that gets fibres from all three trunks."]),
    dict(level=1, plate=BP, zoom=(1.6, .72, .64), pin=(.69, .619), hide=[], open=[],
         q="This cord gives the ulnar nerve, and half of the median nerve. Name it.", options=["Lateral cord", "Medial cord", "Posterior cord", "Upper cord"], a=1, label="Medial cord",
         ask="Number nine. This cord gives the ulnar nerve, and half of the median nerve. Name it.",
         say=["It's the medial cord.", "It's the continuation of the anterior division of the lower trunk."]),
    dict(level=1, plate=BP, zoom=(1.7, .45, .42), pin=(.43, .425), hide=[], open=[],
         q="Each trunk splits in two. What are these six branches called?", options=["Divisions", "Cords", "Roots", "Terminal branches"], a=0, label="Divisions",
         ask="Number ten. Each trunk splits in two. What are these six branches called?",
         say=["They're the divisions.", "Each trunk gives an anterior and a posterior division. They pass behind the clavicle."]),
    dict(level=1, plate=BP, zoom=(1.6, .85, .3), pin=(.869, .319), hide=[], open=[],
         q="This nerve winds round the surgical neck of the humerus. Name it.", options=["Axillary nerve", "Radial nerve", "Musculocutaneous nerve", "Suprascapular nerve"], a=0, label="Axillary nerve",
         ask="Number eleven. This nerve winds round the surgical neck of the humerus. Name it.",
         say=["It's the axillary nerve.", "It comes off the posterior cord, and it supplies the deltoid and the teres minor."]),
    dict(level=1, plate=BP, zoom=(1.6, .85, .42), pin=(.872, .406), hide=[], open=[],
         q="This big posterior cord branch runs round the back of the humerus. Name it.", options=["Radial nerve", "Axillary nerve", "Ulnar nerve", "Median nerve"], a=0, label="Radial nerve",
         ask="Number twelve. This big posterior cord branch runs round the back of the humerus. Name it.",
         say=["It's the radial nerve.", "It supplies the triceps, and all the muscles in the back of the forearm."]),
    # ---------- level 3: real atlas pictures
    dict(level=2, plate=A8, zoom=(1.7, .6, .30), pin=(.665, .36), hide=[H_SCAL, H_SCALMED], open=[0],
         q="The roots emerge between scalenus medius and which muscle?", options=["Scalenus anterior", "Sternocleidomastoid", "Omohyoid", "Levator scapulae"], a=0, label="Scalenus anterior",
         ask="Number thirteen. A real atlas picture now. The roots emerge between scalenus medius and which muscle?",
         say=["It's scalenus anterior.", "The roots and the subclavian artery pass between the two scalene muscles. The subclavian vein runs in front of the anterior one."]),
    dict(level=2, plate=A8, zoom=(1.9, .43, .40), pin=(.435, .44), hide=[H_SERR], open=[0], old="serratus magnus",
         q="Name this muscle that holds the shoulder blade against the ribs.", options=["Serratus anterior", "Rhomboid major", "Pectoralis minor", "Subscapularis"], a=0, label="Serratus anterior",
         ask="Number fourteen. Name this muscle that holds the shoulder blade against the ribs.",
         say=["It's the serratus anterior.", "This atlas calls it the serratus magnus.", "The long thoracic nerve supplies it."]),
    dict(level=2, plate=A8, zoom=(1.7, .27, .46), pin=(.275, .445), hide=[H_CLAV], open=[0],
         q="The divisions of the plexus pass behind the middle of this bone. Name it.", options=["Clavicle", "First rib", "Scapula", "Humerus"], a=0, label="Clavicle",
         ask="Number fifteen. The divisions of the plexus pass behind the middle of this bone. Name it.",
         say=["It's the clavicle.", "Above it you find the roots and trunks. Below it you find the cords and branches."]),
    dict(level=2, plate=A8, zoom=(2.0, .55, .13), pin=(.598, .125), hide=[H_DORS, H_ANT4, H_LONGTH], open=[0], old="dorsalis scapulae",
         q="This nerve arises from C5 and supplies the rhomboids. Name it.", options=["Dorsal scapular nerve", "Long thoracic nerve", "Suprascapular nerve", "Phrenic nerve"], a=0, label="Dorsal scapular nerve",
         ask="Number sixteen. This nerve arises from C five and supplies the rhomboids. Name it.",
         say=["It's the dorsal scapular nerve.", "This atlas calls it dorsalis scapulae. It's one of the two branches that leave straight from the roots."]),
    dict(level=2, plate=A9, zoom=(1.7, .2, .32), pin=(.15, .325), hide=[H_BIC], open=[0],
         q="The musculocutaneous nerve supplies this muscle, with brachialis and coracobrachialis. Name it.", options=["Biceps brachii", "Triceps brachii", "Deltoid", "Brachioradialis"], a=0, label="Biceps brachii",
         ask="Number seventeen. The musculocutaneous nerve supplies this muscle, with brachialis and coracobrachialis. Name it.",
         say=["It's the biceps brachii.", "This picture shows the short head, with the nerve running underneath."]),
    dict(level=2, plate=A9, zoom=(1.7, .2, .5), pin=(.30, .50), hide=[H_TRI1, H_TRI2], open=[0],
         q="The radial nerve supplies this muscle on the back of the arm. Name it.", options=["Triceps brachii", "Biceps brachii", "Brachialis", "Coracobrachialis"], a=0, label="Triceps brachii",
         ask="Number eighteen. The radial nerve supplies this muscle on the back of the arm. Name it.",
         say=["It's the triceps brachii.", "The radial nerve supplies it, and then keeps going to the back of the forearm."]),
    # ---------- level 4: expert
    dict(level=3, plate=BP, zoom=(1.5, .25, .62), pin=(.196, .603), hide=[], open=[],
         q="This nerve runs down to the serratus anterior. Which roots feed it?", options=["C5 to C7", "C6 to T1", "C8 and T1", "C5 only"], a=0, label="C5, C6, C7",
         ask="Number nineteen. Expert level. This nerve runs down to the serratus anterior. Which roots feed it?",
         say=["C five, six, and seven.", "It's the long thoracic nerve. It comes straight from the roots, before the trunks form."]),
    dict(level=3, plate=BP, zoom=(1.7, .38, .2), pin=(.372, .155), hide=[], open=[],
         q="This branch supplies supraspinatus and infraspinatus. It leaves from which trunk?", options=["Upper trunk", "Middle trunk", "Lower trunk", "Posterior cord"], a=0, label="Upper trunk",
         ask="Number twenty. This branch supplies supraspinatus and infraspinatus. It leaves from which trunk?",
         say=["The upper trunk.", "It's the suprascapular nerve. The nerve to subclavius also comes off the upper trunk."]),
    dict(level=3, plate=BP, zoom=(1.8, .7, .52), pin=(.686, .569), hide=[], open=[],
         q="This branch, the thoracodorsal nerve, supplies latissimus dorsi. Which cord does it leave from?", options=["Lateral cord", "Medial cord", "Posterior cord", "Upper trunk"], a=2, label="Posterior cord",
         ask="Number twenty one. This branch, the thoracodorsal nerve, supplies latissimus dorsi. Which cord does it leave from?",
         say=["The posterior cord.", "The upper and lower subscapular nerves leave from the same cord."]),
    dict(level=3, plate=BP, zoom=(1.7, .82, .5), pin=(.86, .51), hide=[], open=[],
         q="The lateral and medial roots meet here, in an M shape. Which nerve do they form?", options=["Median nerve", "Ulnar nerve", "Radial nerve", "Musculocutaneous nerve"], a=0, label="Median nerve",
         ask="Number twenty two. The lateral and medial roots meet here, in an M shape. Which nerve do they form?",
         say=["The median nerve.", "Seen from the front, the musculocutaneous, median, and ulnar nerves form a letter M, usually in front of the axillary artery."]),
    dict(level=3, plate=BP, zoom=(1.6, .78, .78), pin=(.757, .755), hide=[], open=[],
         q="These small skin nerves of the arm and forearm leave from which cord?", options=["Lateral cord", "Medial cord", "Posterior cord", "Lower trunk"], a=1, label="Medial cord",
         ask="Number twenty three. These small skin nerves of the arm and forearm leave from which cord?",
         say=["The medial cord.", "The medial cutaneous nerves of the arm and forearm, plus the medial pectoral nerve, all come off it."]),
    dict(level=3, plate=BP, zoom=(1.7, .47, .59), pin=(.47, .586), hide=[], open=[],
         q="This division alone forms the medial cord. Which trunk does it come from?", options=["Upper trunk", "Middle trunk", "Lower trunk", "None of them"], a=2, label="Lower trunk",
         ask="Number twenty four. Last one. This division alone forms the medial cord. Which trunk does it come from?",
         say=["The lower trunk.", "Its anterior division becomes the medial cord. The lateral cord needs two trunks, and the posterior cord needs all three."]),
]
MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 5", title="The 5 parts: RTDCB", plate=BP, line="Rugby Teams Drink Cold Beers",
         intro=["Quick memory trick. The plexus has five parts, always in the same order. Rugby Teams Drink Cold Beers."],
         rows=[dict(tag="R", name="Roots", cue="R · roots · C5 to T1", pin=(.168, .423), dir="r", off=[20, -90], say="R. Roots. Five of them, C five to T one."),
               dict(tag="T", name="Trunks", cue="T · trunks · 3", pin=(.30, .423), dir="r", off=[20, 90], say="T. Trunks. Three of them, upper, middle, and lower."),
               dict(tag="D", name="Divisions", cue="D · divisions · 6", pin=(.43, .425), dir="r", off=[20, -100], say="D. Divisions. Six of them, each trunk splits in two."),
               dict(tag="C", name="Cords", cue="C · cords · 3", pin=(.74, .45), dir="r", off=[20, -90], say="C. Cords. Three of them, lateral, posterior, and medial."),
               dict(tag="B", name="Branches", cue="B · branches · 5", pin=(.92, .519), dir="l", off=[-20, 120], say="B. Branches. Five terminal branches.")],
         end=["Rugby Teams Drink Cold Beers. Roots, trunks, divisions, cords, branches."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 5", title="5 terminal branches: MARMU", plate=BP, line="M A R M U, from top to bottom",
         intro=["Quick memory trick. The five terminal branches, from the thumb side to the little finger side. M, A, R, M, U."],
         rows=[dict(tag="M", name="Musculocutaneous", cue="M · biceps", pin=(.868, .168), dir="l", off=[-30, -30], say="M. Musculocutaneous. The biceps nerve."),
               dict(tag="A", name="Axillary", cue="A · deltoid", pin=(.869, .319), dir="l", off=[-30, -30], say="A. Axillary. The deltoid nerve."),
               dict(tag="R", name="Radial", cue="R · triceps", pin=(.872, .406), dir="l", off=[-30, 30], say="R. Radial. The triceps nerve."),
               dict(tag="M", name="Median", cue="M · forearm flexors", pin=(.94, .52), dir="l", off=[-40, -40], say="M. Median. Most of the forearm flexors."),
               dict(tag="U", name="Ulnar", cue="U · the funny bone", pin=(.874, .684), dir="l", off=[-30, 30], say="U. Ulnar. The funny bone nerve.")],
         end=["M, A, R, M, U. Five terminal branches."]),
    dict(after=2, kicker="MEMORY TRICK · NAME ALL 3", title="Lateral cord: LLM", plate=BP, line="Lateral pectoral, Lateral root, Musculocutaneous",
         intro=["Bonus memory trick. The lateral cord gives three things. L, L, M."],
         rows=[dict(tag="L", name="Lateral pectoral nerve", cue="L · lateral pectoral", pin=(.702, .17), dir="l", off=[-30, -70], say="L. The lateral pectoral nerve."),
               dict(tag="L", name="Lateral root of median", cue="L · lateral root of median", pin=(.806, .343), dir="l", off=[-40, 70], say="L. The lateral root of the median nerve."),
               dict(tag="M", name="Musculocutaneous", cue="M · musculocutaneous", pin=(.829, .201), dir="l", off=[-20, -30], say="M. The musculocutaneous nerve.")],
         end=["L, L, M. Three from the lateral cord."]),
    dict(after=3, kicker="MEMORY TRICK · NAME ALL 4", title="Posterior cord: STAR", plate=BP, line="Subscapulars, Thoracodorsal, Axillary, Radial",
         intro=["Last memory trick. The posterior cord gives four groups of nerves. S, T, A, R. Star."],
         rows=[dict(tag="S", name="Subscapular nerves", cue="S · upper + lower subscapular", pin=(.699, .363), dir="l", off=[-40, -55], say="S. The upper and lower subscapular nerves."),
               dict(tag="T", name="Thoracodorsal", cue="T · latissimus dorsi", pin=(.686, .569), dir="l", off=[-40, 60], say="T. The thoracodorsal nerve, to latissimus dorsi."),
               dict(tag="A", name="Axillary", cue="A · deltoid", pin=(.869, .319), dir="l", off=[-30, -70], say="A. The axillary nerve."),
               dict(tag="R", name="Radial", cue="R · triceps", pin=(.872, .406), dir="l", off=[-30, 50], say="R. The radial nerve.")],
         end=["S, T, A, R. Star."]),
]
CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the brachial plexus better than most students.",
    "Tell me your score in the comments, and which nerve got you.",
    "Next time: what happens in your body when you yawn.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Plexus pro"]]
HOOK = [("5 ROOTS", "C5 to T1", "five"), ("THE WEB", "roots to branches", "web")]
NEXT = "What happens in your body when you yawn"
THUMB = dict(big="ARM NERVES?", sub="BRACHIAL PLEXUS QUIZ", q=4, zoom=1.6, hl=0, bg="yellow")
INTRO_IMG = "plates/bp.png"
EXTRA_DICT = """brachial B R EY K IY AH L
plexus P L EH K S AH S
musculocutaneous M AH S K Y AH L OW K Y UW T EY N IY AH S
axillary AE K S AH L EH R IY
radial R EY D IY AH L
ulnar AH L N ER
supraspinatus S UW P R AH S P AY N EY T AH S
infraspinatus IH N F R AH S P AY N EY T AH S
suprascapular S UW P R AH S K AE P Y AH L ER
subscapular S AH B S K AE P Y AH L ER
thoracodorsal TH AO R AH K OW D AO R S AH L
subclavius S AH B K L EY V IY AH S
subclavian S AH B K L EY V IY AH N
rhomboids R AA M B OY D Z
rhomboid R AA M B OY D
scalenus S K AH L IY N AH S
scalene S K EY L IY N
serratus S EH R EY T AH S
latissimus L AH T IH S AH M AH S
dorsi D AO R S AY
pectoral P EH K T ER AH L
pectoralis P EH K T ER EY L IH S
coracobrachialis K AO R AH K OW B R EY K IY EY L IH S
brachialis B R EY K IY EY L IH S
brachioradialis B R EY K IY OW R EY D IY EY L IH S
cutaneous K Y UW T EY N IY AH S
humerus HH Y UW M ER AH S
clavicle K L AE V IH K AH L
scapula S K AE P Y AH L AH
scapulae S K AE P Y AH L IY
dorsalis D AO R S EY L IH S
sternocleidomastoid S T ER N OW K L AY D OW M AE S T OY D
omohyoid OW M OW HH AY OY D
deltoid D EH L T OY D
triceps T R AY S EH P S
biceps B AY S EH P S
cords K AO R D Z
practising P R AE K T IH S IH NG
fibres F AY B ER Z
mnemonic N IH M AA N IH K
RTDCB AA R T IY D IY S IY B IY
MARMU M AA R M UW
LLM EH L EH L EH M
"""

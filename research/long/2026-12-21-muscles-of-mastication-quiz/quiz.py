# Muscles of Mastication Quiz (long QUIZ, Monday 2026-12-21). Plates: Gray's Anatomy 1918 Figs. 378, 380, 382, 383 (public domain) + our own schematics (chew, face).
TITLE = "Muscles of Mastication Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

HF = {"src": "plates/a378.png", "aspect": 2115 / 2371}   # head, face, neck muscles
BU = {"src": "plates/a380.png", "aspect": 921 / 1492}    # cheek / buccinator
TE = {"src": "plates/a382.png", "aspect": 1615 / 1264}   # temporalis
PT = {"src": "plates/a383.png", "aspect": 1410 / 1095}   # pterygoids + mandible
CH = {"src": "plates/chew.png", "aspect": 1}
FC = {"src": "plates/face.png", "aspect": 1}

# printed label boxes [x, y, w, h] (fractions of the plate)
# --- Fig. 378 (HF)
B = dict(
  frontalis=[.33, .105, .11, .065], corrugator=[.15, .183, .13, .03], procerus=[.215, .245, .06, .09],
  oculi=[.385, .2, .05, .055], orbeye=[.30, .245, .115, .05], zygo=[.35, .325, .07, .115],
  mass1=[.40, .32, .065, .07], mass2=[.405, .37, .075, .08], mass3=[.47, .335, .06, .06],
  bucc=[.355, .405, .05, .045], risor=[.36, .42, .065, .025], orbmouth=[.24, .395, .075, .045], oris=[.27, .435, .045, .025],
  ment=[.165, .475, .085, .03], occip=[.69, .27, .1, .09], sup=[.57, .2, .09, .04],
  scm=[.55, .405, .1, .07], trap=[.67, .565, .14, .175], plat=[.445, .61, .23, .04])
MASS = [B["mass1"], B["mass2"], B["mass3"]]
# --- Fig. 382 (TE)
TEMP = [[.32, .55, .15, .085], [.47, .455, .17, .095], [.64, .4, .2, .095]]
TBONE = [.6, .72, .15, .08]
CORON = [.29, .78, .14, .1]
# --- Fig. 383 (PT)
LAT = [[.47, .31, .09, .08], [.61, .395, .08, .07], [.5, .5, .12, .09]]
MED = [[.51, .62, .09, .08], [.60, .72, .07, .08]]
CONDYLE = [.70, .395, .075, .04]; DISC = [.66, .36, .1, .05]; NECK = [.66, .52, .06, .09]; RAMUS = [.645, .625, .045, .17]; ANGLE = [.58, .86, .11, .09]
# --- Fig. 380 (BU)
BUCC380 = [.455, .355, .2, .07]

INTRO = [
    "Muscles of mastication. Three of the four close your jaw. Only one opens it. Which one?",
    "Twenty four questions on the chewing muscles, the face muscles, and the nerves that run them.",
    "You get five seconds for each one. Keep score, and be honest with yourself.",
    "Level one is the chewing muscles. After that, it gets hard.",
]
LEVELS = [("Chewing muscles", "Level one. The four chewing muscles."),
          ("Face muscles", "Level two. The muscles of your face."),
          ("Jaw and small muscles", "Level three. The jaw joint, and the small muscles that are easy to mix up."),
          ("Expert", "Level four. Expert. Nerves, neck muscles, and tricks.")]
Q = [
    # ---------- level 1: chewing muscles
    dict(level=0, plate=HF, zoom=(1.9, .45, .41), pin=(.46, .405), hide=MASS + [B["bucc"], B["plat"], B["zygo"], B["ment"]], open=[0, 1, 2],
         q="Name this powerful chewing muscle on the side of the cheek.", options=["Masseter", "Temporalis", "Buccinator", "Platysma"], a=0, label="Masseter",
         ask="Number one. Name this powerful chewing muscle on the side of the cheek.",
         say=["It's the masseter.", "It runs from the cheekbone down to the angle of the jaw, and it closes the mouth with great force."]),
    dict(level=0, plate=TE, zoom=(1.3, .62, .4), pin=(.62, .33), hide=TEMP + [TBONE], open=[0, 1, 2],
         q="Name this fan-shaped muscle on the side of the skull.", options=["Temporalis", "Masseter", "Frontalis", "Medial pterygoid"], a=0, label="Temporalis",
         ask="Number two. Name this fan-shaped muscle on the side of the skull.",
         say=["It's the temporalis.", "Its fibres converge under the cheekbone and attach to the coronoid process of the jaw."]),
    dict(level=0, plate=PT, zoom=(1.7, .6, .45), pin=(.585, .37), hide=LAT + MED, open=[0, 1, 2], old="pterygoideus externus",
         q="This muscle runs sideways to the jaw joint. Which chewing muscle is it?", options=["Lateral pterygoid", "Medial pterygoid", "Masseter", "Temporalis"], a=0, label="Lateral pterygoid",
         ask="Number three. This muscle runs sideways to the jaw joint. Which chewing muscle is it?",
         say=["It's the lateral pterygoid.", "This atlas calls it the pterygoideus externus.", "It's the one chewing muscle that helps open the mouth, and it pulls the jaw forward."]),
    dict(level=0, plate=PT, zoom=(1.7, .6, .7), pin=(.56, .82), hide=LAT + MED, open=[3, 4], old="pterygoideus internus",
         q="This muscle sits on the inner surface of the jaw. Name it.", options=["Medial pterygoid", "Lateral pterygoid", "Masseter", "Buccinator"], a=0, label="Medial pterygoid",
         ask="Number four. This muscle sits on the inner surface of the jaw. Name it.",
         say=["It's the medial pterygoid.", "This atlas calls it the pterygoideus internus.", "It closes the jaw, and it teams up with the masseter to form a sling around the angle of the mandible."]),
    dict(level=0, plate=TE, zoom=(1.3, .62, .4), pin=(.62, .33), hide=TEMP + [TBONE], open=[0, 1, 2],
         q="One nerve supplies all four chewing muscles. Which one?", options=["Mandibular nerve (V3)", "Facial nerve (VII)", "Maxillary nerve (V2)", "Hypoglossal nerve (XII)"], a=0, label="Mandibular nerve (V3)",
         ask="Number five. One nerve supplies all four chewing muscles. Which one?",
         say=["The mandibular nerve, V three.", "It's the third branch of the trigeminal nerve. The facial nerve does the face, and the trigeminal nerve does the chewing."]),
    dict(level=0, plate=TE, zoom=(2.0, .33, .78), pin=(.325, .755), hide=[CORON], open=[0],
         q="The temporalis tendon attaches to this part of the jaw. Name it.", options=["Coronoid process", "Mandibular condyle", "Angle of the mandible", "Mental protuberance"], a=0, label="Coronoid process",
         ask="Number six. The temporalis tendon attaches to this part of the jaw. Name it.",
         say=["The coronoid process.", "It's the pointed part at the front of the ramus. The condyle is the one behind it, in the joint."]),
    # ---------- level 2: face muscles
    dict(level=1, plate=HF, zoom=(1.7, .42, .15), pin=(.43, .115), hide=[B["frontalis"], B["occip"], B["procerus"], B["corrugator"]], open=[0],
         q="This muscle raises your eyebrows and wrinkles your forehead. Name it.", options=["Frontalis", "Occipitalis", "Procerus", "Corrugator"], a=0, label="Frontalis",
         ask="Number seven. This muscle raises your eyebrows and wrinkles your forehead. Name it.",
         say=["It's the frontalis.", "It gives your face a look of surprise, and it's supplied by the temporal branch of the facial nerve."]),
    dict(level=1, plate=HF, zoom=(1.9, .36, .25), pin=(.44, .255), hide=[B["oculi"], B["orbeye"], B["orbmouth"], B["oris"], B["corrugator"], B["procerus"]], open=[0, 1],
         q="This ring of muscle closes your eyelids. Name it.", options=["Orbicularis oculi", "Orbicularis oris", "Corrugator", "Procerus"], a=0, label="Orbicularis oculi",
         ask="Number eight. This ring of muscle closes your eyelids. Name it.",
         say=["It's the orbicularis oculi.", "Oculi means of the eye. It closes the eyelids, and it's the muscle behind squinting and blinking."]),
    dict(level=1, plate=HF, zoom=(2.0, .33, .42), pin=(.325, .415), hide=[B["orbmouth"], B["oris"], B["oculi"], B["orbeye"], B["bucc"], B["ment"], B["risor"]], open=[2, 3],
         q="Kissing and whistling use this muscle around the mouth. Name it.", options=["Orbicularis oris", "Buccinator", "Mentalis", "Risorius"], a=0, label="Orbicularis oris",
         ask="Number nine. Kissing and whistling use this muscle around the mouth. Name it.",
         say=["It's the orbicularis oris.", "Oris means of the mouth. It's a sphincter that closes and puckers the lips."]),
    dict(level=1, plate=HF, zoom=(2.0, .38, .4), pin=(.42, .34), hide=[B["zygo"], B["risor"], B["ment"], B["plat"]], open=[0],
         q="Which muscle lifts the corner of your mouth when you smile?", options=["Zygomaticus", "Risorius", "Mentalis", "Platysma"], a=0, label="Zygomaticus",
         ask="Number ten. Which muscle lifts the corner of your mouth when you smile?",
         say=["The zygomaticus.", "It runs from the cheekbone to the corner of the mouth, and it pulls the corner up and back."]),
    dict(level=1, plate=BU, zoom=(1.6, .55, .42), pin=(.5, .43), hide=[BUCC380], open=[0],
         q="This cheek muscle keeps food between your teeth while you chew. Name it.", options=["Buccinator", "Masseter", "Zygomaticus", "Risorius"], a=0, label="Buccinator",
         ask="Number eleven. This cheek muscle keeps food between your teeth while you chew. Name it.",
         say=["It's the buccinator.", "It also helps when you blow, which is why it's called the trumpeter's muscle."]),
    dict(level=1, plate=HF, zoom=(1.9, .36, .25), pin=(.44, .255), hide=[B["oculi"], B["orbeye"], B["orbmouth"], B["oris"], B["frontalis"], B["zygo"]], open=[0, 1],
         q="One nerve supplies all the muscles of facial expression. Which one?", options=["Facial nerve (VII)", "Trigeminal nerve (V)", "Glossopharyngeal nerve (IX)", "Accessory nerve (XI)"], a=0, label="Facial nerve (VII)",
         ask="Number twelve. One nerve supplies all the muscles of facial expression. Which one?",
         say=["The facial nerve, number seven.", "Remember it this way. V three chews, and seven makes faces."]),
    # ---------- level 3: jaw and small muscles
    dict(level=2, plate=PT, zoom=(2.2, .76, .46), pin=(.745, .445), hide=[CONDYLE, RAMUS, ANGLE], open=[0],
         q="Name this knob at the top of the jaw. It sits in the jaw joint.", options=["Condyle", "Coronoid process", "Angle", "Ramus"], a=0, label="Condyle",
         ask="Number thirteen. Name this knob at the top of the jaw. It sits in the jaw joint.",
         say=["The condyle.", "It fits into the mandibular fossa of the temporal bone, and together they make the temporomandibular joint."]),
    dict(level=2, plate=PT, zoom=(2.0, .67, .72), pin=(.667, .60), hide=[CONDYLE, RAMUS, ANGLE], open=[1],
         q="Masseter and medial pterygoid both attach to this vertical part of the jaw. Name it.", options=["Ramus", "Body", "Angle", "Condyle"], a=0, label="Ramus",
         ask="Number fourteen. The masseter and medial pterygoid both attach to this vertical part of the jaw. Name it.",
         say=["The ramus.", "The masseter attaches to its outer surface, and the medial pterygoid to its inner surface."]),
    dict(level=2, plate=PT, zoom=(2.3, .74, .4), pin=(.69, .418), hide=[DISC], open=[0],
         q="This pad of cartilage sits between the condyle and the skull. Name it.", options=["Articular disc", "Meniscus of the knee", "Mandibular fossa", "Coronoid process"], a=0, label="Articular disc",
         ask="Number fifteen. This pad of cartilage sits between the condyle and the skull. Name it.",
         say=["The articular disc.", "It splits the jaw joint into an upper and a lower compartment. The lateral pterygoid attaches to it, and pulls it forward when you open wide."]),
    dict(level=2, plate=HF, zoom=(2.0, .3, .47), pin=(.275, .49), hide=[B["ment"], B["risor"], B["zygo"], B["orbmouth"], B["oris"]], open=[0], 
         q="This small muscle pushes up the skin of your chin. Name it.", options=["Mentalis", "Risorius", "Zygomaticus", "Orbicularis oris"], a=0, label="Mentalis",
         ask="Number sixteen. This small muscle pushes up the skin of your chin. Name it.",
         say=["The mentalis.", "It raises the chin skin and pushes out the lower lip, the pouting muscle."]),
    dict(level=2, plate=HF, zoom=(2.0, .43, .45), pin=(.455, .435), hide=[B["risor"], B["zygo"], B["bucc"], B["ment"]], open=[0],
         q="This muscle pulls the corner of the mouth sideways, like a grin. Name it.", options=["Risorius", "Zygomaticus", "Buccinator", "Mentalis"], a=0, label="Risorius",
         ask="Number seventeen. This muscle pulls the corner of the mouth sideways, like a grin. Name it.",
         say=["The risorius.", "It comes from Latin for laughter. The zygomaticus pulls the corner up, and the risorius pulls it straight back."]),
    dict(level=2, plate=HF, zoom=(2.2, .3, .22), pin=(.30, .205), hide=[B["corrugator"], B["procerus"], B["frontalis"], B["oculi"], B["orbeye"]], open=[0],
         q="This small muscle pulls your eyebrows together when you frown. Name it.", options=["Corrugator", "Procerus", "Frontalis", "Orbicularis oculi"], a=0, label="Corrugator supercilii",
         ask="Number eighteen. This small muscle pulls your eyebrows together when you frown. Name it.",
         say=["The corrugator supercilii.", "It draws the eyebrows together and down. The procerus is next to it, and it wrinkles the bridge of the nose."]),
    # ---------- level 4: expert
    dict(level=3, plate=HF, zoom=(1.6, .55, .68), pin=(.47, .69), hide=[B["plat"], B["scm"], B["trap"], B["mass1"], B["mass2"], B["mass3"]], open=[0],
         q="This thin sheet tenses the skin of your neck. Name it.", options=["Platysma", "Sternocleidomastoid", "Trapezius", "Masseter"], a=0, label="Platysma",
         ask="Number nineteen. Expert level. This thin sheet tenses the skin of your neck. Name it.",
         say=["The platysma.", "It's a muscle of facial expression, even though it covers the neck. It's supplied by the cervical branch of the facial nerve."]),
    dict(level=3, plate=HF, zoom=(1.6, .68, .5), pin=(.665, .47), hide=[B["scm"], B["trap"], B["plat"], B["occip"]], open=[0],
         q="This muscle turns your head to the opposite side. Which nerve supplies it?", options=["Accessory nerve (XI)", "Facial nerve (VII)", "Vagus nerve (X)", "Hypoglossal nerve (XII)"], a=0, label="Accessory nerve (XI)",
         ask="Number twenty. This muscle turns your head to the opposite side. Which nerve supplies it?",
         say=["The accessory nerve, number eleven.", "That's the sternocleidomastoid. The trapezius gets the same nerve, so a weak shoulder shrug and a weak head turn go together."]),
    dict(level=3, plate=BU, zoom=(1.6, .55, .42), pin=(.5, .43), hide=[BUCC380], open=[],
         q="The buccinator sits in the cheek and you use it to chew. Which nerve moves it?", options=["Facial nerve (VII)", "Mandibular nerve (V3)", "Maxillary nerve (V2)", "Hypoglossal nerve (XII)"], a=0, label="Facial nerve (VII)",
         ask="Number twenty one. The buccinator sits in the cheek and you use it to chew. Which nerve moves it?",
         say=["The facial nerve, number seven.", "It's a trap. The buccinator is a facial expression muscle. The buccal nerve from V three only gives it feeling, not movement."]),
    dict(level=3, plate=HF, zoom=(1.6, .55, .68), pin=(.47, .69), hide=[B["plat"], B["scm"], B["trap"]], open=[0],
         q="The platysma is supplied by which branch of the facial nerve?", options=["Cervical branch", "Buccal branch", "Zygomatic branch", "Temporal branch"], a=0, label="Cervical branch",
         ask="Number twenty two. The platysma is supplied by which branch of the facial nerve?",
         say=["The cervical branch.", "It's the lowest of the five branches. We'll meet all five in the memory trick."]),
    dict(level=3, plate=HF, zoom=(1.7, .76, .4), pin=(.775, .405), hide=[B["occip"], B["sup"], B["frontalis"]], open=[0],
         q="This muscle pulls the scalp backward. Name it.", options=["Occipitalis", "Frontalis", "Auricularis superior", "Temporalis"], a=0, label="Occipitalis",
         ask="Number twenty three. This muscle pulls the scalp backward. Name it.",
         say=["The occipitalis.", "It works with the frontalis, and a flat tendon between them, the galea aponeurotica, joins the two."]),
    dict(level=3, plate=TE, zoom=(1.5, .72, .55), pin=(.76, .6), hide=[], open=[],
         q="The temporalis retracts the jaw. Which fibres do that job?", options=["Posterior fibres", "Anterior fibres", "Deep fibres", "None of them"], a=0, label="Posterior fibres",
         ask="Number twenty four. Last one. The temporalis retracts the jaw. Which fibres do that job?",
         say=["The posterior fibres.", "They run almost horizontally, so they pull the jaw back. The anterior fibres run more vertically, and they lift the jaw."]),
]
MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 4", title="Chewing: MTML", plate=CH, line="My Teeth Mash Lunch",
         intro=["Quick memory trick. The four muscles of mastication. My Teeth Mash Lunch."],
         rows=[dict(tag="M", name="Masseter", cue="M · closes the jaw", pin=(.52, .65), dir="l", off=[-30, -60], say="M. Masseter. It closes the jaw."),
               dict(tag="T", name="Temporalis", cue="T · closes + retracts", pin=(.64, .30), dir="l", off=[-30, -70], say="T. Temporalis. Closes the jaw, and the back fibres pull it back."),
               dict(tag="M", name="Medial pterygoid", cue="M · closes, inner side", pin=(.655, .72), dir="l", off=[-20, 90], say="M. Medial pterygoid. It closes the jaw from the inside."),
               dict(tag="L", name="Lateral pterygoid", cue="L · opens the mouth", pin=(.61, .535), dir="r", off=[40, -40], say="L. Lateral pterygoid. The only one that opens the mouth.")],
         end=["My Teeth Mash Lunch. Masseter, temporalis, medial pterygoid, lateral pterygoid."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 5", title="Facial nerve: Two Zebras Bit My Cousin", plate=FC, line="Two Zebras Bit My Cousin",
         intro=["Memory trick. The facial nerve splits into five branches. Two Zebras Bit My Cousin."],
         rows=[dict(tag="T", name="Temporal", cue="T · forehead and eyebrow", pin=(.562, .225), dir="r", off=[40, -20], say="T. Temporal. To the forehead and the eyebrow."),
               dict(tag="Z", name="Zygomatic", cue="Z · cheekbone and eye", pin=(.455, .352), dir="l", off=[-40, -40], say="Z. Zygomatic. To the cheekbone and the muscle around the eye."),
               dict(tag="B", name="Buccal", cue="B · cheek and mouth", pin=(.385, .519), dir="l", off=[-40, 20], say="B. Buccal. To the cheek and the corner of the mouth."),
               dict(tag="M", name="Marginal mandibular", cue="M · lower lip and chin", pin=(.41, .654), dir="r", off=[60, 0], say="M. Marginal mandibular. Along the jaw, to the lower lip and chin."),
               dict(tag="C", name="Cervical", cue="C · the platysma", pin=(.603, .78), dir="r", off=[40, 60], say="C. Cervical. Down into the neck, to the platysma.")],
         end=["Two Zebras Bit My Cousin. Temporal, zygomatic, buccal, marginal mandibular, cervical."]),
    dict(after=2, kicker="MEMORY TRICK · 3 CLOSE, 1 OPENS", title="Lateral Lowers", plate=CH, line="Three close the jaw. Lateral lowers it.",
         intro=["Last memory trick. Three chewing muscles close the jaw. One lowers it. Lateral lowers."],
         rows=[dict(tag="C", name="Masseter", cue="closes", pin=(.52, .65), dir="l", off=[-30, -60], say="Masseter. It closes."),
               dict(tag="C", name="Temporalis", cue="closes", pin=(.64, .30), dir="l", off=[-30, -70], say="Temporalis. It closes."),
               dict(tag="C", name="Medial pterygoid", cue="closes", pin=(.655, .72), dir="l", off=[-20, 90], say="Medial pterygoid. It closes."),
               dict(tag="O", name="Lateral pterygoid", cue="lowers = opens", pin=(.61, .535), dir="r", off=[40, -40], say="Lateral pterygoid. It lowers the jaw, so it opens the mouth.")],
         end=["Three close, one opens. Lateral lowers."]),
]
CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the chewing muscles better than most students.",
    "Tell me your score in the comments, and which muscle got you.",
    "Next time: what happens in your body when you hold your breath.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Jaw pro"]]
HOOK = [("3 CLOSE", "the jaw", "three"), ("1 OPENS", "the mouth", "one")]
NEXT = "What happens when you hold your breath"
THUMB = dict(big="WHICH ONE OPENS?", sub="MUSCLES OF MASTICATION QUIZ", q=4, zoom=1.6, hl=0, bg="yellow")
INTRO_IMG = "plates/chew.png"
EXTRA_DICT = """mastication M AE S T IH K EY SH AH N
masseter M AE S IY T ER
temporalis T EH M P ER EY L IH S
pterygoid T EH R IH G OY D
pterygoideus T EH R IH G OY D IY AH S
externus EH K S T ER N AH S
internus IH N T ER N AH S
buccinator B AH K S AH N EY T ER
buccal B AH K AH L
zygomaticus Z AY G AH M AE T IH K AH S
zygomatic Z AY G AH M AE T IH K
orbicularis AO R B IH K Y AH L EH R IH S
oculi AA K Y AH L AY
oris AO R IH S
risorius R IH S AO R IY AH S
mentalis M EH N T EY L IH S
platysma P L AH T IH Z M AH
corrugator K AO R AH G EY T ER
supercilii S UW P ER S IH L IY AY
procerus P R OW S IH R AH S
frontalis F R AH N T EY L IH S
occipitalis AA K S IH P IH T EY L IH S
auricularis AO R IH K Y AH L EH R IH S
aponeurotica AE P AH N UH R AA T IH K AH
galea G EY L IY AH
coronoid K AO R AH N OY D
condyle K AA N D AY L
ramus R EY M AH S
mandibular M AE N D IH B Y AH L ER
mandible M AE N D AH B AH L
mandibular M AE N D IH B Y AH L ER
temporomandibular T EH M P ER OW M AE N D IH B Y AH L ER
trigeminal T R AY JH EH M IH N AH L
glossopharyngeal G L AA S OW F ER IH N JH IY AH L
hypoglossal HH AY P OW G L AA S AH L
sternocleidomastoid S T ER N OW K L AY D OW M AE S T OY D
trapezius T R AH P IY Z IY AH S
sphincter S F IH NG K T ER
protuberance P R OW T UW B ER AH N S
meniscus M AH N IH S K AH S
fossa F AA S AH
fibres F AY B ER Z
mnemonic N IH M AA N IH K
MTML EH M T IY EH M EH L
practising P R AE K T IH S IH NG
cheekbone CH IY K B OW N
trumpeter T R AH M P AH T ER
"""

# Lumbar Plexus Quiz (long QUIZ, Friday 2026-12-25). Plates: our own schematic (lp) + Gray's Anatomy 1918 Figs. 822, 430 (public domain).
TITLE = "Lumbar Plexus Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

LP = {"src": "plates/lp.png", "aspect": 1}
A8 = {"src": "plates/a822.png", "aspect": 1871 / 1639}
MU = {"src": "plates/a430.png", "aspect": 682 / 3315}

# printed label boxes [x, y, w, h] on Fig. 822 (fractions of the plate)
N = dict(iliohyp=[.175, .165, .175, .05], ilioing=[.2, .222, .15, .05], genito=[.27, .285, .15, .05], lfc=[.11, .445, .255, .05],
         psoas=[.065, .655, .17, .095], femoral=[.15, .795, .1, .045], accobt=[.155, .835, .205, .045], obt=[.255, .89, .11, .045],
         lst=[.22, .945, .21, .05])
NAMES = list(N.values())
IDX = {k: i for i, k in enumerate(N)}
ROOTS = [[.70, .005, .235, .05], [.725, .075, .13, .05], [.725, .205, .13, .045], [.725, .375, .13, .045], [.725, .555, .13, .045], [.725, .72, .13, .045]]
# printed label boxes on Fig. 430 (muscles)
M = dict(ql1=[.325, .07, .22, .018], ql2=[.305, .108, .2, .018], pmaj=[.45, .243, .065, .075], pmin=[.545, .068, .06, .078],
         iliacus=[.19, .215, .15, .03])
MH = list(M.values())

INTRO = [
    "Lumbar plexus anatomy. Six nerves hide inside one muscle in your lower back, and together they run your thigh.",
    "They weave into a network called the lumbar plexus. Can you name every branch?",
    "Twenty four questions, four levels. You get five seconds for each one.",
    "Keep score, and be honest with yourself. Level one is the easy part. After that, it gets hard.",
]
LEVELS = [("Roots and big branches", "Level one. The plexus and its big branches."),
          ("Six branches", "Level two. Real atlas picture. The labels are covered, so no peeking."),
          ("Roots and numbers", "Level three. Roots, numbers, and who comes from where."),
          ("Expert", "Level four. Expert. Muscles, and the nerves that run them.")]
Q = [
    # ---------- level 1: schematic
    dict(level=0, plate=LP, zoom=(1.0, .5, .5), pin=(.207, .33), hide=[], open=[],
         q="Which spinal nerves form the lumbar plexus?", options=["L1 to L4", "L4 to S3", "L1 and L2 only", "T6 to T12"], a=0, label="L1 to L4",
         ask="Number one. Which spinal nerves form the lumbar plexus?",
         say=["L one to L four.", "Mostly the front branches of L one, L two, L three, and L four. The last thoracic nerve often adds a small twig."]),
    dict(level=0, plate=LP, zoom=(1.0, .5, .5), pin=(.36, .62), hide=[], open=[],
         q="The plexus lies inside this muscle. Name it.", options=["Psoas major", "Quadratus lumborum", "Iliacus", "Rectus abdominis"], a=0, label="Psoas major",
         ask="Number two. The plexus lies inside this muscle. Name it.",
         say=["The psoas major.", "The nerves form in the muscle, and then leave it at different places along its edges and its front surface."]),
    dict(level=0, plate=LP, zoom=(1.8, .75, .45), pin=(.78, .453), hide=[], open=[],
         q="Name this nerve. It supplies the quadriceps.", options=["Femoral nerve", "Obturator nerve", "Sciatic nerve", "Lateral femoral cutaneous nerve"], a=0, label="Femoral nerve",
         ask="Number three. Name this nerve. It supplies the quadriceps.",
         say=["It's the femoral nerve.", "It's the largest branch of the plexus, and it comes from L two, L three, and L four."]),
    dict(level=0, plate=LP, zoom=(1.8, .75, .57), pin=(.776, .566), hide=[], open=[],
         q="This nerve leaves the pelvis through the obturator canal. Name it.", options=["Obturator nerve", "Femoral nerve", "Genitofemoral nerve", "Ilioinguinal nerve"], a=0, label="Obturator nerve",
         ask="Number four. This nerve leaves the pelvis through the obturator canal. Name it.",
         say=["It's the obturator nerve.", "It supplies the muscles of the inner thigh, the adductors."]),
    dict(level=0, plate=LP, zoom=(1.7, .5, .82), pin=(.47, .857), hide=[], open=[],
         q="L4 and L5 join to form this trunk. Name it.", options=["Lumbosacral trunk", "Femoral nerve", "Sciatic nerve", "Pudendal nerve"], a=0, label="Lumbosacral trunk",
         ask="Number five. L four and L five join to form this trunk. Name it.",
         say=["The lumbosacral trunk.", "It runs down into the pelvis, where it joins the sacral plexus."]),
    dict(level=0, plate=LP, zoom=(1.8, .75, .33), pin=(.78, .355), hide=[], open=[],
         q="This purely sensory nerve supplies the skin of the outer thigh. Name it.", options=["Lateral femoral cutaneous nerve", "Femoral nerve", "Saphenous nerve", "Obturator nerve"], a=0, label="Lateral femoral cutaneous nerve",
         ask="Number six. This purely sensory nerve supplies the skin of the outer thigh. Name it.",
         say=["The lateral femoral cutaneous nerve.", "It has no motor fibres at all. It carries only feeling."]),
    # ---------- level 2: Gray 822 with printed names covered
    dict(level=1, plate=A8, zoom=(1.7, .4, .22), pin=(.365, .188), hide=NAMES, open=[IDX["iliohyp"]],
         q="Name this nerve. It comes from L1 and supplies skin above the pubic bone.", options=["Iliohypogastric nerve", "Ilioinguinal nerve", "Genitofemoral nerve", "Femoral nerve"], a=0, label="Iliohypogastric nerve",
         ask="Number seven. Name this nerve. It comes from L one and supplies skin above the pubic bone.",
         say=["The iliohypogastric nerve.", "It runs just above the hip bone, and its skin branch ends over the pubis."]),
    dict(level=1, plate=A8, zoom=(1.7, .4, .27), pin=(.36, .235), hide=NAMES, open=[IDX["ilioing"]],
         q="This nerve travels through the inguinal canal. Name it.", options=["Ilioinguinal nerve", "Iliohypogastric nerve", "Obturator nerve", "Lateral femoral cutaneous nerve"], a=0, label="Ilioinguinal nerve",
         ask="Number eight. This nerve travels through the inguinal canal. Name it.",
         say=["The ilioinguinal nerve.", "It enters the canal and supplies skin of the groin and the upper inner thigh."]),
    dict(level=1, plate=A8, zoom=(1.7, .45, .32), pin=(.46, .305), hide=NAMES, open=[IDX["genito"]],
         q="This nerve splits into a genital branch and a femoral branch. Name it.", options=["Genitofemoral nerve", "Ilioinguinal nerve", "Obturator nerve", "Femoral nerve"], a=0, label="Genitofemoral nerve",
         ask="Number nine. This nerve splits into a genital branch and a femoral branch. Name it.",
         say=["The genitofemoral nerve.", "The genital branch supplies the cremaster muscle. The femoral branch supplies skin of the upper thigh. It also pierces the psoas major on its way down."]),
    dict(level=1, plate=A8, zoom=(1.5, .35, .65), pin=(.33, .73), hide=NAMES, open=[IDX["femoral"]],
         q="This is the biggest branch of the plexus. Name it.", options=["Femoral nerve", "Obturator nerve", "Accessory obturator nerve", "Lumbosacral trunk"], a=0, label="Femoral nerve",
         ask="Number ten. This is the biggest branch of the plexus. Name it.",
         say=["The femoral nerve.", "It runs between the psoas major and the iliacus, and goes under the inguinal ligament into the thigh."]),
    dict(level=1, plate=A8, zoom=(1.7, .55, .78), pin=(.545, .805), hide=NAMES, open=[IDX["obt"]],
         q="This branch goes to the adductor muscles of the inner thigh. Name it.", options=["Obturator nerve", "Femoral nerve", "Genitofemoral nerve", "Lateral femoral cutaneous nerve"], a=0, label="Obturator nerve",
         ask="Number eleven. This branch goes to the adductor muscles of the inner thigh. Name it.",
         say=["The obturator nerve.", "It comes from the front divisions of L two, L three, and L four."]),
    dict(level=1, plate=A8, zoom=(1.7, .5, .76), pin=(.49, .795), hide=NAMES, open=[IDX["accobt"]],
         q="Not everyone has this small nerve. Name it.", options=["Accessory obturator nerve", "Obturator nerve", "Genitofemoral nerve", "Ilioinguinal nerve"], a=0, label="Accessory obturator nerve",
         ask="Number twelve. Not everyone has this small nerve. Name it.",
         say=["The accessory obturator nerve.", "Only some people have one. It arises from L three and L four and runs along the edge of the pelvis."]),
    # ---------- level 3: roots and numbers
    dict(level=2, plate=A8, zoom=(1.7, .65, .22), pin=(.70, .245), hide=ROOTS, open=[2],
         q="Which spinal nerve is this?", options=["L1", "L2", "L3", "L4"], a=1, label="L2",
         ask="Number thirteen. Which spinal nerve is this? Count down from the top.",
         say=["It's the second lumbar nerve, L two.", "It gives fibres to the genitofemoral, lateral femoral cutaneous, femoral, and obturator nerves."]),
    dict(level=2, plate=A8, zoom=(1.7, .65, .55), pin=(.70, .575), hide=ROOTS, open=[4],
         q="This root gives a branch to the lumbosacral trunk. Which root is it?", options=["L1", "L2", "L3", "L4"], a=3, label="L4",
         ask="Number fourteen. This root gives a branch to the lumbosacral trunk. Which root is it?",
         say=["It's L four.", "Its lower part joins L five to make the lumbosacral trunk. That is why L four is a bridge between two plexuses."]),
    dict(level=2, plate=LP, zoom=(1.8, .75, .45), pin=(.78, .453), hide=[], open=[],
         q="Which roots form the femoral nerve?", options=["L2 to L4", "L1 and L2", "L4 to S1", "L5 to S2"], a=0, label="L2 to L4",
         ask="Number fifteen. Which roots form the femoral nerve?",
         say=["L two, L three, and L four.", "The knee jerk reflex travels through the femoral nerve, at about L three and L four."]),
    dict(level=2, plate=LP, zoom=(1.8, .75, .33), pin=(.78, .355), hide=[], open=[],
         q="Which roots form the lateral femoral cutaneous nerve?", options=["L2 and L3", "L1 only", "L4 and L5", "L1 and L2"], a=0, label="L2 and L3",
         ask="Number sixteen. Which roots form the lateral femoral cutaneous nerve?",
         say=["L two and L three.", "Only two roots, the smallest pattern of the three nerves that start at L two."]),
    dict(level=2, plate=LP, zoom=(1.8, .75, .25), pin=(.78, .258), hide=[], open=[],
         q="Which roots form the genitofemoral nerve?", options=["L1 and L2", "L2 to L4", "L3 and L4", "L1 only"], a=0, label="L1 and L2",
         ask="Number seventeen. Which roots form the genitofemoral nerve?",
         say=["L one and L two.", "It is the nerve that pierces the psoas major muscle."]),
    dict(level=2, plate=LP, zoom=(1.8, .75, .17), pin=(.78, .191), hide=[], open=[],
         q="The ilioinguinal and iliohypogastric nerves come mainly from which root?", options=["L1", "L2", "L3", "L4"], a=0, label="L1",
         ask="Number eighteen. The ilioinguinal and iliohypogastric nerves come mainly from which root?",
         say=["L one.", "These are the highest branches of the plexus, and they are the only two that run around the body wall instead of down the leg."]),
    # ---------- level 4: muscles + nerves
    dict(level=3, plate=MU, zoom=(1.3, .5, .21), pin=(.50, .21), hide=MH, open=[2],
         q="The lumbar plexus is hidden inside this muscle. Name it.", options=["Psoas major", "Iliacus", "Quadratus lumborum", "Psoas minor"], a=0, label="Psoas major",
         ask="Number nineteen. The lumbar plexus is hidden inside this muscle. Name it.",
         say=["The psoas major.", "Together with the iliacus it forms the iliopsoas, the strongest hip flexor."]),
    dict(level=3, plate=MU, zoom=(1.3, .3, .26), pin=(.24, .28), hide=MH, open=[4],
         q="This muscle joins the psoas major to form the iliopsoas. Name it.", options=["Iliacus", "Quadratus lumborum", "Psoas minor", "Sartorius"], a=0, label="Iliacus",
         ask="Number twenty. This muscle joins the psoas major to form the iliopsoas. Name it.",
         say=["The iliacus.", "It fills the inside of the hip bone, and the femoral nerve supplies it."]),
    dict(level=3, plate=MU, zoom=(1.2, .55, .54), pin=(.56, .535), hide=[], open=[],
         q="Which nerve supplies the muscle we're pointing at, the adductor longus?", options=["Obturator nerve", "Femoral nerve", "Lateral femoral cutaneous nerve", "Genitofemoral nerve"], a=0, label="Obturator nerve",
         ask="Number twenty one. Which nerve supplies the muscle we're pointing at, the adductor longus?",
         say=["The obturator nerve.", "The adductors pull the thigh toward the midline, and the obturator nerve runs most of them."]),
    dict(level=3, plate=MU, zoom=(1.2, .3, .6), pin=(.3, .62), hide=[], open=[],
         q="Which nerve supplies the muscle we're pointing at, the rectus femoris?", options=["Femoral nerve", "Obturator nerve", "Sciatic nerve", "Ilioinguinal nerve"], a=0, label="Femoral nerve",
         ask="Number twenty two. Which nerve supplies the muscle we're pointing at, the rectus femoris?",
         say=["The femoral nerve.", "It supplies all four parts of the quadriceps. They all extend the knee."]),
    dict(level=3, plate=LP, zoom=(1.8, .75, .45), pin=(.78, .453), hide=[], open=[],
         q="Which long skin nerve is the end branch of the femoral nerve?", options=["Saphenous nerve", "Sural nerve", "Lateral femoral cutaneous nerve", "Genitofemoral nerve"], a=0, label="Saphenous nerve",
         ask="Number twenty three. Which long skin nerve is the end branch of the femoral nerve?",
         say=["The saphenous nerve.", "It runs down the inner leg, all the way to the foot, and it is purely sensory."]),
    dict(level=3, plate=LP, zoom=(1.8, .75, .25), pin=(.78, .258), hide=[], open=[],
         q="The cremaster muscle is supplied by a branch of which nerve?", options=["Genitofemoral nerve", "Obturator nerve", "Iliohypogastric nerve", "Femoral nerve"], a=0, label="Genitofemoral nerve",
         ask="Number twenty four. Last one. The cremaster muscle is supplied by a branch of which nerve?",
         say=["The genitofemoral nerve.", "The genital branch is the motor part of the cremasteric reflex. Stroking the inner thigh makes the muscle contract."]),
]
MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 6", title="6 branches: I Invited Grandma, Lily, Fred, Olivia", plate=LP, line="I Invited Grandma, Lily, Fred, Olivia",
         intro=["Quick memory trick. The six branches of the lumbar plexus, from top to bottom. I Invited Grandma, Lily, Fred, Olivia."],
         rows=[dict(tag="I", name="Iliohypogastric", cue="I · highest, skin above pubis", pin=(.78, .12), dir="l", off=[-45, 0], say="I. Iliohypogastric."),
               dict(tag="I", name="Ilioinguinal", cue="I · inguinal canal", pin=(.78, .191), dir="l", off=[-45, 0], say="I. Ilioinguinal."),
               dict(tag="G", name="Genitofemoral", cue="G · pierces psoas", pin=(.78, .258), dir="l", off=[-45, 0], say="G. Genitofemoral."),
               dict(tag="L", name="Lateral femoral cutaneous", cue="L · outer thigh skin", pin=(.78, .355), dir="l", off=[-45, 0], say="L. Lateral femoral cutaneous."),
               dict(tag="F", name="Femoral", cue="F · quadriceps", pin=(.78, .453), dir="l", off=[-45, 0], say="F. Femoral."),
               dict(tag="O", name="Obturator", cue="O · inner thigh", pin=(.776, .566), dir="l", off=[-45, 0], say="O. Obturator.")],
         end=["I Invited Grandma, Lily, Fred, Olivia. Six branches."]),
    dict(after=1, kicker="MEMORY TRICK · THE ROOT PATTERN", title="Roots: 1, 1, 1-2, 2-3, 2-3-4, 2-3-4", plate=LP, line="One, one, one-two, two-three, two-three-four, two-three-four",
         intro=["Next memory trick. The roots follow a number pattern. One, one, one two, two three, two three four, two three four."],
         rows=[dict(tag="I", name="Iliohypogastric", cue="L1", pin=(.78, .12), dir="l", off=[-45, 0], say="Iliohypogastric. L one."),
               dict(tag="I", name="Ilioinguinal", cue="L1", pin=(.78, .191), dir="l", off=[-45, 0], say="Ilioinguinal. L one."),
               dict(tag="G", name="Genitofemoral", cue="L1 · L2", pin=(.78, .258), dir="l", off=[-45, 0], say="Genitofemoral. L one and L two."),
               dict(tag="L", name="Lateral femoral cutaneous", cue="L2 · L3", pin=(.78, .355), dir="l", off=[-45, 0], say="Lateral femoral cutaneous. L two and L three."),
               dict(tag="F", name="Femoral", cue="L2 · L3 · L4", pin=(.78, .453), dir="l", off=[-45, 0], say="Femoral. L two, three, four."),
               dict(tag="O", name="Obturator", cue="L2 · L3 · L4", pin=(.776, .566), dir="l", off=[-45, 0], say="Obturator. L two, three, four.")],
         end=["One, one, one two, two three, two three four, two three four."]),
    dict(after=2, kicker="MEMORY TRICK · WHERE EACH ONE GOES", title="Femoral Front, Obturator Inside", plate=LP, line="Femoral front. Obturator inside.",
         intro=["Last memory trick. Where does each nerve go? Femoral front. Obturator inside."],
         rows=[dict(tag="F", name="Femoral", cue="F · front of thigh", pin=(.78, .453), dir="l", off=[-45, 0], say="F. Femoral. Front of the thigh, the quadriceps and sartorius."),
               dict(tag="O", name="Obturator", cue="O · inside of thigh", pin=(.776, .566), dir="l", off=[-45, 0], say="O. Obturator. Inside of the thigh, the adductors."),
               dict(tag="L", name="Lateral femoral cutaneous", cue="L · outer thigh skin", pin=(.78, .355), dir="l", off=[-45, 0], say="L. Lateral femoral cutaneous. Skin on the outside."),
               dict(tag="G", name="Genitofemoral", cue="G · groin", pin=(.78, .258), dir="l", off=[-45, 0], say="G. Genitofemoral. The groin and the cremaster.")],
         end=["Femoral front. Obturator inside."]),
]
CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the lumbar plexus better than most students.",
    "Tell me your score in the comments, and which nerve got you.",
    "Next time: what happens in your body when you cry.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Plexus pro"]]
HOOK = [("6 NERVES", "one muscle", "six"), ("INSIDE PSOAS", "your lower back", "muscle")]
NEXT = "What happens in your body when you cry"
THUMB = dict(big="INSIDE A MUSCLE?", sub="LUMBAR PLEXUS QUIZ", q=1, zoom=1.25, hl=2, bg="yellow")
INTRO_IMG = "plates/lp.png"
EXTRA_DICT = """lumbar L AH M B ER
plexus P L EH K S AH S
iliohypogastric IH L IY OW HH AY P AH G AE S T R IH K
ilioinguinal IH L IY OW IH NG G W AH N AH L
genitofemoral JH EH N AH T OW F EH M ER AH L
femoral F EH M ER AH L
obturator AA B T ER EY T ER
psoas S OW AH S
iliacus IH L AY AH K AH S
iliopsoas IH L IY OW S OW AH S
lumbosacral L AH M B OW S EY K R AH L
saphenous S AH F IY N AH S
cremaster K R IH M AE S T ER
cremasteric K R IH M AH S T EH R IH K
sartorius S AA R T AO R IY AH S
gracilis G R AE S AH L AH S
pectineus P EH K T IH N IY AH S
quadriceps K W AA D R AH S EH P S
quadratus K W AA D R EY T AH S
lumborum L AH M B AO R AH M
femoris F EH M ER AH S
adductor AH D AH K T ER
adductors AH D AH K T ER Z
inguinal IH NG G W AH N AH L
cutaneous K Y UW T EY N IY AH S
pubis P Y UW B AH S
pubic P Y UW B IH K
practising P R AE K T IH S IH NG
fibres F AY B ER Z
sacral S EY K R AH L
sciatic S AY AE T IH K
pudendal P Y UW D EH N D AH L
"""

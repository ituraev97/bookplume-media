# Pelvis & Hip Bones Quiz (long QUIZ, Friday 2026-12-11). Plates: Gray's Anatomy 1918 Figs. 235, 236, 241, 242, 243, 245 (public domain).
# Coordinates are fractions of each plate image. Where a plate was trimmed at the bottom after measuring, Y() rescales.
TITLE = "Pelvis & Hip Bones Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

HE = {"src": "plates/hip_ext.png", "aspect": 2082 / 2470}
HI = {"src": "plates/hip_int.png", "aspect": 2082 / 2412}
PM = {"src": "plates/pelvis_m.png", "aspect": 1854 / 1311}
PF = {"src": "plates/pelvis_f.png", "aspect": 1910 / 1051}
FT = {"src": "plates/femur_top.png", "aspect": 1683 / 1087}
FP = {"src": "plates/femur_post.png", "aspect": 1250 / 3161}

def yy(f):  # rescale a y fraction measured on the old (taller) crop
    return lambda y: round(y * f, 4)
Y_HI, Y_PF, Y_FT = yy(0.65 / 0.625), yy(0.29 / 0.2726), yy(0.30 / 0.282)
def B(x, y, w, h, r=None, f=lambda v: v):
    b = [x, f(y), w, f(h)]
    return b + [r] if r is not None else b
def P(x, y, f=lambda v: v):
    return (x, f(y))

# ---- label boxes ----
# pelvis (male) Fig. 241
ILI, SAC, COC, PUB, ISC, ARCH, ARC = (B(.185, .09, .105, .08, 8), B(.435, .33, .075, .16), B(.435, .6, .08, .05), B(.295, .685, .09, .05, 15),
                                       B(.205, .775, .125, .115, 40), B(.385, .82, .14, .105), B(.255, .46, .08, .15, -20))
PM_ALL = [ILI, SAC, COC, PUB, ISC, ARCH, ARC]  # indexes: 0 ili 1 sac 2 coc 3 pub 4 isc 5 arch 6 arc
# hip bone, external, Fig. 235
ASIS_L, AIIS_L, PSIS_L, PIIS_L = B(.735, .335, .16, .06), B(.675, .475, .22, .04), B(0.0, .42, .1, .08), B(.02, .5, .1, .07)
GSN_A, GSN_B, LSN = B(.185, .495, .15, .06, 8), B(.265, .545, .06, .09, 70), B(.25, .725, .045, .07, 70)
SPINE_L = B(.05, .695, .15, .04)
ACET_L, ACETN_L = B(.365, .615, .2, .05, 8), B(.47, .715, .08, .04)
OBT = [B(.45, .755, .125, .075), B(.48, .812, .125, .03), B(.45, .885, .125, .03), B(.28, .775, .11, .028), B(.6, .775, .09, .045, -30)]
TUB = [B(.235, .915, .07, .085, 75), B(.265, .965, .13, .04), B(.36, .94, .27, .055, -18)]
GLU = [B(.06, .27, .15, .12, 50)]
# femur top Fig. 243
HEAD_L, FOVEA_L, NECK_L, GT_L, LT_L, TF_L = (B(.36, .19, .1, .075, None, Y_FT), B(.115, .34, .175, .09, None, Y_FT), B(.46, .425, .09, .05, None, Y_FT),
                                             B(.74, .395, .21, .05, None, Y_FT), B(.25, .705, .21, .055, None, Y_FT), B(.545, .335, .14, .09, None, Y_FT))
# femur back Fig. 245
POP_L, ICF_L = B(.295, .811, .225, .022), B(.29, .925, .19, .05)
AT_L, ME_L, LE_L = B(.04, .885, .07, .058), B(.04, .947, .07, .053), B(.725, .921, .145, .028)
# internal hip bone Fig. 236
SYMP, OPP = B(.235, .75, .125, .075, -30, Y_HI), B(.2, .82, .19, .06, -25, Y_HI)
FOSSA = [B(.195, .22, .07, .09, -55, Y_HI), B(.265, .165, .1, .085, -60, Y_HI), B(.29, .25, .06, .06, -55, Y_HI), B(.3, .245, .13, .13, -50, Y_HI)]
# female pelvis Fig. 242
BRIM = [B(.225, .35, .045, .11, -75, Y_PF), B(.315, .225, .035, .05, None, Y_PF), B(.5, .215, .09, .09, 25, Y_PF), B(.595, .325, .06, .12, 70, Y_PF)]
PARCH = B(.38, .815, .14, .105, None, Y_PF)

INTRO = [
    "This pelvis and hip bone quiz starts with a surprise. Each of your hip bones is really three bones.",
    "The ilium, the ischium, and the pubis are separate bones in childhood. They fuse into one in your teens.",
    "Can you name all twenty four landmarks of the pelvis and the thigh bone?",
    "You get five seconds for each question. Keep score, and be honest with yourself.",
    "Level one is easy. Level four is where most students slip.",
]
LEVELS = [
    ("Warm-up: the 3 + 2", "Level one. The warm-up. The bones of the pelvis."),
    ("Hip bone landmarks", "Level two. Landmarks of the hip bone. Now we zoom in."),
    ("The femur", "Level three. The femur, the longest and strongest bone in the body."),
    ("Expert", "Level four. Expert. These ask what attaches here, or what passes through."),
]
Q = [
    # ---- level 1: pelvis (male), Fig. 241
    dict(level=0, plate=PM, zoom=(1.45, .24, .3), pin=P(.17, .31), hide=PM_ALL, open=[0],
         q="Which bone of the hip bone is this big wing?", options=["Ilium", "Ischium", "Pubis", "Sacrum"], a=0, label="Ilium",
         ask="Number one. Each hip bone has three parts. Which one is this big wing?",
         say=["It's the ilium.", "It's the largest of the three, and it's the wing you feel when you put your hands on your hips."]),
    dict(level=0, plate=PM, zoom=(1.5, .3, .72), pin=P(.245, .735), hide=PM_ALL, open=[4],
         q="You sit on this bone. Name it.", options=["Ilium", "Ischium", "Pubis", "Coccyx"], a=1, label="Ischium",
         ask="Number two. You sit on this bone. Name it.",
         say=["It's the ischium.", "The rough bumps at its lower end, the ischial tuberosities, take your weight when you sit."]),
    dict(level=0, plate=PM, zoom=(1.5, .42, .68), pin=P(.42, .745), hide=PM_ALL, open=[3],
         q="This bone forms the front of the pelvis. Name it.", options=["Pubis", "Ischium", "Ilium", "Sacrum"], a=0, label="Pubis",
         ask="Number three. This bone makes the front of the pelvis, where the two sides meet. Name it.",
         say=["It's the pubis.", "The two pubic bones meet in the middle, at the pubic symphysis."]),
    dict(level=0, plate=PM, zoom=(1.5, .5, .42), pin=P(.41, .385), hide=PM_ALL, open=[1],
         q="This wedge-shaped bone sits between the two hip bones at the back. Name it.", options=["Coccyx", "Sacrum", "Ilium", "Pubis"], a=1, label="Sacrum",
         ask="Number four. This wedge-shaped bone sits between the two hip bones at the back. Name it.",
         say=["It's the sacrum.", "It's five vertebrae fused into one bone."]),
    dict(level=0, plate=PM, zoom=(1.7, .5, .58), pin=P(.487, .69), hide=PM_ALL, open=[2],
         q="And the little bone at the very bottom?", options=["Sacrum", "Coccyx", "Pubis", "Ischium"], a=1, label="Coccyx",
         ask="Number five. And the little bone at the very bottom?",
         say=["It's the coccyx, the tailbone.", "It's a few small vertebrae fused together."]),
    # ---- level 2: hip bone, Fig. 235 / 236
    dict(level=1, plate=HE, zoom=(1.9, .62, .42), pin=P(.675, .385), hide=[ASIS_L, AIIS_L, PSIS_L, PIIS_L], open=[0],
         q="Name this pointed landmark at the front of the hip bone.", options=["Anterior superior iliac spine", "Anterior inferior iliac spine", "Posterior superior iliac spine", "Ischial spine"], a=0, label="Anterior superior iliac spine",
         ask="Number six. Name this pointed landmark at the front of the hip bone. You can feel it at the front of your own hip.",
         say=["It's the anterior superior iliac spine.", "The sartorius muscle and the inguinal ligament both attach to it."]),
    dict(level=1, plate=HE, zoom=(1.9, .45, .67), pin=P(.43, .675), hide=[ACET_L, ACETN_L], open=[0],
         q="Name this socket where the head of the femur sits.", options=["Acetabulum", "Obturator foramen", "Greater sciatic notch", "Pubic arch"], a=0, label="Acetabulum",
         ask="Number seven. Name this socket where the head of the femur sits.",
         say=["It's the acetabulum.", "The ilium, ischium, and pubis all meet here, and they fuse into one bone during the teenage years."]),
    dict(level=1, plate=HE, zoom=(1.55, .5, .84), pin=P(.53, .855), hide=OBT, open=[0],
         q="Name this big opening, mostly closed by a membrane.", options=["Obturator foramen", "Greater sciatic foramen", "Foramen magnum", "Intervertebral foramen"], a=0, label="Obturator foramen",
         ask="Number eight. Name this big opening, mostly closed by a membrane.",
         say=["It's the obturator foramen.", "A membrane closes most of it. A small gap at the top lets the obturator nerve and vessels through."]),
    dict(level=1, plate=HE, zoom=(1.9, .3, .55), pin=P(.28, .565), hide=[GSN_A, GSN_B, LSN], open=[0, 1],
         q="Name this deep curve at the back of the hip bone.", options=["Greater sciatic notch", "Lesser sciatic notch", "Acetabular notch", "Obturator foramen"], a=0, label="Greater sciatic notch",
         ask="Number nine. Name this deep curve at the back of the hip bone.",
         say=["It's the greater sciatic notch.", "Two ligaments close it into a foramen, an exit from the pelvis to the buttock."]),
    dict(level=1, plate=HE, zoom=(2.0, .3, .75), pin=P(.262, .78), hide=[SPINE_L, LSN], open=[0],
         q="Name this sharp point between the two sciatic notches.", options=["Ischial spine", "Ischial tuberosity", "Pubic tubercle", "Anterior inferior iliac spine"], a=0, label="Ischial spine",
         ask="Number ten. Name this sharp point between the two sciatic notches.",
         say=["It's the ischial spine.", "The sacrospinous ligament attaches to it."]),
    dict(level=1, plate=HE, zoom=(2.0, .33, .88), pin=P(.275, .945), hide=TUB, open=[0, 1],
         q="Name this rough area you sit on.", options=["Ischial tuberosity", "Ischial spine", "Pubic tubercle", "Iliac crest"], a=0, label="Ischial tuberosity",
         ask="Number eleven. Name this rough area at the bottom of the hip bone, the part you sit on.",
         say=["It's the ischial tuberosity.", "The hamstring muscles start here."]),
    dict(level=1, plate=HI, zoom=(2.0, .32, .75), pin=P(.285, .8, Y_HI), hide=[SYMP, OPP], open=[0],
         q="Name this joint where the two pubic bones meet at the front.", options=["Pubic symphysis", "Sacroiliac joint", "Hip joint", "Sacrococcygeal joint"], a=0, label="Pubic symphysis",
         ask="Number twelve. Name this joint where the two pubic bones meet at the front.",
         say=["It's the pubic symphysis.", "A pad of fibrocartilage joins the two pubic bones, and the joint hardly moves."]),
    # ---- level 3: femur, Fig. 243 / 245
    dict(level=2, plate=FT, zoom=(1.7, .45, .35), pin=P(.47, .3, Y_FT), hide=[HEAD_L, FOVEA_L], open=[0],
         q="Name this rounded top of the femur.", options=["Head", "Neck", "Greater trochanter", "Condyle"], a=0, label="Head",
         ask="Number thirteen. Name this rounded top of the femur.",
         say=["It's the head of the femur.", "It fits into the acetabulum to form the hip joint, a ball-and-socket joint."]),
    dict(level=2, plate=FT, zoom=(2.3, .38, .33), pin=P(.345, .27, Y_FT), hide=[FOVEA_L, TF_L], open=[0],
         q="Name this little pit on the head.", options=["Fovea capitis", "Trochanteric fossa", "Intercondylar fossa", "Popliteal fossa"], a=0, label="Fovea capitis",
         ask="Number fourteen. Name this little pit on the head of the femur.",
         say=["It's the fovea capitis.", "The ligament of the head of the femur attaches here. It's the one spot on the head with no cartilage."]),
    dict(level=2, plate=FT, zoom=(1.9, .5, .52), pin=P(.5, .52, Y_FT), hide=[NECK_L], open=[0],
         q="Name this narrow part between the head and the shaft.", options=["Neck", "Shaft", "Greater trochanter", "Lesser trochanter"], a=0, label="Neck",
         ask="Number fifteen. Name this narrow part between the head and the shaft.",
         say=["It's the neck of the femur.", "In an adult, it meets the shaft at about one hundred and twenty five degrees."]),
    dict(level=2, plate=FT, zoom=(1.8, .66, .45), pin=P(.665, .43, Y_FT), hide=[GT_L, TF_L], open=[0],
         q="Name this large bump at the top and outside of the femur.", options=["Greater trochanter", "Lesser trochanter", "Linea aspera", "Adductor tubercle"], a=0, label="Greater trochanter",
         ask="Number sixteen. Name this large bump at the top and outside of the femur.",
         say=["It's the greater trochanter.", "The gluteus medius and minimus attach to it, and you can feel it at the side of your hip."]),
    dict(level=2, plate=FT, zoom=(1.9, .5, .72), pin=P(.525, .73, Y_FT), hide=[LT_L], open=[0],
         q="Name this smaller bump on the inner and back side.", options=["Lesser trochanter", "Greater trochanter", "Pubic tubercle", "Adductor tubercle"], a=0, label="Lesser trochanter",
         ask="Number seventeen. Name this smaller bump on the inner and back side.",
         say=["It's the lesser trochanter.", "The tendon of psoas major attaches here. Greater trochanter for the glutes, lesser trochanter for the hip flexor."]),
    dict(level=2, plate=FP, zoom=(1.4, .45, .85), pin=P(.42, .85), hide=[POP_L, ICF_L], open=[0],
         q="Name this flat triangle on the back of the femur, just above the knee.", options=["Popliteal surface", "Linea aspera", "Intercondylar fossa", "Trochanteric fossa"], a=0, label="Popliteal surface",
         ask="Number eighteen. Name this flat triangle on the back of the femur, just above the knee.",
         say=["It's the popliteal surface.", "It sits behind the knee, and the popliteal artery rests on it."]),
    dict(level=2, plate=FP, zoom=(1.4, .35, .93), pin=P(.145, .931), hide=[AT_L, ME_L, LE_L], open=[0],
         q="Name this small bump on the inner side, near the knee.", options=["Adductor tubercle", "Medial epicondyle", "Lateral epicondyle", "Linea aspera"], a=0, label="Adductor tubercle",
         ask="Number nineteen. Name this small bump on the inner side, near the knee.",
         say=["It's the adductor tubercle.", "The adductor magnus muscle attaches here."]),
    # ---- level 4: expert
    dict(level=3, plate=HE, zoom=(1.9, .62, .52), pin=P(.625, .52), hide=[ASIS_L, AIIS_L], open=[1],
         q="The straight head of a quadriceps muscle starts on this spine. Which muscle?", options=["Sartorius", "Rectus femoris", "Iliacus", "Gluteus medius"], a=1, label="Rectus femoris",
         ask="Number twenty. The straight head of a quadriceps muscle starts on this spine. Which muscle?",
         say=["It's the rectus femoris.", "Its straight head starts on the anterior inferior iliac spine. Its other head starts just above the acetabulum."]),
    dict(level=3, plate=HI, zoom=(1.7, .3, .35), pin=P(.235, .37, Y_HI), hide=FOSSA, open=[],
         q="Which muscle fills this smooth hollow on the inside of the ilium?", options=["Iliacus", "Gluteus maximus", "Piriformis", "Obturator internus"], a=0, label="Iliacus",
         ask="Number twenty one. Which muscle fills this smooth hollow on the inside of the ilium?",
         say=["It's the iliacus, in the iliac fossa.", "It joins the psoas major, and together they form the iliopsoas, a main hip flexor."]),
    dict(level=3, plate=HE, zoom=(1.9, .3, .55), pin=P(.28, .565), hide=[GSN_A, GSN_B, LSN], open=[],
         q="The thickest nerve in the body leaves the pelvis through the foramen made by this notch. Which nerve?", options=["Sciatic nerve", "Femoral nerve", "Obturator nerve", "Radial nerve"], a=0, label="Sciatic nerve",
         ask="Number twenty two. The thickest nerve in the body leaves the pelvis through the foramen made by this notch. Which nerve?",
         say=["It's the sciatic nerve.", "It passes through the greater sciatic foramen, below the piriformis muscle."]),
    dict(level=3, plate=PF, zoom=(1.6, .3, .45), pin=P(.262, .5, Y_PF), hide=BRIM, open=[],
         q="Name this ring-shaped edge that separates the greater pelvis from the lesser pelvis.", options=["Pelvic brim", "Pubic arch", "Iliac crest", "Linea aspera"], a=0, label="Pelvic brim",
         ask="Number twenty three. Name this ring-shaped edge that separates the greater pelvis from the lesser pelvis.",
         say=["It's the pelvic brim.", "It surrounds the pelvic inlet, the top opening of the lesser pelvis."]),
    dict(level=3, plate=PF, zoom=(1.7, .5, .75), pin=P(.485, .8, Y_PF), hide=[PARCH], open=[],
         q="This is a female pelvis. Compared with a male pelvis, how is the pubic arch?", options=["Wider and more rounded", "Narrower and more pointed", "Exactly the same", "Closed"], a=0, label="Wider, more rounded",
         ask="Number twenty four. Last one. This is a female pelvis. Compared with a male pelvis, how is the pubic arch?",
         say=["It's wider and more rounded.", "The female pelvis is also shallower, and its inlet is larger and more circular."]),
]

MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 3", title="Hip bone: I, I, P", plate=PM, line="I · I · P: Ilium up top, Ischium to sit, Pubis in front",
         intro=["Quick memory trick. Each hip bone is three bones. Ilium, ischium, pubis. I, I, P."],
         rows=[dict(tag="I", name="Ilium", cue="I · the wing, up top", pin=(.16, .3), dir="r", off=[40, -10], say="I. The ilium. The wing, up top."),
               dict(tag="I", name="Ischium", cue="I · the bone you sit on", pin=(.245, .735), dir="l", off=[-20, 20], say="I. The ischium. The bone you sit on."),
               dict(tag="P", name="Pubis", cue="P · at the front", pin=(.42, .74), dir="r", off=[20, 50], say="P. The pubis. At the front.")],
         end=["I, I, P. Up top, to sit, in front."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 4", title="The 4 iliac spines", plate=HE, line="Front: anterior. Back: posterior. Superior always sits above inferior.",
         intro=["Quick memory trick. The hip bone has four spines. Two at the front, two at the back, and the superior one always sits above the inferior one."],
         rows=[dict(tag="AS", name="Anterior superior", short="ASIS", cue="front · upper", pin=(.675, .385), dir="r", off=[30, -25], say="Anterior superior. The upper one at the front."),
               dict(tag="AI", name="Anterior inferior", short="AIIS", cue="front · lower", pin=(.625, .52), dir="r", off=[30, 35], say="Anterior inferior. The lower one at the front."),
               dict(tag="PS", name="Posterior superior", short="PSIS", cue="back · upper", pin=(.09, .47), dir="r", off=[35, -35], say="Posterior superior. The upper one at the back."),
               dict(tag="PI", name="Posterior inferior", short="PIIS", cue="back · lower", pin=(.13, .545), dir="r", off=[35, 45], say="Posterior inferior. The lower one at the back.")],
         end=["Front pair, back pair. Superior over inferior."]),
    dict(after=2, kicker="MEMORY TRICK · NAME ALL 3", title="Top of the femur: H, G, L", plate=FT, line="Greater → Glutes. Lesser → Iliopsoas.",
         intro=["Quick memory trick for the top of the femur. Head, greater trochanter, lesser trochanter."],
         rows=[dict(tag="H", name="Head", cue="H · ball of the hip joint", pin=(.47, .3 * 1.064), dir="l", off=[-60, -30], say="H. The head. The ball of the hip joint."),
               dict(tag="G", name="Greater trochanter", cue="G · glutes attach", pin=(.665, .43 * 1.064), dir="l", off=[-20, 95], say="G. The greater trochanter. Greater means glutes."),
               dict(tag="L", name="Lesser trochanter", cue="L · the hip flexor", pin=(.525, .73 * 1.064), dir="r", off=[50, 0], say="L. The lesser trochanter. The hip flexor, the iliopsoas.")],
         end=["Greater means glutes. Lesser means iliopsoas."]),
    dict(after=3, kicker="MEMORY TRICK · NAME ALL 6", title="The 6 hip rotators", plate=HE, line="Piece Goods Often Go On Quilts",
         intro=["Bonus memory trick. The six short rotators of the hip. Piece goods often go on quilts. Six muscles, six letters."],
         rows=[dict(tag="P", name="Piriformis", cue="P · leaves through the notch", pin=(.28, .565), dir="r", off=[60, -30], say="P. Piriformis."),
               dict(tag="G", name="Gemellus superior", short="Gem. sup.", cue="G · starts at the ischial spine", pin=(.262, .78), dir="l", off=[-20, -40], say="G. Gemellus superior."),
               dict(tag="O", name="Obturator internus", short="Obt. int.", cue="O · inside the obturator foramen", pin=(.5, .86), dir="r", off=[50, -70], say="O. Obturator internus."),
               dict(tag="G", name="Gemellus inferior", short="Gem. inf.", cue="G · starts at the ischial tuberosity", pin=(.245, .87), dir="l", off=[-20, -30], say="G. Gemellus inferior."),
               dict(tag="O", name="Obturator externus", short="Obt. ext.", cue="O · outside the obturator foramen", pin=(.6, .87), dir="r", off=[30, 40], say="O. Obturator externus."),
               dict(tag="Q", name="Quadratus femoris", short="Quadratus", cue="Q · the square one", pin=(.31, .925), dir="l", off=[-20, -8], say="Q. Quadratus femoris.")],
         end=["Piece Goods Often Go On Quilts. Piriformis, gemellus, obturator, gemellus, obturator, quadratus."]),
]

CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the pelvis better than most students.",
    "Tell me your score in the comments, and which landmark you always mix up.",
    "Next time: what happens in your body when you sneeze, second by second.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Pelvis pro"]]
HOOK = [("ILIUM", "wing", "ilium"), ("ISCHIUM", "sit", "ischium"), ("PUBIS", "front", "pubis")]
NEXT = "What happens in your body when you sneeze, second by second"
THUMB = dict(big="3 BONES IN 1?", sub="PELVIS & HIP QUIZ", q=5, zoom=1.7, hl=0, bg="yellow")
INTRO_IMG = "plates/intro.png"
EXTRA_DICT = """ilium IH L IY AH M
ischium IH S K IY AH M
ischial IH S K IY AH L
pubis P Y UW B IH S
pubic P Y UW B IH K
acetabulum AE S AH T AE B Y AH L AH M
acetabular AE S AH T AE B Y AH L ER
obturator AA B T ER EY T ER
foramen F ER EY M AH N
trochanter T R OW K AE N T ER
trochanters T R OW K AE N T ER Z
sacrum S EY K R AH M
coccyx K AA K S IH K S
symphysis S IH M F AH S IH S
tuberosity T UW B ER AA S AH T IY
tuberosities T UW B ER AA S AH T IY Z
iliac IH L IY AE K
piriformis P IH R AH F AO R M AH S
gemellus JH AH M EH L AH S
gemelli JH AH M EH L AY
quadratus K W AA D R EY T AH S
femoris F EH M ER AH S
popliteal P AA P L IH T IY AH L
fovea F OW V IY AH
capitis K AE P AH T AH S
sciatic S AY AE T IH K
iliacus IH L AY AH K AH S
iliopsoas IH L IY OW S OW AH S
psoas S OW AH S
sartorius S AA R T AO R IY AH S
fibrocartilage F AY B R OW K AA R T AH L IH JH
sacrospinous S EY K R OW S P AY N AH S
tubercle T UW B ER K AH L
adductor AH D AH K T ER
gluteus G L UW T IY AH S
medius M IY D IY AH S
minimus M IH N AH M AH S
rectus R EH K T AH S
femur F IY M ER
epicondyle EH P IH K AA N D AY L
condyle K AA N D AY L
intercondylar IH N T ER K AA N D AH L ER
sacroiliac S EY K R OW IH L IY AE K
sacrococcygeal S EY K R OW K AA K S IH JH IY AH L
hamstring HH AE M S T R IH NG
hamstrings HH AE M S T R IH NG Z
inguinal IH NG G W AH N AH L
warm-up W AO R M AH P
practising P R AE K T IH S IH NG
femur's F IY M ER Z
"""

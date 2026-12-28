# Gluteal Region Quiz (long QUIZ, Monday 2026-12-28). Plates: Gray's Anatomy 1918 Figs. 434, 436 (public domain) + our own schematic (gl).
TITLE = "Gluteal Region Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

GL = {"src": "plates/gl.png", "aspect": 1}
GLC = {"src": "plates/gl_c.png", "aspect": 1400 / 1040}
A4 = {"src": "plates/a434t.png", "aspect": 1228 / 1392}
A4R = {"src": "plates/a434r.png", "aspect": 676 / 557}
A6 = {"src": "plates/a436.png", "aspect": 1728 / 1137}

# printed label boxes [x, y, w, h] on Fig. 434 (top part, fractions)
N4 = dict(med_top=[.575, .086, .29, .087], minimus=[.648, .28, .24, .075], max_left=[.297, .298, .093, .27], pir=[.545, .42, .115, .05],
          gemsup=[.513, .5, .225, .05], oi=[.553, .517, .253, .068], geminf=[.525, .568, .232, .047], oext=[.684, .626, .09, .022],
          qf=[.566, .715, .228, .026], med_low=[.815, .565, .11, .15], adductor=[.64, .84, .06, .16], magnus=[.34, .86, .06, .14],
          max_low=[.77, .82, .075, .18])
M4 = list(N4.values())
I4 = {k: i for i, k in enumerate(N4)}
# Fig. 436 label boxes
M6 = [[.095, .17, .18, .04], [.215, .49, .17, .035], [.262, .625, .165, .035]]

INTRO = [
    "Gluteal region anatomy quiz. Every nerve that leaves the pelvis through the back of the hip is described with one landmark. Does it leave above the piriformis, or below it?",
    "The name piriformis means pear shaped. And your sciatic nerve passes right under it.",
    "Twenty four questions, four levels. You get five seconds for each one.",
    "Keep score, and be honest with yourself. Level one is a warm-up. After that, it gets hard.",
]
LEVELS = [("Deep gluteal muscles", "Level one. Real atlas picture. The labels are covered, so no peeking."),
          ("Rotators and nerve supply", "Level two. The six deep rotators, and which nerve runs each one."),
          ("Nerves of the buttock", "Level three. Our own diagram. Which nerve is which?"),
          ("Expert", "Level four. Expert. Relations, variations, and the tricky ones.")]
Q = [
    # ---------- level 1: Fig. 434, identify muscles
    dict(level=0, plate=A4, zoom=(1.3, 0.62, 0.5), pin=(.72, .48), hide=M4, open=[I4["pir"]],
         q="Name this muscle. Its name means pear shaped.", options=["Piriformis", "Obturator internus", "Gluteus minimus", "Quadratus femoris"], a=0, label="Piriformis",
         ask="Number one. Name this muscle. Its name means pear shaped.",
         say=["It's the piriformis.", "It's the landmark of the gluteal region. Nerves and vessels are described as above it or below it."]),
    dict(level=0, plate=A4, zoom=(1.3, 0.7, 0.4), pin=(.8, .42), hide=M4, open=[I4["minimus"]],
         q="Name this muscle. It's the smallest and deepest of the three glutei.", options=["Gluteus minimus", "Gluteus medius", "Gluteus maximus", "Piriformis"], a=0, label="Gluteus minimus",
         ask="Number two. Name this muscle. It's the smallest and deepest of the three glutei.",
         say=["It's the gluteus minimus.", "It fans out from the ilium to the front of the greater trochanter, right under the gluteus medius."]),
    dict(level=0, plate=A4, zoom=(1.3, 0.64, 0.66), pin=(.70, .76), hide=M4, open=[I4["qf"]],
         q="Name this square muscle. It lies between the ischium and the femur.", options=["Quadratus femoris", "Obturator internus", "Gemellus inferior", "Piriformis"], a=0, label="Quadratus femoris",
         ask="Number three. Name this square muscle. It lies between the ischium and the femur.",
         say=["It's the quadratus femoris.", "Quadratus means square. It's the lowest of the deep rotators you can see here."]),
    dict(level=0, plate=A4, zoom=(1.3, 0.62, 0.55), pin=(.52, .555), hide=M4, open=[I4["oi"]],
         q="Name this muscle. Its tendon is sandwiched between two small muscles.", options=["Obturator internus", "Gemellus superior", "Piriformis", "Obturator externus"], a=0, label="Obturator internus",
         ask="Number four. Name this muscle. Its tendon is sandwiched between two small muscles.",
         say=["It's the obturator internus.", "The two small muscles are the gemelli, Latin for twins. They run along its tendon."]),
    dict(level=0, plate=A4, zoom=(1.3, 0.64, 0.52), pin=(.77, .515), hide=M4, open=[I4["gemsup"]],
         q="Name this thin muscle just above the obturator internus tendon.", options=["Gemellus superior", "Gemellus inferior", "Piriformis", "Quadratus femoris"], a=0, label="Gemellus superior",
         ask="Number five. Name this thin muscle just above the obturator internus tendon.",
         say=["It's the gemellus superior.", "It sits right under the piriformis, and above the obturator internus."]),
    dict(level=0, plate=A4, zoom=(1.2, 0.35, 0.55), pin=(.28, .64), hide=M4, open=[I4["max_left"]],
         q="Name this big muscle. It forms the shape of the buttock.", options=["Gluteus maximus", "Gluteus medius", "Gluteus minimus", "Tensor fasciae latae"], a=0, label="Gluteus maximus",
         ask="Number six. Name this big muscle. It forms the shape of the buttock.",
         say=["It's the gluteus maximus.", "It's the largest muscle in the region. In this picture it's been cut away, so we can see what lies under it."]),
    # ---------- level 2: deep rotators and nerve supply
    dict(level=1, plate=A4, zoom=(1.3, 0.64, 0.55), pin=(.78, .595), hide=M4, open=[I4["geminf"]],
         q="Name this muscle. It sits just below the obturator internus tendon.", options=["Gemellus inferior", "Gemellus superior", "Quadratus femoris", "Obturator externus"], a=0, label="Gemellus inferior",
         ask="Number seven. Name this muscle. It sits just below the obturator internus tendon.",
         say=["It's the gemellus inferior.", "The two gemelli sandwich the tendon of the obturator internus. Superior above, inferior below."]),
    dict(level=1, plate=A4, zoom=(1.3, 0.62, 0.55), pin=(.52, .555), hide=M4, open=[I4["oi"]],
         q="The tendon of this muscle leaves the pelvis through the lesser sciatic foramen. Name it.", options=["Obturator internus", "Piriformis", "Gemellus superior", "Quadratus femoris"], a=0, label="Obturator internus",
         ask="Number eight. The tendon of this muscle leaves the pelvis through the lesser sciatic foramen. Name it.",
         say=["The obturator internus.", "It starts inside the pelvis, then turns a corner around the ischium and runs out to the greater trochanter."]),
    dict(level=1, plate=A4, zoom=(1.2, 0.35, 0.55), pin=(.28, .64), hide=M4, open=[I4["max_left"]],
         q="Which nerve supplies the gluteus maximus?", options=["Inferior gluteal nerve", "Superior gluteal nerve", "Sciatic nerve", "Obturator nerve"], a=0, label="Gluteus maximus",
         ask="Number nine. Which nerve supplies the gluteus maximus?",
         say=["The inferior gluteal nerve.", "It comes from L five, S one, and S two. It leaves the pelvis below the piriformis."]),
    dict(level=1, plate=A4, zoom=(1.3, 0.7, 0.4), pin=(.8, .42), hide=M4, open=[I4["minimus"]],
         q="Which nerve supplies the gluteus minimus?", options=["Superior gluteal nerve", "Inferior gluteal nerve", "Obturator nerve", "Femoral nerve"], a=0, label="Gluteus minimus",
         ask="Number ten. Which nerve supplies the gluteus minimus?",
         say=["The superior gluteal nerve.", "It comes from L four, L five, and S one. It also supplies the gluteus medius and the tensor fasciae latae."]),
    dict(level=1, plate=A4, zoom=(1.3, 0.62, 0.5), pin=(.72, .48), hide=M4, open=[I4["pir"]],
         q="Like the other deep rotators, this muscle mainly does what to the hip?", options=["Rotates it outward", "Rotates it inward", "Extends the knee", "Flexes the knee"], a=0, label="Piriformis",
         ask="Number eleven. Like the other deep rotators, this muscle mainly does what to the hip?",
         say=["It rotates the thigh outward. That's lateral rotation.", "The piriformis also helps abduct the thigh when the hip is bent."]),
    dict(level=1, plate=A6, zoom=(1.0, 0.45, 0.55), pin=(.33, .66), hide=M6, open=[1, 2],
         q="This muscle covers the outer surface of the obturator membrane. Name it.", options=["Obturator externus", "Obturator internus", "Pectineus", "Piriformis"], a=0, label="Obturator externus",
         ask="Number twelve. This muscle covers the outer surface of the obturator membrane. Name it.",
         say=["The obturator externus.", "It lies outside the pelvis, covering the obturator membrane. Its twin, the obturator internus, lies inside."]),
    # ---------- level 3: own schematic of the nerves, back view
    dict(level=2, plate=GL, zoom=(1.1, 0.6, 0.35), pin=(.672, .291), hide=[], open=[],
         q="This nerve leaves the pelvis above the piriformis. Name it.", options=["Superior gluteal nerve", "Inferior gluteal nerve", "Sciatic nerve", "Pudendal nerve"], a=0, label="Superior gluteal nerve",
         ask="Number thirteen. This nerve leaves the pelvis above the piriformis. Name it.",
         say=["The superior gluteal nerve.", "Along with its artery and vein, it's the only thing that passes above the piriformis."]),
    dict(level=2, plate=GL, zoom=(1.1, 0.5, 0.62), pin=(.508, .675), hide=[], open=[],
         q="Name the largest nerve in the body.", options=["Sciatic nerve", "Femoral nerve", "Tibial nerve", "Inferior gluteal nerve"], a=0, label="Sciatic nerve",
         ask="Number fourteen. Name the largest nerve in the body.",
         say=["The sciatic nerve.", "It's a flat band about two centimetres wide, and it leaves the pelvis just below the piriformis."]),
    dict(level=2, plate=GL, zoom=(1.1, 0.4, 0.5), pin=(.265, .504), hide=[], open=[],
         q="This nerve leaves below the piriformis and supplies the gluteus maximus. Name it.", options=["Inferior gluteal nerve", "Superior gluteal nerve", "Pudendal nerve", "Nerve to quadratus femoris"], a=0, label="Inferior gluteal nerve",
         ask="Number fifteen. This nerve leaves below the piriformis and supplies the gluteus maximus. Name it.",
         say=["The inferior gluteal nerve.", "It runs in the other direction from its superior twin, back and up into the gluteus maximus."]),
    dict(level=2, plate=GL, zoom=(1.1, 0.45, 0.65), pin=(.43, .711), hide=[], open=[],
         q="This nerve runs down the back of the thigh and carries only feeling. Name it.", options=["Posterior femoral cutaneous nerve", "Lateral femoral cutaneous nerve", "Saphenous nerve", "Obturator nerve"], a=0, label="Posterior femoral cutaneous nerve",
         ask="Number sixteen. This nerve runs down the back of the thigh and carries only feeling. Name it.",
         say=["The posterior femoral cutaneous nerve.", "It leaves with the sciatic nerve, below the piriformis, and supplies skin of the back of the thigh."]),
    dict(level=2, plate=GL, zoom=(1.15, 0.55, 0.58), pin=(.575, .613), hide=[], open=[],
         q="This small nerve ends in the quadratus femoris. Name it.", options=["Nerve to quadratus femoris", "Nerve to obturator internus", "Nerve to piriformis", "Obturator nerve"], a=0, label="Nerve to quadratus femoris",
         ask="Number seventeen. This small nerve ends in the quadratus femoris. Name it.",
         say=["The nerve to quadratus femoris.", "It also gives a branch to the gemellus inferior. The nerve to obturator internus supplies the gemellus superior."]),
    dict(level=2, plate=GL, zoom=(1.1, 0.5, 0.8), pin=(.519, .929), hide=[], open=[],
         q="The sciatic nerve splits in two. Name this inner branch.", options=["Tibial nerve", "Common fibular nerve", "Sural nerve", "Femoral nerve"], a=0, label="Tibial nerve",
         ask="Number eighteen. The sciatic nerve splits in two. Name this inner branch.",
         say=["The tibial nerve.", "The sciatic is really two nerves wrapped together, the tibial and the common fibular. They usually part at the top of the popliteal fossa."]),
    # ---------- level 4: expert
    dict(level=3, plate=A4, zoom=(1.2, 0.35, 0.55), pin=(.27, .62), hide=M4, open=[I4["max_low"]],
         q="The sciatic nerve crosses the deep rotators. Which big muscle covers it?", options=["Gluteus maximus", "Gluteus medius", "Gluteus minimus", "Tensor fasciae latae"], a=0, label="Gluteus maximus",
         ask="Number nineteen. The sciatic nerve crosses the deep rotators. Which big muscle covers it?",
         say=["The gluteus maximus.", "The sciatic nerve runs down between the ischial tuberosity and the greater trochanter, deep to the gluteus maximus."]),
    dict(level=3, plate=A4, zoom=(1.3, 0.62, 0.5), pin=(.72, .48), hide=M4, open=[I4["pir"]],
         q="In some people, part of the sciatic nerve pierces this muscle. Which part?", options=["The common fibular part", "The tibial part", "Both parts", "The sural part"], a=0, label="Piriformis",
         ask="Number twenty. In some people, part of the sciatic nerve pierces this muscle. Which part?",
         say=["The common fibular part.", "Atlases list it as a variation. In most people, the whole sciatic nerve passes below the piriformis."]),
    dict(level=3, plate=A6, zoom=(1.0, 0.45, 0.55), pin=(.33, .66), hide=M6, open=[1, 2],
         q="Which nerve supplies the obturator externus?", options=["Obturator nerve", "Sciatic nerve", "Nerve to quadratus femoris", "Superior gluteal nerve"], a=0, label="Obturator externus",
         ask="Number twenty one. Which nerve supplies the obturator externus?",
         say=["The obturator nerve.", "It's the exception. The other deep rotators get their nerves from the sacral plexus, but this one belongs to the lumbar plexus."]),
    dict(level=3, plate=A4, zoom=(1.3, 0.75, 0.4), pin=(.90, .47), hide=M4, open=[I4["med_top"]],
         q="Stand on one leg and your pelvis stays level. Which muscles hold it?", options=["Gluteus medius and minimus", "Gluteus maximus", "Piriformis and obturator internus", "Quadratus femoris"], a=0, label="Gluteus medius + minimus",
         ask="Number twenty two. Stand on one leg and your pelvis stays level. Which muscles hold it?",
         say=["The gluteus medius and minimus, on the side you stand on.", "If they fail, the pelvis drops on the opposite side. That's called the Trendelenburg sign."]),
    dict(level=3, plate=GL, zoom=(1.15, 0.42, 0.55), pin=(.368, .561), hide=[], open=[],
         q="This nerve passes through both the greater and the lesser sciatic foramen. Name it.", options=["Pudendal nerve", "Sciatic nerve", "Superior gluteal nerve", "Inferior gluteal nerve"], a=0, label="Pudendal nerve",
         ask="Number twenty three. This nerve passes through both the greater and the lesser sciatic foramen. Name it.",
         say=["The pudendal nerve.", "It leaves below the piriformis, hooks around the ischial spine, and comes back in through the lesser sciatic foramen."]),
    dict(level=3, plate=GL, zoom=(1.1, 0.5, 0.62), pin=(.508, .675), hide=[], open=[],
         q="Last one. The sciatic nerve is made from which spinal nerves?", options=["L four to S three", "L one to L four", "S two to S four", "T twelve to L two"], a=0, label="Sciatic nerve",
         ask="Number twenty four. Last one. The sciatic nerve is made from which spinal nerves?",
         say=["L four to S three.", "It's the largest branch of the sacral plexus."]),
]
MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 6", title="P-GO-GO-Q", plate=A4R, line="P, GO, GO, Q = top to bottom",
         intro=["Quick memory trick. The six deep rotators of the hip, from top to bottom. P, go, go, Q."],
         rows=[dict(tag="P", name="Piriformis", cue="P · pear shaped, the landmark", pin=(.40, .175), dir="l", off=[0, 0], say="P. Piriformis."),
               dict(tag="G", name="Gemellus superior", cue="G · twin above", pin=(.545, .28), dir="l", off=[0, 0], say="G. Gemellus superior."),
               dict(tag="O", name="Obturator internus", cue="O · between the twins", pin=(.655, .39), dir="l", off=[0, 0], say="O. Obturator internus."),
               dict(tag="G", name="Gemellus inferior", cue="G · twin below", pin=(.60, .495), dir="l", off=[0, 0], say="G. Gemellus inferior."),
               dict(tag="O", name="Obturator externus", cue="O · outside the pelvis", pin=(.564, .58), dir="l", off=[0, 0], say="O. Obturator externus."),
               dict(tag="Q", name="Quadratus femoris", cue="Q · square, lowest", pin=(.545, .8625), dir="l", off=[0, 0], say="Q. Quadratus femoris.")],
         end=["P, go, go, Q. Six deep rotators, top to bottom."]),
    dict(after=1, kicker="MEMORY TRICK · WHO SUPPLIES WHAT", title="Superior = small ones, Inferior = the big one", plate=GL, line="Superior = small muscles. Inferior = the big one.",
         intro=["Next memory trick. Two gluteal nerves, two jobs. Superior gets the small ones. Inferior gets the big one."],
         rows=[dict(tag="S", name="Superior gluteal nerve", cue="medius · minimus · tensor fasciae latae", pin=(.672, .291), dir="l", off=[0, 20], say="S. The superior gluteal nerve. Gluteus medius, gluteus minimus, and the tensor fasciae latae."),
               dict(tag="I", name="Inferior gluteal", cue="gluteus maximus", pin=(.265, .504), dir="l", off=[0, 0], say="I. The inferior gluteal nerve. Just the gluteus maximus.")],
         end=["Superior gets the small ones. Inferior gets the big one."]),
    dict(after=2, kicker="MEMORY TRICK · NAME ALL 7", title="PIN PINS", plate=GLC, line="7 things leave BELOW the piriformis",
         intro=["Next memory trick. Seven things leave below the piriformis. PIN, PINS."],
         rows=[dict(tag="P", name="Post. femoral cutaneous", cue="P · skin, back of thigh", pin=(.40, .829), dir="r", off=[0, 60], say="P. Posterior femoral cutaneous nerve."),
               dict(tag="I", name="Inferior gluteal", cue="I · nerve and vessels", pin=(.164, .431), dir="r", off=[0, -45], say="I. Inferior gluteal nerve."),
               dict(tag="N", name="N. to obt. internus", cue="N · also the superior gemellus", pin=(.53, .456), dir="r", off=[0, -35], say="N. Nerve to obturator internus."),
               dict(tag="P", name="Pudendal nerve", cue="P · loops round the ischial spine", pin=(.311, .54), dir="r", off=[0, -20], say="P. Pudendal nerve."),
               dict(tag="I", name="Pud. vessels", cue="I · internal pudendal artery + vein", pin=(.297, .629), dir="l", off=[0, 20], say="I. Internal pudendal artery and vein."),
               dict(tag="N", name="N. to quad. femoris", cue="N · also the inferior gemellus", pin=(.607, .64), dir="r", off=[0, 10], say="N. Nerve to quadratus femoris."),
               dict(tag="S", name="Sciatic nerve", cue="S · the biggest", pin=(.511, .76), dir="r", off=[0, 10], say="S. Sciatic nerve.")],
         end=["PIN, PINS. Seven things below the piriformis."]),
    dict(after=3, kicker="MEMORY TRICK · WHAT EACH ONE DOES", title="Mini and Medi keep you level, Maxi gets you up", plate=A4, line="Medius + minimus: level pelvis. Maximus: stand up and climb.",
         intro=["Last memory trick. What do the three glutei do? Mini and Medi keep you level. Maxi gets you up."],
         rows=[dict(tag="1", name="Gluteus medius", cue="abducts, holds the pelvis level", pin=(.75, .12), dir="l", off=[0, 0], say="One. Gluteus medius. It abducts the thigh and holds the pelvis level."),
               dict(tag="2", name="Gluteus minimus", cue="abducts, holds the pelvis level", pin=(.8, .32), dir="l", off=[0, 0], say="Two. Gluteus minimus. The same job, one layer deeper."),
               dict(tag="3", name="Gluteus maximus", cue="extends the thigh: stairs, standing up", pin=(.28, .64), dir="r", off=[60, 0], say="Three. Gluteus maximus. The main extensor of the thigh, for climbing and standing up.")],
         end=["Mini and Medi keep you level. Maxi gets you up."]),
]
CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the gluteal region better than most students.",
    "Tell me your score in the comments, and which nerve got you.",
    "Next time: what happens in your body when you laugh.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Gluteal pro"]]
HOOK = [("ABOVE OR BELOW?", "the piriformis", "piriformis"), ("PEAR SHAPED", "and sciatic nerve", "pear")]
NEXT = "What happens in your body when you laugh"
THUMB = dict(big="UNDER A PEAR?", sub="GLUTEAL REGION QUIZ", q=1, zoom=1.25, hl=3, bg="yellow")
INTRO_IMG = "plates/gl.png"
EXTRA_DICT = """gluteal G L UW T IY AH L
gluteus G L UW T IY AH S
glutei G L UW T IY AY
piriformis P IH R AH F AO R M AH S
gemellus JH AH M EH L AH S
gemelli JH AH M EH L AY
obturator AA B T ER EY T ER
internus IH N T ER N AH S
externus EH K S T ER N AH S
quadratus K W AA D R EY T AH S
femoris F EH M ER AH S
sciatic S AY AE T IH K
foramen F ER EY M AH N
tensor T EH N S ER
fasciae F AE SH IY IY
latae L EY T IY
trochanter T R OW K AE N T ER
ischial IH SH IY AH L
ischium IH SH IY AH M
tibial T IH B IY AH L
fibular F IH B Y AH L ER
pudendal P Y UW D EH N D AH L
medius M IY D IY AH S
minimus M IH N AH M AH S
maximus M AE K S AH M AH S
Trendelenburg T R EH N D AH L AH N B ER G
cutaneous K Y UW T EY N IY AH S
saphenous S AH F IY N AH S
popliteal P AA P L AH T IY AH L
sural S UH R AH L
plexus P L EH K S AH S
lumbar L AH M B ER
sacral S EY K R AH L
abduct AE B D AH K T
abducts AE B D AH K T S
centimetres S EH N T AH M IY T ER Z
practising P R AE K T IH S IH NG
tuberosity T UW B ER AA S AH T IY
extensor IH K S T EH N S ER
"""

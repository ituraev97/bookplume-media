# Cranial nerves quiz - 24 questions, 4 levels + 5 memory-trick moments (2026-12-04)
TITLE = "Cranial Nerves Quiz: Can You Name All 12?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

BASE = {"src": "plates/base.png", "aspect": 1803 / 1882}   # Gray Fig. 724, base of brain
CAV = {"src": "plates/cav.png", "aspect": 1091 / 738}      # Gray Fig. 786, right cavernous sinus
VAG = {"src": "plates/vagus.png", "aspect": 1206 / 2769}   # Gray Fig. 793, glossopharyngeal / vagus / accessory
BRN = {"src": "plates/brn.png", "aspect": 685 / 565}       # lower brainstem crop of the base plate (memory card)
SIZE = {"base": (1, 1), "cav": (1, 1), "vag": (1, 1)}
PL = {"base": BASE, "cav": CAV, "vag": VAG}
FW, FH = 1040, 760


def B(p, x0, y0, x1, y1):  # fraction box -> [x, y, w, h]
    return [round(x0, 4), round(y0, 4), round(x1 - x0, 4), round(y1 - y0, 4)]


def P(p, x, y):
    return (x, y)


def Zm(p, z, x, y):
    return (z, x, y)


def window(p, zm):
    asp = PL[p]["aspect"]
    z, fx, fy = zm
    base = max(FW, FH * asp)
    iw = base * z
    ih = iw / asp
    cl = lambda v, lo, hi: max(lo, min(hi, v))
    left = cl(FW / 2 - fx * iw, FW - iw, 0)
    top = cl(FH / 2 - fy * ih, FH - ih, 0)
    return (-left / iw, -top / ih, (-left + FW) / iw, (-top + FH) / ih)


# ---- printed words / numerals (fractions of each plate). Tight boxes. ----
base = dict(
    N1=[B("b", .262, .212, .288, .242)], N3=[B("b", .330, .456, .354, .480)], N4=[B("b", .280, .480, .306, .504)],
    N5=[B("b", .264, .533, .293, .559)], N6=[B("b", .316, .596, .341, .622)], N7=[B("b", .253, .605, .273, .629)],
    N8=[B("b", .246, .620, .268, .644)], N9=[B("b", .234, .650, .256, .674)], N10=[B("b", .233, .666, .263, .690)],
    N11=[B("b", .226, .684, .253, .708)], N12=[B("b", .294, .688, .322, .712)],
    BULB=[B("b", .277, .143, .298, .187)], OLFTR=[B("b", .285, .215, .318, .335)],
    CHIASMA=[B("b", .32, .335, .36, .362), B("b", .335, .357, .378, .385)], NERVES=[B("b", .398, .338, .44, .373)],
    OPTTR=[B("b", .425, .385, .447, .41), B("b", .445, .405, .472, .43), B("b", .465, .427, .497, .462)],
    PONS=[B("b", .32, .523, .462, .562)], MED=[B("b", .35, .648, .432, .692)], PED=[B("b", .44, .462, .49, .51)],
)
cav = dict(
    OCU=[B("c", .04, .21, .34, .265)], TRO=[B("c", .07, .29, .337, .34)], OPH=[B("c", .037, .42, .34, .474)],
    ABD=[B("c", .078, .487, .34, .542)], MAX=[B("c", .06, .657, .341, .705)],
    ICA=[B("c", .548, .034, .95, .081)], CAVS=[B("c", .637, .092, .917, .138)],
)
vag = dict(
    GLO=[B("v", .10, .002, .37, .032)], VAGT=[B("v", .19, .033, .30, .058)], ACC=[B("v", .11, .052, .26, .077)],
    LVAG=[B("v", .233, .766, .33, .802)], VVAG=[B("v", .145, .555, .18, .668)],
    SUPI=[B("v", .66, .298, .98, .335)], SUPE=[B("v", .655, .338, .93, .366)], REC=[B("v", .61, .388, .76, .41)], CAR=[B("v", .60, .425, .73, .445)],
)
D = {"base": base, "cav": cav, "vag": vag}


def q(level, pname, targets, zoom, pin, question, options, a, label, ask, say, old=None):
    x0, y0, x1, y1 = window(pname, zoom)
    hide, op = [], []
    tg = targets if isinstance(targets, (list, tuple)) else [targets]
    for k, boxes in D[pname].items():
        for b in boxes:
            if b[0] < x1 and b[0] + b[2] > x0 and b[1] < y1 and b[1] + b[3] > y0:
                if k in tg:
                    op.append(len(hide))
                hide.append(b)
    x = dict(level=level, plate=PL[pname], zoom=zoom, pin=pin, hide=hide, open=op, q=question, options=options, a=a, label=label, ask=ask, say=say)
    if old:
        x["old"] = old
    return x


INTRO = [
    "This cranial nerves quiz starts with a weird fact. One of your cranial nerves is named after a pulley. Another one is named after a wanderer.",
    "You have twelve pairs of cranial nerves. Can you name them?",
    "There are twenty four questions, and you get five seconds for each one. Keep score, and be honest with yourself.",
    "Level one is a warm-up. By level four, you'll be naming the holes in the skull that these nerves use.",
]
LEVELS = [
    ("Warm-up", "Level one. The warm-up. Smell, sight, and the brainstem."),
    ("Eye nerves", "Level two. The eye nerves. Three, four, and six."),
    ("Tricky ones", "Level three. The face, the ear, and the tongue."),
    ("Expert", "Level four. Expert. The wanderer, and the holes in the skull."),
]
Q = [
    # ---------------- level 1: warm-up ----------------
    q(0, "base", ["BULB", "OLFTR", "N1"], Zm("base", 2.2, .47, .22), P("base", .485, .15), "This bulb handles the sense of smell. Which cranial nerve is it?",
      ["I · Olfactory", "II · Optic", "III · Oculomotor", "V · Trigeminal"], 0, "Olfactory",
      "Number {N}. This bulb handles the sense of smell. Which cranial nerve is it?",
      ["It's the olfactory nerve, cranial nerve one.", "The olfactory bulb sits under the frontal lobe and receives smell signals from the nose.", "Cranial nerves are numbered one to twelve, from front to back."]),
    q(0, "base", ["CHIASMA", "NERVES"], Zm("base", 2.2, .46, .35), P("base", .463, .325), "Which cranial nerve carries signals from the eye to the brain?",
      ["I · Olfactory", "II · Optic", "III · Oculomotor", "IV · Trochlear"], 1, "Optic",
      "Number {N}. Which cranial nerve carries signals from the eye to the brain?",
      ["It's the optic nerve, cranial nerve two.", "The two optic nerves meet at the optic chiasm, and some of their fibres cross over to the other side."]),
    q(0, "base", ["OPTTR"], Zm("base", 2.2, .47, .43), P("base", .505, .475), "What is this band behind the optic chiasm called?",
      ["Optic tract", "Optic nerve", "Olfactory tract", "Cerebral peduncle"], 0, "Optic tract",
      "Number {N}. What is this band behind the optic chiasm called?",
      ["It's the optic tract.", "In front of the chiasm it's called the optic nerve. Behind the chiasm, the same fibres are the optic tract."]),
    q(0, "base", ["PONS"], Zm("base", 2.2, .40, .57), P("base", .40, .585), "Name this part of the brainstem.",
      ["Pons", "Medulla oblongata", "Midbrain", "Cerebellum"], 0, "Pons",
      "Number {N}. Name this part of the brainstem.",
      ["It's the pons.", "Pons is Latin for bridge, because its fibres link the two sides of the cerebellum.", "Cranial nerves five to eight leave the brainstem around it."]),
    q(0, "base", ["MED"], Zm("base", 2.2, .40, .72), P("base", .40, .735), "Name this part of the brainstem.",
      ["Pons", "Medulla oblongata", "Midbrain", "Spinal cord"], 1, "Medulla oblongata",
      "Number {N}. And this part of the brainstem?",
      ["It's the medulla oblongata.", "It runs down into the spinal cord at the foramen magnum.", "It also holds the centres that control breathing and heart rate."]),
    q(0, "base", ["N5"], Zm("base", 2.2, .50, .56), P("base", .497, .553), "This thick root leaves the pons. Which cranial nerve is it?",
      ["V · Trigeminal", "VII · Facial", "VI · Abducens", "IX · Glossopharyngeal"], 0, "Trigeminal",
      "Number {N}. This thick root leaves the pons. Which cranial nerve is it?",
      ["It's the trigeminal nerve, cranial nerve five.", "It's the largest cranial nerve, and it carries feeling from your face.", "It splits into three divisions, which we'll meet again."]),
    # ---------------- level 2: eye nerves ----------------
    q(1, "base", ["N3"], Zm("base", 2.2, .44, .45), P("base", .44, .447), "Name this nerve, which leaves the midbrain.",
      ["III · Oculomotor", "IV · Trochlear", "VI · Abducens", "II · Optic"], 0, "Oculomotor",
      "Number {N}. Name this nerve, which leaves the midbrain.",
      ["It's the oculomotor nerve, cranial nerve three.", "It comes out between the cerebral peduncles of the midbrain."]),
    q(1, "cav", ["OCU"], Zm("cav", 1.0, .45, .23), P("cav", .449, .23), "This nerve moves most of the eye muscles and lifts the eyelid. Which is it?",
      ["III · Oculomotor", "IV · Trochlear", "VI · Abducens", "V1 · Ophthalmic"], 0, "Oculomotor",
      "Number {N}. This nerve moves most of the eye muscles and lifts the eyelid. Which is it?",
      ["It's the oculomotor nerve.", "It supplies every muscle that moves the eye, except two. It also carries fibres that make the pupil smaller."]),
    q(1, "cav", ["TRO"], Zm("cav", 1.0, .45, .295), P("cav", .42, .295), "This is the thinnest cranial nerve. It supplies the superior oblique. Which is it?",
      ["IV · Trochlear", "III · Oculomotor", "VI · Abducens", "V2 · Maxillary"], 0, "Trochlear",
      "Number {N}. This is the thinnest cranial nerve. It supplies the superior oblique. Which is it?",
      ["It's the trochlear nerve, cranial nerve four.", "Trochlea means pulley. The tendon of the superior oblique runs through a little pulley on the orbit's roof.", "So that's the nerve named after a pulley."]),
    q(1, "base", ["N6"], Zm("base", 2.2, .44, .59), P("base", .438, .587), "Which cranial nerve moves the eye outward, by supplying the lateral rectus?",
      ["VI · Abducens", "IV · Trochlear", "III · Oculomotor", "VII · Facial"], 0, "Abducens",
      "Number {N}. Which cranial nerve moves the eye outward, by supplying the lateral rectus?",
      ["It's the abducens nerve, cranial nerve six.", "Abduct means move away from the midline, and that's what this nerve does to the eye."]),
    q(1, "cav", ["ABD"], Zm("cav", 1.0, .46, .49), P("cav", .465, .487), "This nerve floats inside the sinus, right beside the carotid artery. Which is it?",
      ["VI · Abducens", "IV · Trochlear", "V1 · Ophthalmic", "V2 · Maxillary"], 0, "Abducens",
      "Number {N}. This nerve floats inside the sinus, right beside the carotid artery, not in the wall. Which is it?",
      ["It's the abducens nerve.", "The other four nerves in this picture sit in the wall of the cavernous sinus. The abducens runs through the middle of it."]),
    q(1, "cav", ["ICA"], Zm("cav", 1.0, .57, .33), P("cav", .573, .33), "What is this red ring in the middle of the sinus?",
      ["Internal carotid artery", "External carotid artery", "Basilar artery", "Middle cerebral artery"], 0, "Internal carotid artery",
      "Number {N}. What is this red ring in the middle of the sinus?",
      ["It's the internal carotid artery.", "It passes right through the cavernous sinus, which is why a problem there can hurt the eye nerves beside it."]),
    # ---------------- level 3: face, ear, tongue ----------------
    q(2, "cav", ["OPH"], Zm("cav", 1.0, .40, .46), P("cav", .396, .46), "Which division of the trigeminal nerve is this large oval?",
      ["V1 · Ophthalmic", "V2 · Maxillary", "V3 · Mandibular", "VII · Facial"], 0, "Ophthalmic (V1)",
      "Number {N}. Which division of the trigeminal nerve is this large oval?",
      ["It's the ophthalmic division, V one.", "It carries feeling from the forehead, the scalp, and the eye."]),
    q(2, "cav", ["MAX"], Zm("cav", 1.0, .40, .67), P("cav", .40, .67), "And which division is this, lower in the wall?",
      ["V1 · Ophthalmic", "V2 · Maxillary", "V3 · Mandibular", "VI · Abducens"], 1, "Maxillary (V2)",
      "Number {N}. And which division is this one, lower in the wall?",
      ["It's the maxillary division, V two.", "It carries feeling from the cheek and the upper teeth.", "The third division, the mandibular, doesn't pass through the cavernous sinus."]),
    q(2, "base", ["N7", "N8"], Zm("base", 2.2, .50, .64), P("base", .51, .638), "These two nerves travel together into the internal acoustic meatus. Which pair?",
      ["Facial and vestibulocochlear", "Trigeminal and facial", "Glossopharyngeal and vagus", "Abducens and facial"], 0, "Facial + vestibulocochlear",
      "Number {N}. These two nerves travel together into the internal acoustic meatus. Which pair?",
      ["It's the facial nerve, number seven, and the vestibulocochlear nerve, number eight.", "The facial nerve moves your face. The vestibulocochlear nerve gives you hearing and balance."]),
    q(2, "base", ["N9", "N10", "N11"], Zm("base", 2.2, .50, .68), P("base", .50, .675), "Which three nerves leave the skull together through the jugular foramen?",
      ["IX, X and XI", "VII, VIII and IX", "X, XI and XII", "V, VII and IX"], 0, "IX + X + XI",
      "Number {N}. Which three nerves leave the skull together through the jugular foramen?",
      ["It's nine, ten, and eleven. That's the glossopharyngeal, the vagus, and the accessory nerves.", "Cranial nerve twelve uses its own opening, the hypoglossal canal."]),
    q(2, "base", ["N12"], Zm("base", 2.2, .44, .70), P("base", .44, .69), "Which cranial nerve supplies the muscles of the tongue?",
      ["XII · Hypoglossal", "IX · Glossopharyngeal", "VII · Facial", "XI · Accessory"], 0, "Hypoglossal",
      "Number {N}. Which cranial nerve supplies the muscles of the tongue?",
      ["It's the hypoglossal nerve, cranial nerve twelve.", "Hypoglossal means under the tongue. It leaves the medulla between the pyramid and the olive."]),
    q(2, "base", ["OLFTR", "N1"], Zm("base", 2.2, .46, .26), P("base", .472, .27), "The nerve fibres feeding this tract pass through holes in which bone?",
      ["Ethmoid", "Sphenoid", "Frontal", "Maxilla"], 0, "Ethmoid (cribriform plate)",
      "Number {N}. The nerve fibres feeding this tract pass through holes in which bone?",
      ["It's the ethmoid bone.", "The holes are in its cribriform plate, which forms part of the roof of the nose."]),
    # ---------------- level 4: expert ----------------
    q(3, "base", ["N11"], Zm("base", 2.2, .45, .76), P("base", .444, .786), "A root of this nerve climbs up from the spinal cord through the foramen magnum. Which nerve?",
      ["XI · Accessory", "X · Vagus", "XII · Hypoglossal", "IX · Glossopharyngeal"], 0, "Accessory",
      "Number {N}. A root of this nerve climbs up from the spinal cord through the foramen magnum. Which nerve?",
      ["It's the accessory nerve, cranial nerve eleven.", "It's the only cranial nerve with a root that starts in the spinal cord."]),
    q(3, "vag", ["ACC", "VAGT", "GLO"], Zm("vag", 2.0, .21, .24), P("vag", .205, .245), "This nerve supplies the sternocleidomastoid and the trapezius. Which cranial nerve?",
      ["XI · Accessory", "X · Vagus", "XII · Hypoglossal", "IX · Glossopharyngeal"], 0, "Accessory",
      "Number {N}. This nerve supplies the sternocleidomastoid and the trapezius. Which cranial nerve?",
      ["It's the accessory nerve again.", "It's what lets you shrug your shoulders and turn your head."]),
    q(3, "vag", ["LVAG", "VVAG", "VAGT"], Zm("vag", 2.0, .24, .80), P("vag", .235, .81), "Which cranial nerve sends these branches to the stomach?",
      ["X · Vagus", "IX · Glossopharyngeal", "XI · Accessory", "XII · Hypoglossal"], 0, "Vagus",
      "Number {N}. Which cranial nerve sends these branches to the stomach?",
      ["It's the vagus nerve, cranial nerve ten.", "Vagus is Latin for wanderer. It wanders from the brainstem through the neck and chest all the way down to the gut."]),
    q(3, "cav", ["OPH"], Zm("cav", 1.0, .40, .46), P("cav", .396, .46), "Through which opening does this nerve leave the skull to reach the orbit?",
      ["Superior orbital fissure", "Foramen rotundum", "Foramen ovale", "Optic canal"], 0, "Superior orbital fissure",
      "Number {N}. Through which opening does this nerve leave the skull to reach the orbit?",
      ["It's the superior orbital fissure.", "The oculomotor, trochlear, and abducens nerves go through the same slit."]),
    q(3, "cav", ["MAX"], Zm("cav", 1.0, .40, .67), P("cav", .40, .67), "Through which opening does this nerve leave the middle cranial fossa?",
      ["Foramen rotundum", "Foramen ovale", "Foramen spinosum", "Superior orbital fissure"], 0, "Foramen rotundum",
      "Number {N}. Through which opening does this nerve leave the middle cranial fossa?",
      ["It's the foramen rotundum.", "Rotundum means round. The mandibular division uses the foramen ovale instead."]),
    q(3, "base", ["N3"], Zm("base", 2.4, .44, .45), P("base", .44, .447), "Last one. Which nerve carries the fibres that make your pupil smaller?",
      ["III · Oculomotor", "II · Optic", "IV · Trochlear", "VI · Abducens"], 0, "Oculomotor",
      "Number {N}. Last one. Which nerve carries the fibres that make your pupil smaller?",
      ["It's the oculomotor nerve once more.", "The optic nerve only brings the light signal in. The oculomotor nerve carries the order that shrinks the pupil."]),
]

MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 12", title="Cranial nerves I to VI", plate=BASE, line="On Old Olympus' Towering Tops, A Finn And German Viewed Some Hops",
         intro=["Quick memory trick for all twelve cranial nerves. On Old Olympus' Towering Tops, A Finn And German Viewed Some Hops. First, nerves one to six."],
         rows=[dict(tag="I", name="Olfactory", cue="On · smell", pin=P("base", .285, .16), dir="r", off=[-30, -40], say="On. Olfactory."),
               dict(tag="II", name="Optic", cue="Old · sight", pin=P("base", .345, .343), dir="r", off=[60, -50], say="Old. Optic."),
               dict(tag="III", name="Oculomotor", cue="Olympus' · eye movement", pin=P("base", .325, .446), dir="l", off=[-30, -30], say="Olympus. Oculomotor."),
               dict(tag="IV", name="Trochlear", cue="Towering · the pulley", pin=P("base", .291, .49), dir="l", off=[-30, 10], say="Towering. Trochlear."),
               dict(tag="V", name="Trigeminal", cue="Tops · the face", pin=P("base", .272, .547), dir="l", off=[-30, 30], say="Tops. Trigeminal."),
               dict(tag="VI", name="Abducens", cue="A · eye outward", pin=P("base", .327, .585), dir="r", off=[60, 30], say="A. Abducens.")],
         end=["On Old Olympus' Towering Tops, A. That's one to six."]),
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 12", title="Cranial nerves VII to XII", plate=BRN, line="A Finn And German Viewed Some Hops",
         intro=["Now the second half. A Finn And German Viewed Some Hops."],
         rows=[dict(tag="VII", name="Facial", cue="Finn · the face", pin=P("brn", .19, .20), dir="r", off=[130, -10], say="Finn. Facial."),
               dict(tag="VIII", name="Vestibulocochlear", cue="And · hearing, balance", pin=P("brn", .20, .29), dir="r", off=[130, 5], say="And. Vestibulocochlear."),
               dict(tag="IX", name="Glossopharyngeal", cue="German · tongue and throat", pin=P("brn", .19, .38), dir="r", off=[130, -10], say="German. Glossopharyngeal."),
               dict(tag="X", name="Vagus", cue="Viewed · the wanderer", pin=P("brn", .21, .46), dir="r", off=[110, 12], say="Viewed. Vagus."),
               dict(tag="XI", name="Accessory", cue="Some · shrug", pin=P("brn", .27, .62), dir="r", off=[110, 30], say="Some. Spinal accessory."),
               dict(tag="XII", name="Hypoglossal", cue="Hops · the tongue", pin=P("brn", .30, .50), dir="r", off=[260, 22], say="Hops. Hypoglossal.")],
         end=["A Finn And German Viewed Some Hops. Seven to twelve."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 3", title="Eye muscles: LR6, SO4, AO3", plate=BASE, line="Lateral rectus 6 · Superior oblique 4 · All Others 3",
         intro=["One more trick, for the eye nerves. Three nerves move six muscles."],
         rows=[dict(tag="VI", name="Abducens", cue="LR6 · lateral rectus", pin=P("base", .327, .585), dir="r", off=[60, 30], say="Lateral rectus, six. The abducens nerve."),
               dict(tag="IV", name="Trochlear", cue="SO4 · superior oblique", pin=P("base", .291, .49), dir="l", off=[-30, 10], say="Superior oblique, four. The trochlear nerve."),
               dict(tag="III", name="Oculomotor", cue="All Others 3 · the rest", pin=P("base", .325, .446), dir="l", off=[-30, -30], say="And all the others, three. The oculomotor nerve.")],
         end=["L R six, S O four, all others three."]),
    dict(after=2, kicker="MEMORY TRICK · SORT ALL 12", title="Sensory, motor or both?", plate=BASE, line="Some Say Marry Money, But My Brother Says Big Brains Matter More",
         intro=["Last trick. Which nerves carry feeling, which carry movement, and which carry both. Some say marry money, but my brother says big brains matter more."],
         rows=[dict(tag="S", name="Sensory only", cue="I · II · VIII", pin=P("base", .345, .343), dir="r", off=[60, -50], say="Some say. Sensory. Nerves one, two, and eight."),
               dict(tag="B", name="Both", cue="V · VII · IX · X", pin=P("base", .272, .547), dir="l", off=[-30, 30], say="Big brains. Both. Nerves five, seven, nine, and ten."),
               dict(tag="M", name="Motor only", cue="III · IV · VI · XI · XII", pin=P("base", .325, .446), dir="l", off=[-30, -30], say="Marry money. Motor. Nerves three, four, six, eleven, and twelve.")],
         end=["Sensory: one, two, eight. Both: five, seven, nine, ten. Motor: the rest."]),
]

CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the cranial nerves better than most students.",
    "Tell me your score in the comments, and which nerve you always mix up.",
    "Next time: what happens inside your body when you sneeze, second by second.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Nerve pro"]]
HOOK = [("TROCHLEAR", "pulley", "pulley"), ("VAGUS", "wanderer", "wanderer")]
NEXT = "What happens in your body when you sneeze, second by second"
THUMB = dict(big="PULLEY NERVE?", sub="CRANIAL NERVES QUIZ", q=8, zoom=1.0, hl=0, bg="yellow")
INTRO_IMG = "plates/intro.png"
EXTRA_DICT = """oculomotor AA K Y AH L OW M OW T ER
trochlear T R AA K L IY ER
trochlea T R AA K L IY AH
abducens AE B D UW S AH N Z
abducent AE B D UW S AH N T
trigeminal T R AY JH EH M AH N AH L
glossopharyngeal G L AA S OW F ER IH N JH IY AH L
hypoglossal HH AY P OW G L AA S AH L
vestibulocochlear V EH S T IH B Y AH L OW K OW K L IY ER
olfactory AA L F AE K T ER IY
cribriform K R IH B R AH F AO R M
ethmoid EH TH M OY D
foramen F ER EY M AH N
rotundum R OW T AH N D AH M
spinosum S P AY N OW S AH M
jugular JH AH G Y AH L ER
meatus M IY EY T AH S
vagus V EY G AH S
sternocleidomastoid S T ER N OW K L AY D OW M AE S T OY D
trapezius T R AH P IY Z IY AH S
oblongata AA B L AO NG G AA T AH
peduncles P AH D AH NG K AH L Z
medulla M AH D UH L AH
chiasm K AY AE Z AH M
pons P AA N Z
oblique AH B L IY K
rectus R EH K T AH S
abduct AE B D AH K T
ophthalmic AA F TH AE L M IH K
maxillary M AE K S AH L EH R IY
mandibular M AE N D IH B Y AH L ER
cavernous K AE V ER N AH S
olympus OW L IH M P AH S
olympus' OW L IH M P AH S
finn F IH N
practising P R AE K T IH S IH NG
warm-up W AO R M AH P
mnemonic N AH M AA N IH K
sneeze S N IY Z
cerebellum S EH R AH B EH L AH M
superior S UH P IH R IY ER
brainstem B R EY N S T EH M
"""

NUMW = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split() + ["twenty one", "twenty two", "twenty three", "twenty four"]
for _i, _q in enumerate(Q, 1):
    _q["ask"] = _q["ask"].replace("{N}", NUMW[_i])

# Hand bones quiz - 22 questions, 4 levels + 3 memory-trick cards (2026-11-30)
TITLE = "Hand Bones Quiz: Can You Name All 27?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

HAND = {"src": "plates/hand.png", "aspect": 2151 / 2919}
HAM = {"src": "plates/iso228.png", "aspect": 687 / 555}
SIZE = {"hand": (1100, 1493), "ham": (800, 646)}
PL = {"hand": HAND, "ham": HAM}
HANDC = {"src": "plates/handc.png", "aspect": 630 / 280}   # carpus crop for the memory-trick card (px box 250,20,880,300 of the 1100-wide preview)
HANDT = {"src": "plates/handt.png", "aspect": 1100 / 350}  # wrist + metacarpal bases (px box 0,130,1100,480)
def PC(x, y): return (round((x - 250) / 630, 4), round((y - 20) / 280, 4))
def PT(x, y): return (round(x / 1100, 4), round((y - 130) / 350, 4))
FW, FH = 1040, 760


def B(p, x0, y0, x1, y1):
    W, H = SIZE[p]
    return [round(x0 / W, 4), round(y0 / H, 4), round((x1 - x0) / W, 4), round((y1 - y0) / H, 4)]


def P(p, x, y):
    W, H = SIZE[p]
    return (round(x / W, 4), round(y / H, 4))


def Zm(p, z, x, y):
    W, H = SIZE[p]
    return (z, round(x / W, 4), round(y / H, 4))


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


# ---- printed label boxes (fractions of the plate); tight boxes around the printed words only ----
hand = dict(  # Gray Fig. 220, bones of the left hand, dorsal surface
    NAV=[[0.423, 0.035, 0.11, 0.027]], LUN=[[0.545, 0.035, 0.08, 0.026]], TRI=[[0.645, 0.068, 0.05, 0.08]], PIS=[[0.687, 0.075, 0.045, 0.07]],
    GRM=[[0.283, 0.1, 0.052, 0.085]], LSM=[[0.343, 0.12, 0.12, 0.042]], CAP=[[0.483, 0.143, 0.1, 0.027]], HAM=[[0.588, 0.135, 0.08, 0.032]],
    PH1=[[0.86, 0.475, 0.135, 0.06]], PH2=[[0.895, 0.635, 0.1, 0.03]], PH3=[[0.9, 0.745, 0.095, 0.03]], METAC=[[0.795, 0.28, 0.13, 0.025]],
    M3=[[0.465, 0.362, 0.065, 0.042]], M2=[[0.325, 0.35, 0.045, 0.03]], M4=[[0.6, 0.355, 0.05, 0.035]], M5=[[0.755, 0.335, 0.045, 0.03]],
    M1=[B("hand", 240, 285, 292, 314)],
    HEAD3=[B("hand", 498, 745, 574, 778)], BASEP=[B("hand", 496, 786, 564, 814)], BASEM=[B("hand", 528, 288, 606, 336)],
    BODYP=[B("hand", 495, 918, 564, 952)], HEADP1=[B("hand", 498, 1058, 564, 1086)], BASEP2=[B("hand", 494, 1113, 566, 1140)],
    BODYP2=[B("hand", 490, 1203, 550, 1230)], HEADP2=[B("hand", 488, 1290, 548, 1320)], BASEP3=[B("hand", 486, 1338, 542, 1364)],
    ECRL=[B("hand", 26, 238, 212, 280)], ECRB=[B("hand", 26, 292, 212, 332)], ECU=[B("hand", 836, 287, 1024, 314)],
)
ham = dict(  # Gray Fig. 228, left hamate bone
    LUNF=[B("ham", 188, 32, 432, 82)], TRIF=[B("ham", 452, 212, 772, 262)], FIFTH=[B("ham", 0, 556, 362, 608)], HAMUL=[B("ham", 458, 560, 668, 608)],
)
D = {"hand": hand, "ham": ham}


def q(level, pname, targets, zoom, pin, question, options, a, label, ask, say, old=None):
    """hide = every label box that touches the visible window (no printed name in the frame gives the answer away)"""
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
    "This hand bones quiz starts with a weird fact. Four wrist bones are named after a boat, a moon, a pea, and a hook.",
    "Your hand has twenty seven bones. Can you name them?",
    "There are twenty four questions, and you get five seconds for each one. Keep score, and be honest with yourself.",
    "Level one is a warm-up. By level four, you'll be naming tendons that land on single bones.",
]
LEVELS = [
    ("Warm-up", "Level one. The warm-up. Fingers and palm."),
    ("The first row", "Level two. The wrist. Four bones in the first row."),
    ("Second row and palm", "Level three. The second row of the wrist, and the palm bones."),
    ("Expert", "Level four. Expert. Knuckles, tendons, and a hook."),
]
Q = [
    # ---------------- level 1: warm-up ----------------
    q(0, "hand", "-", Zm("hand", 1.5, 520, 1170), P("hand", 546, 1172), "What is this bone called?",
      ["Proximal phalanx", "Middle phalanx", "Metacarpal", "Distal phalanx"], 1, "Middle phalanx",
      "Number {N}. What is this bone called?",
      ["It's a middle phalanx.", "Each finger has three phalanges. Proximal, middle, and distal.", "Proximal means closest to the palm."]),
    q(0, "hand", "-", Zm("hand", 1.5, 520, 470), P("hand", 545, 470), "Which type of bone is this?",
      ["Carpal bone", "Proximal phalanx", "Metacarpal", "Radius"], 2, "Metacarpal",
      "Number {N}. Which type of bone is this?",
      ["It's a metacarpal.", "There are five of them, and together they make up the palm."]),
    q(0, "hand", "-", Zm("hand", 1.6, 160, 820), P("hand", 90, 815), "This digit has only two phalanges. Which one is it?",
      ["Little finger", "Index finger", "Ring finger", "Thumb"], 3, "Thumb",
      "Number {N}. Mix-up alert. This digit has only two phalanges. Which one is it?",
      ["It's the thumb.", "The thumb has a proximal and a distal phalanx, but no middle one.", "That's why a hand has fourteen phalanges, not fifteen."]),
    q(0, "hand", "M4", Zm("hand", 1.5, 660, 470), P("hand", 660, 450), "Counting from the thumb, which metacarpal is this?",
      ["Second", "Third", "Fourth", "Fifth"], 2, "4th metacarpal",
      "Number {N}. Counting from the thumb, which metacarpal is this?",
      ["It's the fourth metacarpal.", "We always count from the thumb side, so the thumb's metacarpal is number one."]),
    q(0, "hand", "-", Zm("hand", 1.6, 330, 1280), P("hand", 322, 1335), "Name this phalanx.",
      ["Distal phalanx", "Middle phalanx", "Proximal phalanx", "Metacarpal"], 0, "Distal phalanx",
      "Number {N}. Name this phalanx.",
      ["It's a distal phalanx, the fingertip bone.", "Distal means farthest from the palm. The thumb has one too."]),
    q(0, "hand", "-", Zm("hand", 1.5, 720, 900), P("hand", 735, 905), "Which phalanx is this?",
      ["Middle phalanx", "Proximal phalanx", "Distal phalanx", "Metacarpal"], 1, "Proximal phalanx",
      "Number {N}. Which phalanx is this, in the ring finger?",
      ["It's the proximal phalanx.", "It's the longest bone of the finger, and it meets the metacarpal at the knuckle."]),
    # ---------------- level 2: first row of the wrist ----------------
    q(1, "hand", "NAV", Zm("hand", 1.7, 500, 165), P("hand", 515, 135), "Name this carpal bone.",
      ["Lunate", "Scaphoid", "Trapezoid", "Pisiform"], 1, "Scaphoid",
      "Number {N}. Name this carpal bone.",
      ["It's the scaphoid. Scaphoid means boat.", "Older books call it the navicular.", "It's the carpal bone people break most often, usually by falling on an outstretched hand."]),
    q(1, "hand", "LUN", Zm("hand", 1.7, 570, 165), P("hand", 612, 128), "Name this carpal bone.",
      ["Hamate", "Capitate", "Lunate", "Triquetrum"], 2, "Lunate",
      "Number {N}. And this one?",
      ["It's the lunate, named for its half-moon shape.", "It sits in the middle of the first row, right next to the scaphoid."]),
    q(1, "hand", "TRI", Zm("hand", 1.7, 640, 170), P("hand", 724, 207), "Name this carpal bone.",
      ["Pisiform", "Triquetrum", "Hamate", "Lunate"], 1, "Triquetrum",
      "Number {N}. Name this carpal bone.",
      ["It's the triquetrum. The name means three cornered.", "Older books call it the triangular bone.", "It's the third bone of the first row, on the little finger side."]),
    q(1, "hand", "PIS", Zm("hand", 1.7, 660, 170), P("hand", 796, 188), "Name this carpal bone.",
      ["Triquetrum", "Hamate", "Pisiform", "Capitate"], 2, "Pisiform",
      "Number {N}. Last one in this row. Name this carpal bone.",
      ["It's the pisiform. Pisiform means pea shaped.", "It's a sesamoid bone, a bone that grows inside a tendon. This one sits in the tendon of flexor carpi ulnaris."]),
    # ---------------- level 3: second row + palm ----------------
    q(2, "hand", "GRM", Zm("hand", 1.7, 400, 175), P("hand", 332, 205), "Name this carpal bone.",
      ["Trapezoid", "Scaphoid", "Trapezium", "Capitate"], 2, "Trapezium",
      "Number {N}. Mix-up alert. Name this carpal bone.",
      ["It's the trapezium, the second row bone next to the thumb.", "Older books call it the greater multangular.", "It forms a saddle joint with the thumb's metacarpal, which is why your thumb moves so freely."]),
    q(2, "hand", "LSM", Zm("hand", 1.7, 440, 180), P("hand", 497, 228), "Name this carpal bone.",
      ["Trapezium", "Trapezoid", "Capitate", "Lunate"], 1, "Trapezoid",
      "Number {N}. And this one, right beside it?",
      ["It's the trapezoid. Don't mix it up with the trapezium.", "The trapezium is on the thumb side. The trapezoid is the small one next to it, and it sits in line with the index finger."]),
    q(2, "hand", "CAP", Zm("hand", 1.7, 520, 175), P("hand", 568, 188), "Name this carpal bone.",
      ["Trapezium", "Capitate", "Hamate", "Scaphoid"], 1, "Capitate",
      "Number {N}. Name this carpal bone.",
      ["It's the capitate.", "It's the largest carpal bone, and it sits right in the centre of the wrist, lined up with the middle finger."]),
    q(2, "hand", "HAM", Zm("hand", 1.7, 600, 180), P("hand", 658, 185), "Name this carpal bone.",
      ["Pisiform", "Trapezoid", "Lunate", "Hamate"], 3, "Hamate",
      "Number {N}. Name this carpal bone.",
      ["It's the hamate.", "Hamate means hooked. It has a hook on its palm side, the hook of the hamate."]),
    q(2, "hand", "M2", Zm("hand", 1.5, 350, 480), P("hand", 352, 600), "Counting from the thumb, which metacarpal is this?",
      ["First", "Second", "Third", "Fifth"], 1, "2nd metacarpal",
      "Number {N}. Counting from the thumb, which metacarpal is this?",
      ["It's the second metacarpal, the index finger's.", "Remember, the thumb's metacarpal is number one."]),
    q(2, "hand", "M5", Zm("hand", 1.5, 860, 520), P("hand", 872, 590), "Which metacarpal is this?",
      ["Second", "Third", "Fourth", "Fifth"], 3, "5th metacarpal",
      "Number {N}. Which metacarpal is this?",
      ["It's the fifth metacarpal, on the little finger side.", "It's the outermost bone of the palm, opposite the thumb's."]),
    q(2, "hand", "-", Zm("hand", 1.5, 540, 480), P("hand", 546, 480), "The base of this metacarpal meets the capitate. Which metacarpal is it?",
      ["Second", "Third", "Fourth", "Fifth"], 1, "3rd metacarpal",
      "Number {N}. The base of this metacarpal meets the capitate. Which metacarpal is it?",
      ["It's the third metacarpal, the middle finger's.", "The capitate sits in the centre of the wrist, so it lines up with the middle finger's metacarpal."]),
    # ---------------- level 4: expert ----------------
    q(3, "hand", "HEAD3", Zm("hand", 1.6, 540, 740), P("hand", 540, 718), "Which part of the metacarpal is this?",
      ["Head", "Base", "Body", "Neck"], 0, "Head",
      "Number {N}. Which part of this metacarpal is this?",
      ["It's the head. The rounded end at the finger side.", "The heads of the metacarpals are your knuckles when you make a fist."]),
    q(3, "hand", "M1", Zm("hand", 1.5, 260, 470), P("hand", 215, 450), "The base of this bone meets the trapezium at a saddle joint. Which bone is it?",
      ["First metacarpal", "Second metacarpal", "Scaphoid", "Proximal phalanx of the thumb"], 0, "1st metacarpal",
      "Number {N}. The base of this bone meets the trapezium at a saddle joint. Which bone is it?",
      ["It's the first metacarpal, the thumb's.", "That saddle joint is what lets your thumb swing across the palm."]),
    q(3, "hand", "M5", Zm("hand", 1.5, 860, 480), P("hand", 872, 590), "The base of this metacarpal meets which carpal bone?",
      ["Hamate", "Capitate", "Triquetrum", "Trapezium"], 0, "Hamate",
      "Number {N}. The base of this metacarpal meets which carpal bone?",
      ["It's the hamate.", "The hamate carries two metacarpals, the fourth and the fifth. That's the ring and little fingers."]),
    q(3, "hand", "ECRL", Zm("hand", 1.6, 330, 300), P("hand", 392, 312), "Which wrist extensor tendon attaches at the base of this metacarpal?",
      ["Extensor carpi radialis longus", "Extensor carpi radialis brevis", "Extensor carpi ulnaris", "Flexor carpi radialis"], 0, "ECRL",
      "Number {N}. Which wrist extensor tendon attaches at the base of this metacarpal?",
      ["It's extensor carpi radialis longus.", "It lands on the base of the second metacarpal."]),
    q(3, "hand", "ECRB", Zm("hand", 1.6, 480, 330), P("hand", 523, 343), "Which wrist extensor tendon attaches at the base of this metacarpal?",
      ["Extensor carpi radialis longus", "Extensor carpi radialis brevis", "Extensor carpi ulnaris", "Flexor carpi ulnaris"], 1, "ECRB",
      "Number {N}. Which wrist extensor tendon attaches at the base of this metacarpal?",
      ["It's extensor carpi radialis brevis.", "It lands on the base of the third metacarpal, right next to the longus."]),
    q(3, "hand", "ECU", Zm("hand", 1.6, 800, 320), P("hand", 800, 318), "Which wrist extensor tendon attaches at the base of this metacarpal?",
      ["Extensor carpi radialis longus", "Extensor carpi radialis brevis", "Extensor carpi ulnaris", "Extensor digiti minimi"], 2, "ECU",
      "Number {N}. Which wrist extensor tendon attaches at the base of this metacarpal?",
      ["It's extensor carpi ulnaris.", "It lands on the base of the fifth metacarpal, on the little finger side."]),
    q(3, "ham", "HAMUL", Zm("ham", 1.0, 400, 320), P("ham", 500, 432), "What is the hook shaped projection on this carpal bone called?",
      ["Hamulus", "Styloid process", "Tubercle", "Trochlea"], 0, "Hamulus",
      "Number {N}. Last one. This is the hamate bone. What is the hook shaped projection called?",
      ["It's the hamulus, the hook of the hamate.", "Hamulus is Latin for little hook. It sticks out on the palm side, just past the pisiform."]),
]

MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 3", title="27 bones: 8 + 5 + 14", plate=HAND, line="Wrist 8 · Palm 5 · Fingers 14 = 27",
         intro=["Quick memory trick. How the twenty seven bones add up."],
         rows=[dict(tag="8", name="Carpals", cue="the wrist", pin=P("hand", 580, 170), dir="l", say="Eight carpals. That's the wrist."),
               dict(tag="5", name="Metacarpals", cue="the palm", pin=P("hand", 560, 470), dir="l", say="Five metacarpals. That's the palm."),
               dict(tag="14", name="Phalanges", cue="the fingers", pin=P("hand", 530, 1170), dir="l", say="Fourteen phalanges. Three in each finger, and two in the thumb.")],
         end=["Eight, five, fourteen. Twenty seven bones."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 8", title="The 8 wrist bones", plate=HANDC, line="Sally Left The Party To Take Cathy Home",
         intro=["Here's the trick for all eight carpal bones. Sally left the party to take Cathy home."],
         rows=[dict(tag="S", name="Scaphoid", cue="Sally · the boat", pin=PC(500, 135), dir="l", off=[35, -88], say="Sally. Scaphoid."),
               dict(tag="L", name="Lunate", cue="Left · the moon", pin=PC(612, 128), dir="r", off=[-68, -111], say="Left. Lunate."),
               dict(tag="T", name="Triquetrum", cue="The · three corners", pin=PC(724, 207), dir="r", off=[-125, 91], say="The. Triquetrum."),
               dict(tag="P", name="Pisiform", cue="Party · the pea", pin=PC(796, 188), dir="r", off=[-126, -96], say="Party. Pisiform."),
               dict(tag="T", name="Trapezium", cue="To · by the thumb", pin=PC(332, 205), dir="r", off=[-95, -72], say="To. Trapezium."),
               dict(tag="T", name="Trapezoid", cue="Take · beside it", pin=PC(497, 228), dir="l", off=[-18, 85], say="Take. Trapezoid."),
               dict(tag="C", name="Capitate", cue="Cathy · the largest", pin=PC(568, 188), dir="l", off=[10, 125], say="Cathy. Capitate."),
               dict(tag="H", name="Hamate", cue="Home · the hook", pin=PC(658, 185), dir="r", off=[-140, 125], say="Home. Hamate.")],
         end=["Sally left the party to take Cathy home. The first row from the thumb side, then the second row."]),
    dict(after=2, kicker="MEMORY TRICK · NAME ALL 3", title="Where the wrist extensors land", plate=HANDT, line="Radialis longus 2 · Radialis brevis 3 · Ulnaris 5",
         intro=["One more trick, for level four. Three wrist extensors, and where they land."],
         rows=[dict(tag="2", name="Extensor carpi radialis longus", cue="base of the 2nd metacarpal", pin=PT(392, 312), dir="r", off=[-383, -201], say="Radialis longus lands on the second metacarpal."),
               dict(tag="3", name="Extensor carpi radialis brevis", cue="base of the 3rd metacarpal", pin=PT(523, 343), dir="r", off=[-403, 194], say="Radialis brevis lands on the third."),
               dict(tag="5", name="Extensor carpi ulnaris", cue="base of the 5th metacarpal", pin=PT(800, 318), dir="r", off=[-150, -205], say="And ulnaris lands on the fifth.")],
         end=["Two, three, five. Longus, brevis, ulnaris."]),
]

CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these bones on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, back to the quiz."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the hand better than most students.",
    "Tell me your score in the comments, and which bone you always mix up.",
    "Next time: what happens inside your body when you sneeze, second by second.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Hand pro"]]
HOOK = [("SCAPHOID", "boat", "boat"), ("LUNATE", "moon", "moon"), ("PISIFORM", "pea", "pea"), ("HAMATE", "hook", "hook")]
NEXT = "What happens in your body when you sneeze, second by second"
THUMB = dict(big="NAME THIS BONE?", sub="HAND BONES QUIZ", q=6, zoom=1.8, hl=2, bg="yellow")
INTRO_IMG = "plates/intro.png"
EXTRA_DICT = """scaphoid S K AE F OY D
lunate L UW N EY T
capitate K AE P AH T EY T
hamate HH AE M EY T
hamulus HH AE M Y AH L AH S
triquetrum T R AY K W IY T R AH M
pisiform P AY S AH F AO R M
trapezium T R AH P IY Z IY AH M
trapezoid T R AE P AH Z OY D
navicular N AH V IH K Y AH L ER
metacarpal M EH T AH K AA R P AH L
metacarpals M EH T AH K AA R P AH L Z
carpal K AA R P AH L
carpals K AA R P AH L Z
phalanx F EY L AE NG K S
phalanges F AH L AE N JH IY Z
sesamoid S EH S AH M OY D
radialis R EY D IY AE L AH S
longus L AO NG G AH S
brevis B R EH V AH S
ulnaris AH L N EH R AH S
carpi K AA R P AY
extensor IH K S T EH N S ER
extensors IH K S T EH N S ER Z
flexor F L EH K S ER
digiti D IH JH AH T AY
minimi M IH N AH M AY
multangular M AH L T AE NG G Y AH L ER
tendon T EH N D AH N
tendons T EH N D AH N Z
practising P R AE K T IH S IH NG
warm-up W AO R M AH P
thumb's TH AH M Z
proximal P R AA K S AH M AH L
distal D IH S T AH L
styloid S T AY L OY D
trochlea T R AA K L IY AH
hamulus HH AE M Y AH L AH S
sneeze S N IY Z
finger's F IH NG G ER Z
"""

NUMW = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split() + ["twenty one", "twenty two", "twenty three", "twenty four"]
for _i, _q in enumerate(Q, 1):
    _q["ask"] = _q["ask"].replace("{N}", NUMW[_i])

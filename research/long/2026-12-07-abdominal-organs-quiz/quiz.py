# Abdominal organs quiz - 24 questions, 4 levels + 3 memory-trick moments (2026-12-07)
TITLE = "Abdominal Organs Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

ABD = {"src": "plates/abd.png", "aspect": 1944 / 2243}     # Gray Fig. 1224 topography of abdominal viscera
LIV = {"src": "plates/liver.png", "aspect": 1865 / 1273}   # Gray Fig. 1086 inferior surface of the liver
PAN = {"src": "plates/panc.png", "aspect": 1842 / 1300}    # Gray Fig. 1098 duodenum and pancreas
GB = {"src": "plates/gb.png", "aspect": 875 / 1706}        # Gray Fig. 1095 gallbladder and bile ducts
STO = {"src": "plates/stom.png", "aspect": 1001 / 748}     # Gray Fig. 1046 stomach landmarks
CEC = {"src": "plates/cec.png", "aspect": 1569 / 901}      # Gray Fig. 1075 cecum and colic valve
KID = {"src": "plates/kid.png", "aspect": 1614 / 1081}     # Gray Fig. 1122 kidneys and neighbouring organs
PL = {"abd": ABD, "liv": LIV, "pan": PAN, "gb": GB, "sto": STO, "cec": CEC, "kid": KID}
FW, FH = 1040, 760


def B(x0, y0, x1, y1):
    return [round(x0, 4), round(y0, 4), round(x1 - x0, 4), round(y1 - y0, 4)]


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


# ---- printed words (fractions of each plate). Tight boxes. ----
abd = dict(
    LIV=[B(.110, .410, .160, .440)], GB=[B(.050, .455, .160, .482)], STO=[B(.838, .392, .906, .415)],
    SI=[B(.841, .630, .962, .658)], SIG=[B(.847, .750, .917, .785)], BLA=[B(.849, .856, .917, .887)], CEC=[B(.082, .788, .137, .812)],
)
liv = dict(
    FDV=[B(.15, .115, .40, .16)], ESO=[B(.115, .165, .30, .205)], LEFT=[B(.075, .255, .16, .40)], GAS=[B(.16, .40, .29, .50)],
    IVC=[B(.41, .24, .51, .33)], CAU=[B(.37, .35, .46, .42)], CAUP=[B(.485, .40, .57, .46)], SUPR=[B(.52, .14, .62, .28)],
    NONP=[B(.53, .08, .78, .19)], RIGHT=[B(.75, .03, .87, .15)], COR=[B(.58, .15, .77, .30)], REN=[B(.66, .30, .80, .38)],
    DUOD=[B(.60, .40, .71, .55)], COL=[B(.81, .55, .94, .63)], TUB=[B(.31, .59, .42, .66)], QUAD=[B(.49, .63, .59, .71)],
    GALL=[B(.63, .69, .72, .77)], PAP=[B(.02, .75, .13, .82)], HA=[B(.21, .86, .37, .91)], PV=[B(.27, .91, .38, .96)],
    CBD=[B(.34, .95, .54, .995)], RL=[B(.53, .90, .70, .96)],
)
pan = dict(
    DIA=[B(.33, .145, .66, .205)], ESO=[B(.50, .12, .575, .29)], SPL=[B(.72, .255, .83, .36)], RSUP=[B(.30, .33, .39, .42)],
    LSUP=[B(.575, .31, .65, .39)], LKID=[B(.655, .37, .725, .45), B(.635, .60, .705, .78)], PANC=[B(.49, .455, .65, .525)],
    DUO=[B(.33, .60, .46, .80)], RKID=[B(.26, .52, .30, .71), B(.285, .74, .315, .84)], LCF=[B(.80, .47, .91, .69)],
    RCF=[B(.13, .69, .25, .83)], ASC=[B(.12, .86, .24, .94)], DESC=[B(.77, .77, .89, .86)], UR=[B(.385, .84, .41, .96), B(.595, .82, .62, .94)],
    IVC=[B(.42, .86, .485, .95)], AO=[B(.49, .88, .55, .94)], PSO=[B(.615, .855, .70, .94)], QL=[B(.69, .82, .755, .885)], SMV=[B(.46, .62, .52, .72)],
)
gb = dict(
    GB=[B(.74, .17, .91, .26)], CYS=[B(.40, .615, .67, .665)], SPI=[B(.14, .725, .30, .81)], HEP=[B(.69, .70, .87, .765)], CBD=[B(.55, .915, .88, .985)],
)
sto = dict(
    FUN=[B(.72, .07, .865, .13)], BODY=[B(.69, .31, .83, .38)], LES=[B(.505, .22, .59, .58)], GRE=[B(.895, .37, .955, .58), B(.795, .60, .885, .75)],
    ACA=[B(.19, .15, .51, .20)], INC=[B(.20, .35, .51, .41)], PYD=[B(.03, .58, .30, .68)], PYA=[B(.03, .69, .30, .76)], SUL=[B(.0, .78, .30, .84)], PYP=[B(.26, .92, .46, .98)],
)
cec = dict(
    ASC=[B(.37, .167, .51, .26)], UPS=[B(.055, .23, .24, .34)], OPI=[B(.02, .365, .235, .417)], FRE=[B(.31, .417, .43, .52)],
    LOW=[B(.05, .54, .235, .67)], CEC=[B(.40, .75, .50, .815)], ILE=[B(.74, .43, .82, .575)], PRO=[B(.69, .78, .93, .90)],
)
kid = dict(
    SUPA=[B(.07, .05, .29, .10), B(.44, .01, .65, .065)], HEP=[B(.065, .28, .17, .60)], DUOD=[B(.14, .32, .29, .66)], COLR=[B(.10, .67, .21, .79)],
    GAS=[B(.62, .10, .74, .26)], SPLN=[B(.74, .08, .88, .41)], PANA=[B(.765, .26, .81, .42)], JEJ=[B(.70, .45, .80, .57)], COLL=[B(.76, .50, .85, .63)],
    IVC=[B(.32, .64, .44, .76)], AOR=[B(.47, .65, .56, .70)], LRV=[B(.45, .36, .64, .45)], UR=[B(.27, .69, .30, .83), B(.62, .66, .65, .80)],
)
D = {"abd": abd, "liv": liv, "pan": pan, "gb": gb, "sto": sto, "cec": cec, "kid": kid}


_made = []
HKS = [
    ["LIV", "STO"], ["STO", "LIV"], ["SI", "STO", "LIV"], ["GB", "BLA"], ["CEC", "SIG"], ["SIG", "CEC"],
    ["CAU", "CAUP", "QUAD", "LEFT", "RIGHT"], ["CAU", "CAUP", "QUAD", "LEFT", "RIGHT"], ["IVC", "PV"], ["RL", "COR", "FDV"],
    ["CYS", "HEP", "CBD"], ["CYS", "HEP", "CBD"],
    ["FUN", "BODY", "PYP", "PYA", "PYD", "ACA"], ["LES", "GRE", "FUN", "PYP", "PYA", "PYD"], ["PYP", "PYA", "PYD", "FUN", "BODY", "ACA"],
    ["PANC", "SPL", "DUO"], ["DUO"], ["SPL", "LKID", "PANC"],
    ["REN", "GAS", "GALL"], ["GAS", "REN", "COL"], ["COL", "GAS", "DUOD", "REN"],
    ["PRO", "ILE", "ASC", "CEC"], ["OPI", "UPS", "LOW"], ["HEP", "SPLN", "GAS", "PANA"],
]


def q(level, pname, targets, zoom, pin, question, options, a, label, ask, say, old=None):
    hk = HKS[len(_made)]
    _made.append(1)
    x0, y0, x1, y1 = window(pname, zoom)
    hide, op = [], []
    tg = targets if isinstance(targets, (list, tuple)) else [targets]
    for k, boxes in D[pname].items():
        if k not in hk:
            continue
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
    "This abdominal organs quiz starts with a weird fact. One lobe of your liver is named after a tail. Another is named after a square. And a little pouch off your gut is named after a worm.",
    "Can you name the organs of the abdomen? There are twenty four questions, and you get five seconds for each one. Keep score, and be honest with yourself.",
    "Level one is a warm-up. By level four, you'll be naming the dents that the organs leave on each other.",
]
LEVELS = [
    ("Warm-up", "Level one. The warm-up. The big organs."),
    ("Liver and bile ducts", "Level two. The liver and the bile ducts. Watch the lobes."),
    ("Stomach and pancreas", "Level three. The stomach, the pancreas, and their neighbours."),
    ("Expert", "Level four. Expert. What touches what."),
]
Q = [
    # ---------------- level 1: warm-up (whole abdomen) ----------------
    q(0, "abd", ["LIV"], (1.0, .5, .33), (.291, .30), "Name this organ.",
      ["Liver", "Spleen", "Stomach", "Pancreas"], 0, "Liver",
      "Number {N}. Name this organ.",
      ["It's the liver.", "It's the largest solid organ in the abdomen, tucked under the right ribs."]),
    q(0, "abd", ["STO"], (1.0, .5, .36), (.55, .43), "Name this organ.",
      ["Stomach", "Liver", "Spleen", "Transverse colon"], 0, "Stomach",
      "Number {N}. And this organ?",
      ["It's the stomach.", "It sits mostly on the left side, just below the diaphragm."]),
    q(0, "abd", ["SI"], (1.0, .5, .62), (.437, .65), "These coils fill the middle of the abdomen. What are they?",
      ["Small intestine", "Large intestine", "Stomach", "Liver"], 0, "Small intestine",
      "Number {N}. These coils fill the middle of the abdomen. What are they?",
      ["It's the small intestine.", "Most digestion, and almost all of the absorption of nutrients, finishes here."]),
    q(0, "abd", ["GB"], (1.7, .40, .42), (.393, .415), "Name this small green sac.",
      ["Gallbladder", "Appendix", "Spleen", "Urinary bladder"], 0, "Gallbladder",
      "Number {N}. Name this small green sac.",
      ["It's the gallbladder.", "It stores and concentrates the bile that the liver makes."]),
    q(0, "abd", ["CEC"], (1.5, .35, .77), (.31, .775), "This pouch is where the large intestine begins. Name it.",
      ["Cecum", "Sigmoid colon", "Duodenum", "Rectum"], 0, "Cecum",
      "Number {N}. This pouch is where the large intestine begins. Name it.",
      ["It's the cecum.", "It sits low on the right side, and the appendix hangs from it."]),
    q(0, "abd", ["SIG"], (1.5, .70, .78), (.64, .78), "Name this part of the colon.",
      ["Sigmoid colon", "Transverse colon", "Descending colon", "Cecum"], 0, "Sigmoid colon",
      "Number {N}. Name this part of the colon.",
      ["It's the sigmoid colon.", "Sigmoid means S-shaped, and this part leads on into the rectum."]),
    # ---------------- level 2: liver and bile ducts ----------------
    q(1, "liv", ["CAU", "CAUP"], (1.4, .45, .40), (.41, .43), "Which lobe of the liver is this?",
      ["Caudate lobe", "Quadrate lobe", "Left lobe", "Right lobe"], 0, "Caudate lobe",
      "Number {N}. Which lobe of the liver is this?",
      ["It's the caudate lobe.", "Caudate means tail-like. It sits on the back of the liver, right beside the inferior vena cava."]),
    q(1, "liv", ["QUAD"], (1.4, .55, .62), (.55, .76), "And which lobe is this?",
      ["Caudate lobe", "Quadrate lobe", "Left lobe", "Right lobe"], 1, "Quadrate lobe",
      "Number {N}. And which lobe is this?",
      ["It's the quadrate lobe, the four-sided lobe.", "Here's a mix-up to avoid. Caudate is the tail beside the vena cava. Quadrate is the square beside the gallbladder."]),
    q(1, "liv", ["IVC"], (1.6, .50, .30), (.455, .285), "Which big vein runs in a groove on the back of the liver?",
      ["Inferior vena cava", "Portal vein", "Splenic vein", "Aorta"], 0, "Inferior vena cava",
      "Number {N}. Which big vein runs in a groove on the back of the liver?",
      ["It's the inferior vena cava.", "It carries blood from the lower body back up to the heart."]),
    q(1, "liv", ["RL"], (1.6, .55, .85), (.495, .86), "This cord is a leftover from the fetal umbilical vein. Name it.",
      ["Round ligament", "Falciform ligament", "Coronary ligament", "Ligamentum venosum"], 0, "Round ligament",
      "Number {N}. This cord is a leftover from the fetal umbilical vein. Name it.",
      ["It's the round ligament of the liver, also called the ligamentum teres.", "Before birth, blood from the placenta ran through this vein."]),
    q(1, "gb", ["CYS", "GB"], (1.0, .5, .80), (.40, .715), "Which duct joins the gallbladder to the bile duct system?",
      ["Cystic duct", "Hepatic duct", "Pancreatic duct", "Common bile duct"], 0, "Cystic duct",
      "Number {N}. Which duct joins the gallbladder to the bile duct system?",
      ["It's the cystic duct.", "Inside, it has a spiral fold, which you can see on this plate."]),
    q(1, "gb", ["CBD"], (1.0, .5, .80), (.46, .88), "Which duct forms where the cystic duct meets the hepatic duct?",
      ["Common bile duct", "Cystic duct", "Pancreatic duct", "Right hepatic duct"], 0, "Common bile duct",
      "Number {N}. Which duct forms where the cystic duct meets the hepatic duct?",
      ["It's the common bile duct.", "It carries bile down toward the duodenum."]),
    # ---------------- level 3: stomach, pancreas and neighbours ----------------
    q(2, "sto", ["FUN"], (1.0, .5, .5), (.80, .115), "Name this dome at the top of the stomach.",
      ["Fundus", "Body", "Pylorus", "Cardia"], 0, "Fundus",
      "Number {N}. Name this dome at the top of the stomach.",
      ["It's the fundus.", "It's the rounded top of the stomach, above the point where the esophagus joins."]),
    q(2, "sto", ["LES"], (1.0, .5, .5), (.585, .27), "Which edge of the stomach is this short, inner curve?",
      ["Lesser curvature", "Greater curvature", "Fundus", "Pylorus"], 0, "Lesser curvature",
      "Number {N}. Which edge of the stomach is this short, inner curve?",
      ["It's the lesser curvature.", "The greater curvature is the long outer edge. The lesser omentum hangs from the lesser curvature."]),
    q(2, "sto", ["PYP", "PYA", "PYD", "SUL"], (1.0, .5, .5), (.47, .76), "This narrow end of the stomach leads into the duodenum. Name it.",
      ["Pyloric part", "Fundus", "Body", "Cardia"], 0, "Pyloric part",
      "Number {N}. This narrow end of the stomach leads into the duodenum. Name it.",
      ["It's the pyloric part, the pylorus.", "A ring of muscle, the pyloric sphincter, controls the exit."]),
    q(2, "pan", ["PANC"], (1.3, .55, .50), (.56, .505), "Name this organ lying behind the stomach.",
      ["Pancreas", "Spleen", "Duodenum", "Liver"], 0, "Pancreas",
      "Number {N}. Name this organ lying behind the stomach.",
      ["It's the pancreas.", "Its head sits inside the curve of the duodenum, and its tail reaches toward the spleen."]),
    q(2, "pan", ["DUO"], (1.3, .38, .68), (.335, .66), "Which part of the small intestine wraps around the head of the pancreas?",
      ["Duodenum", "Jejunum", "Ileum", "Cecum"], 0, "Duodenum",
      "Number {N}. Which part of the small intestine wraps around the head of the pancreas?",
      ["It's the duodenum.", "It's the first and shortest part of the small intestine, and it's C-shaped."]),
    q(2, "pan", ["SPL"], (1.3, .78, .35), (.86, .38), "Name this organ at the upper left, behind the stomach.",
      ["Spleen", "Left kidney", "Pancreas", "Stomach"], 0, "Spleen",
      "Number {N}. Name this organ at the upper left, behind the stomach.",
      ["It's the spleen.", "It filters the blood, and it rests against the left kidney."]),
    # ---------------- level 4: expert (what touches what) ----------------
    q(3, "liv", ["REN"], (1.4, .72, .38), (.72, .34), "Which organ leaves this dent on the underside of the right lobe?",
      ["Right kidney", "Stomach", "Spleen", "Gallbladder"], 0, "Right kidney",
      "Number {N}. Which organ leaves this dent on the underside of the right lobe?",
      ["It's the right kidney.", "This is called the renal impression. Organs leave impressions on the liver where they rest against it."]),
    q(3, "liv", ["GAS"], (1.4, .25, .48), (.22, .52), "Which organ rests against this hollow on the left lobe?",
      ["Stomach", "Spleen", "Right kidney", "Transverse colon"], 0, "Stomach",
      "Number {N}. Which organ rests against this hollow on the left lobe?",
      ["It's the stomach.", "This is the gastric impression. Gastric means stomach."]),
    q(3, "liv", ["COL"], (1.4, .85, .60), (.87, .62), "Which organ makes this impression at the right edge of the liver?",
      ["Colon", "Stomach", "Duodenum", "Right kidney"], 0, "Colon",
      "Number {N}. Which organ makes this impression at the right edge of the liver?",
      ["It's the colon.", "This is the colic impression, made by the bend of the large intestine under the liver."]),
    q(3, "cec", ["PRO"], (1.3, .45, .60), (.43, .60), "A probe lies inside this tiny tube. What is it?",
      ["Vermiform appendix", "Ileum", "Ascending colon", "Cecum"], 0, "Vermiform appendix",
      "Number {N}. A probe lies inside this tiny tube. What is it?",
      ["It's the vermiform appendix.", "Vermiform means worm-shaped. It hangs from the cecum."]),
    q(3, "cec", ["OPI", "UPS", "LOW", "FRE"], (1.3, .40, .40), (.47, .386), "What valve sits where the ileum opens into the cecum?",
      ["Ileocecal valve", "Pyloric sphincter", "Sphincter of Oddi", "Anal sphincter"], 0, "Ileocecal valve",
      "Number {N}. What valve sits where the ileum opens into the cecum?",
      ["It's the ileocecal valve.", "It marks the border between the small intestine and the large intestine."]),
    q(3, "kid", ["HEP"], (1.0, .15, .45), (.11, .52), "On this map of the right kidney, which organ rests on the hepatic area?",
      ["Liver", "Spleen", "Stomach", "Pancreas"], 0, "Liver",
      "Number {N}. Last one. On this map of the right kidney, which organ rests on the hepatic area?",
      ["It's the liver.", "Hepatic means liver. The duodenum and the colon touch the same kidney too."]),
]

MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · NAME ALL 9", title="SAD PUCKER, part 1", plate=PAN, line="SAD PUCKER: S A D P",
         intro=["Quick memory trick. Which organs lie behind the peritoneum? SAD PUCKER. Nine organs, nine letters. First, S A D P."],
         rows=[dict(tag="S", name="Suprarenal glands", cue="S · the adrenal glands", pin=(.345, .375), dir="r", off=[-30, -60], say="S. Suprarenal glands."),
               dict(tag="A", name="Aorta and IVC", cue="A · the big vessels", pin=(.52, .92), dir="l", off=[-60, -40], say="A. The aorta and the inferior vena cava."),
               dict(tag="D", name="Duodenum", cue="D · all but the first part", pin=(.335, .66), dir="l", off=[-40, 10], say="D. The duodenum, except its first part."),
               dict(tag="P", name="Pancreas", cue="P · all but the tail", pin=(.56, .505), dir="r", off=[50, -40], say="P. The pancreas, except its tail.")],
         end=["S A D P. Suprarenal, aorta, duodenum, pancreas."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 4", title="Porta hepatis: DAVE", plate=LIV, line="DAVE: Ducts · Arteries · Vein · Epiploic foramen",
         intro=["Here's a trick for the porta hepatis. That's the doorway where the vessels enter the liver. From front to back, it's DAVE."],
         rows=[dict(tag="D", name="Ducts", cue="D · hepatic ducts, in front", pin=(.595, .53), dir="r", off=[80, 70], say="D. The hepatic ducts, in front."),
               dict(tag="A", name="Arteries", cue="A · hepatic arteries, in the middle", pin=(.465, .55), dir="l", off=[-120, 70], say="A. The hepatic arteries, in the middle."),
               dict(tag="V", name="Vein", cue="V · the portal vein, behind", pin=(.495, .482), dir="l", off=[-130, -90], say="V. The portal vein, behind them."),
               dict(tag="E", name="Epiploic foramen", cue="E · the gap just behind", pin=(.52, .425), dir="l", off=[-60, -130], say="E. The epiploic foramen, just behind.")],
         end=["D A V E. Ducts, arteries, vein, epiploic foramen."]),
    dict(after=2, kicker="MEMORY TRICK · NAME ALL 9", title="SAD PUCKER, part 2", plate=PAN, line="SAD PUCKER: U C K E R",
         intro=["Now the second half of SAD PUCKER. U C K E R."],
         rows=[dict(tag="U", name="Ureters", cue="U · from kidney to bladder", pin=(.40, .90), dir="l", off=[-70, -110], say="U. The ureters."),
               dict(tag="C", name="Colon", cue="C · ascending and descending", pin=(.83, .83), dir="l", off=[-60, -70], say="C. The colon, but only the ascending and descending parts."),
               dict(tag="K", name="Kidneys", cue="K · both of them", pin=(.30, .60), dir="l", off=[-60, 30], say="K. The kidneys."),
               dict(tag="E", name="Esophagus", cue="E · partly", pin=(.535, .22), dir="r", off=[70, -30], say="E. The esophagus, at least in part."),
               dict(tag="R", name="Rectum", cue="R · below this picture", pin=(.52, .985), dir="l", off=[-60, -30], say="R. The rectum, below this picture, all but its top third.")],
         end=["U C K E R. Ureters, colon, kidneys, esophagus, rectum."]),
]

CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the abdomen better than most students.",
    "Tell me your score in the comments, and which organ you always mix up.",
    "Next time: what happens inside your body when you get the hiccups, second by second.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Organ pro"]]
HOOK = [("CAUDATE", "tail", "tail"), ("QUADRATE", "square", "square"), ("VERMIFORM", "worm", "worm")]
NEXT = "What happens in your body when you get the hiccups, second by second"
THUMB = dict(big="TAIL? SQUARE?", sub="ABDOMINAL ORGANS QUIZ", q=8, zoom=1.0, hl=0, bg="yellow")
INTRO_IMG = "plates/intro.png"
EXTRA_DICT = """caudate K AO D EY T
quadrate K W AA D R EY T
vermiform V ER M AH F AO R M
cecum S IY K AH M
ileocecal IH L IY OW S IY K AH L
ileum IH L IY AH M
duodenum D UW AH D IY N AH M
duodenal D UW AH D IY N AH L
jejunum JH AH JH UW N AH M
pancreas P AE NG K R IY AH S
pancreatic P AE NG K R IY AE T IH K
suprarenal S UW P R AH R IY N AH L
retroperitoneal R EH T R OW P EH R AH T AH N IY AH L
peritoneum P EH R AH T AH N IY AH M
epiploic EH P AH P L OW IH K
foramen F ER EY M AH N
porta P AO R T AH
hepatis HH AH P AE T IH S
hepatic HH AH P AE T IH K
cystic S IH S T IH K
ligamentum L IH G AH M EH N T AH M
teres T EH R IY Z
venosus V AH N OW S AH S
falciform F AE L S AH F AO R M
umbilical AH M B IH L IH K AH L
fundus F AH N D AH S
pylorus P AY L AO R AH S
pyloric P AY L AO R IH K
sphincter S F IH NG K T ER
oddi AA D IY
sigmoid S IH G M OY D
colic K AA L IH K
omentum OW M EH N T AH M
curvature K ER V AH CH ER
esophagus IH S AA F AH G AH S
spleen S P L IY N
splenic S P L EH N IH K
renal R IY N AH L
gastric G AE S T R IH K
gallbladder G AO L B L AE D ER
abdominal AE B D AA M AH N AH L
abdomen AE B D AH M AH N
ureters Y UH R IY T ER Z
cava K EY V AH
aorta EY AO R T AH
practising P R AE K T IH S IH NG
warm-up W AO R M AH P
hiccups HH IH K AH P S
neighbours N EY B ER Z
"""

NUMW = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split() + ["twenty one", "twenty two", "twenty three", "twenty four"]
for _i, _q in enumerate(Q, 1):
    _q["ask"] = _q["ask"].replace("{N}", NUMW[_i])

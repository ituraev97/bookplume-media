# Arteries of the Upper Limb Quiz (long QUIZ, Friday 2027-01-01). Plates: Gray's Anatomy 1918 Fig. 527 (public domain) + our own schematic (ar).
TITLE = "Arteries of the Arm Quiz: Can You Name All 24?"
SERIES = "Anatomy Quiz"
COUNT = 5
RULES = ["5 seconds each", "Keep score", "It gets harder"]

AR = {"src": "plates/ar.png", "aspect": 1000 / 1600}
FH = {"src": "plates/a527h.png", "aspect": 992 / 1728}
FF = {"src": "plates/a527f.png", "aspect": 992 / 1996}

# printed label boxes on Fig. 527 (hand crop): superficial volar, deep volar branch of ulnar, princeps pollicis, volaris indicis
NH = [[.04, .29, .25, .08], [.71, .27, .22, .09], [.04, .53, .3, .1], [.27, .63, .1, .2]]
# forearm crop: radial recurrent, brachial (printed along the vessel), extensor pollicis brevis
NF = [[.05, .325, .2, .055], [.41, .11, .09, .14], [.05, .94, .22, .06]]

INTRO = [
    "Arteries of the arm quiz. Every pulse you ever take in the arm comes from one long vessel that keeps changing its name. Can you tell where each name starts and stops?",
    "Here is the odd part. It is one artery, and it has three names before it even reaches the elbow.",
    "Twenty four questions, four levels. You get five seconds for each one.",
    "Keep score, and be honest with yourself. Level one is a warm-up. After that, it gets hard.",
]
LEVELS = [("The main trunks", "Level one. Our own diagram. One long vessel, and the names along it."),
          ("Branches", "Level two. The branches that leave the trunk in the neck, the axilla, and the forearm."),
          ("Forearm and hand", "Level three. Real atlas picture. The artery names are covered, so no peeking."),
          ("Expert", "Level four. Expert. Landmarks, arches, and the tricky ones.")]
Q = [
    # ---------- level 1: trunks, own diagram
    dict(level=0, plate=AR, zoom=(1.7, .3, .3), pin=(.273, .213), hide=[], open=[],
         q="Name this artery. It arches over the first rib, under the clavicle.", options=["Subclavian artery", "Axillary artery", "Brachial artery", "Common carotid artery"], a=0, label="Subclavian artery",
         ask="Number one. Name this artery. It arches over the first rib, under the clavicle.",
         say=["It's the subclavian artery.", "Sub means under, and clavian is for the clavicle. The right one comes from the brachiocephalic trunk, the left one comes straight off the aortic arch."]),
    dict(level=0, plate=AR, zoom=(1.7, .5, .35), pin=(.486, .294), hide=[], open=[],
         q="Name this artery. It runs through the armpit.", options=["Axillary artery", "Subclavian artery", "Brachial artery", "Radial artery"], a=0, label="Axillary artery",
         ask="Number two. Name this artery. It runs through the armpit.",
         say=["It's the axillary artery.", "It's the same vessel as the subclavian, with a new name. It changes name at the lateral border of the first rib."]),
    dict(level=0, plate=AR, zoom=(1.6, .55, .5), pin=(.566, .5), hide=[], open=[],
         q="Name this artery. It runs down the inner side of the arm.", options=["Brachial artery", "Axillary artery", "Radial artery", "Ulnar artery"], a=0, label="Brachial artery",
         ask="Number three. Name this artery. It runs down the inner side of the arm.",
         say=["It's the brachial artery.", "It's the main artery of the arm. It lies on the medial side of the humerus, and it's the one you hear when a blood pressure cuff is used."]),
    dict(level=0, plate=AR, zoom=(1.7, .62, .78), pin=(.65, .759), hide=[], open=[],
         q="Name this forearm artery. It runs on the thumb side.", options=["Radial artery", "Ulnar artery", "Brachial artery", "Common interosseous artery"], a=0, label="Radial artery",
         ask="Number four. Name this forearm artery. It runs on the thumb side.",
         say=["It's the radial artery.", "Radial, as in the radius, the forearm bone on the thumb side. It's the artery you feel at the wrist."]),
    dict(level=0, plate=AR, zoom=(1.7, .55, .78), pin=(.532, .76), hide=[], open=[],
         q="Name this forearm artery. It runs on the little finger side.", options=["Ulnar artery", "Radial artery", "Brachial artery", "Axillary artery"], a=0, label="Ulnar artery",
         ask="Number five. Name this forearm artery. It runs on the little finger side.",
         say=["It's the ulnar artery.", "It's the larger of the two forearm arteries. It runs with the ulnar nerve on its inner side."]),
    dict(level=0, plate=AR, zoom=(1.9, .6, .88), pin=(.594, .94), hide=[], open=[],
         q="Name this arch. It lies in the palm, closer to the fingers.", options=["Superficial palmar arch", "Deep palmar arch", "Aortic arch", "Dorsal carpal arch"], a=0, label="Superficial palmar arch",
         ask="Number six. Name this arch. It lies in the palm, closer to the fingers.",
         say=["It's the superficial palmar arch.", "It sits just under the palmar aponeurosis. It's the more distal of the two palmar arches."]),
    # ---------- level 2: branches
    dict(level=1, plate=AR, zoom=(1.7, .62, .42), pin=(.637, .41), hide=[], open=[],
         q="This branch of the brachial artery runs behind the humerus with the radial nerve. Name it.", options=["Profunda brachii artery", "Superior ulnar collateral artery", "Posterior circumflex humeral artery", "Radial recurrent artery"], a=0, label="Profunda brachii artery",
         ask="Number seven. This branch of the brachial artery runs behind the humerus with the radial nerve. Name it.",
         say=["The profunda brachii, the deep artery of the arm.", "It's the first branch of the brachial artery. It follows the radial nerve around the back of the humerus, in the radial groove."]),
    dict(level=1, plate=AR, zoom=(1.7, .5, .4), pin=(.483, .39), hide=[], open=[],
         q="This is the largest branch of the axillary artery. Name it.", options=["Subscapular artery", "Lateral thoracic artery", "Thoracoacromial artery", "Profunda brachii artery"], a=0, label="Subscapular artery",
         ask="Number eight. This is the largest branch of the axillary artery. Name it.",
         say=["The subscapular artery.", "It runs down along the lower border of the subscapularis muscle, and it feeds the muscles around the scapula."]),
    dict(level=1, plate=AR, zoom=(1.7, .48, .38), pin=(.442, .356), hide=[], open=[],
         q="This branch follows the lower edge of the pectoralis minor to the side of the chest. Name it.", options=["Lateral thoracic artery", "Superior thoracic artery", "Subscapular artery", "Internal thoracic artery"], a=0, label="Lateral thoracic artery",
         ask="Number nine. This branch follows the lower edge of the pectoralis minor to the side of the chest. Name it.",
         say=["The lateral thoracic artery.", "It comes off the second part of the axillary artery, and it supplies the serratus anterior and the side of the breast."]),
    dict(level=1, plate=AR, zoom=(1.7, .5, .3), pin=(.478, .259), hide=[], open=[],
         q="This short branch pierces the clavipectoral fascia on its way to the shoulder. Name it.", options=["Thoracoacromial artery", "Lateral thoracic artery", "Superior thoracic artery", "Subscapular artery"], a=0, label="Thoracoacromial artery",
         ask="Number ten. This short branch pierces the clavipectoral fascia on its way to the shoulder. Name it.",
         say=["The thoracoacromial artery.", "It splits into four branches: pectoral, deltoid, acromial, and clavicular."]),
    dict(level=1, plate=AR, zoom=(1.7, .25, .28), pin=(.204, .258), hide=[], open=[],
         q="This branch of the subclavian runs down behind the costal cartilages. Name it.", options=["Internal thoracic artery", "Lateral thoracic artery", "Vertebral artery", "Thyrocervical trunk"], a=0, label="Internal thoracic artery",
         ask="Number eleven. This branch of the subclavian runs down behind the costal cartilages. Name it.",
         say=["The internal thoracic artery.", "It's also called the internal mammary artery. It runs beside the sternum."]),
    dict(level=1, plate=AR, zoom=(1.7, .6, .75), pin=(.595, .761), hide=[], open=[],
         q="This short branch of the ulnar artery divides into anterior and posterior branches. Name it.", options=["Common interosseous artery", "Radial recurrent artery", "Princeps pollicis artery", "Profunda brachii artery"], a=0, label="Common interosseous artery",
         ask="Number twelve. This short branch of the ulnar artery divides into anterior and posterior branches. Name it.",
         say=["The common interosseous artery.", "Its two branches run on the front and the back of the interosseous membrane, between the radius and the ulna."]),
    # ---------- level 3: Gray 1918 fig. 527
    dict(level=2, plate=FF, zoom=(1.8, .45, .55), pin=(.43, .62), hide=NF, open=[],
         q="Name this forearm artery. It lies under the brachioradialis.", options=["Radial artery", "Ulnar artery", "Brachial artery", "Anterior interosseous artery"], a=0, label="Radial artery",
         ask="Number thirteen. Name this forearm artery. It lies under the brachioradialis.",
         say=["The radial artery.", "In the upper forearm it's covered by the brachioradialis. Near the wrist it comes to the surface."]),
    dict(level=2, plate=FF, zoom=(1.8, .6, .72), pin=(.69, .72), hide=NF, open=[],
         q="Name this artery. It runs under the flexor carpi ulnaris.", options=["Ulnar artery", "Radial artery", "Brachial artery", "Superficial palmar arch"], a=0, label="Ulnar artery",
         ask="Number fourteen. Name this artery. It runs under the flexor carpi ulnaris.",
         say=["The ulnar artery.", "In the lower forearm it runs along the flexor carpi ulnaris, on the little finger side."]),
    dict(level=2, plate=FH, zoom=(2.0, .45, .4), pin=(.375, .36), hide=NH, open=[0],
         q="This branch of the radial artery crosses the wrist to the palm. Name it.", options=["Superficial palmar branch", "Deep palmar arch", "Princeps pollicis artery", "Common interosseous artery"], a=0, label="Superficial palmar branch",
         ask="Number fifteen. This branch of the radial artery crosses the wrist to the palm. Name it.",
         say=["The superficial palmar branch of the radial artery.", "The 1918 atlas calls it the superficial volar. It often helps close the superficial palmar arch."]),
    dict(level=2, plate=FH, zoom=(2.0, .65, .4), pin=(.655, .335), hide=NH, open=[1],
         q="This branch of the ulnar artery dives into the deep palm. Name it.", options=["Deep palmar branch of the ulnar artery", "Superficial palmar branch of the radial artery", "Common interosseous artery", "Radial recurrent artery"], a=0, label="Deep palmar branch of ulnar",
         ask="Number sixteen. This branch of the ulnar artery dives into the deep palm. Name it.",
         say=["The deep palmar branch of the ulnar artery.", "It joins the radial artery to complete the deep palmar arch."]),
    dict(level=2, plate=FH, zoom=(2.0, .42, .2), pin=(.385, .12), hide=NH, open=[],
         q="You feel this artery's pulse at the wrist, on the thumb side. Which artery?", options=["Radial artery", "Ulnar artery", "Brachial artery", "Axillary artery"], a=0, label="Radial artery",
         ask="Number seventeen. You feel this artery's pulse at the wrist, on the thumb side. Which artery?",
         say=["The radial artery.", "It lies just beside the tendon of the flexor carpi radialis, over the end of the radius."]),
    dict(level=2, plate=FH, zoom=(2.0, .62, .2), pin=(.655, .2), hide=NH, open=[],
         q="Which artery supplies most of the blood to the superficial palmar arch?", options=["Ulnar artery", "Radial artery", "Brachial artery", "Anterior interosseous artery"], a=0, label="Ulnar artery",
         ask="Number eighteen. Which artery supplies most of the blood to the superficial palmar arch?",
         say=["The ulnar artery.", "The arch is the direct continuation of the ulnar artery. The superficial palmar branch of the radial often completes it."]),
    # ---------- level 4: expert
    dict(level=3, plate=AR, zoom=(1.7, .52, .34), pin=(.545, .35), hide=[], open=[],
         q="The axillary artery becomes the brachial artery at the lower border of which muscle?", options=["Teres major", "Pectoralis minor", "Latissimus dorsi", "Subscapularis"], a=0, label="Axillary to brachial",
         ask="Number nineteen. The axillary artery becomes the brachial artery at the lower border of which muscle?",
         say=["Teres major.", "That is the landmark where the name changes. Same artery, new name."]),
    dict(level=3, plate=AR, zoom=(1.7, .5, .34), pin=(.486, .294), hide=[], open=[],
         q="Which part of the axillary artery lies behind the pectoralis minor?", options=["The second part", "The first part", "The third part", "All three parts"], a=0, label="Second part of the axillary artery",
         ask="Number twenty. Which part of the axillary artery lies behind the pectoralis minor?",
         say=["The second part.", "The first part is above the muscle, and the third part is below it. Branches leave one, two, and three."]),
    dict(level=3, plate=AR, zoom=(1.9, .6, .88), pin=(.603, .906), hide=[], open=[],
         q="Which artery mainly forms the deep palmar arch?", options=["Radial artery", "Ulnar artery", "Brachial artery", "Common interosseous artery"], a=0, label="Deep palmar arch",
         ask="Number twenty one. Which artery mainly forms the deep palmar arch?",
         say=["The radial artery.", "It turns into the palm between the two heads of the first dorsal interosseous. The ulnar artery's deep branch completes the arch."]),
    dict(level=3, plate=AR, zoom=(1.9, .72, .88), pin=(.793, .908), hide=[], open=[],
         q="This artery runs to the thumb. Name it.", options=["Princeps pollicis artery", "Radial recurrent artery", "Superficial palmar branch", "Posterior interosseous artery"], a=0, label="Princeps pollicis artery",
         ask="Number twenty two. This artery runs to the thumb. Name it.",
         say=["The princeps pollicis artery.", "Princeps is Latin for first. It comes from the radial artery and splits into two branches along the thumb."]),
    dict(level=3, plate=AR, zoom=(1.8, .6, .68), pin=(.58, .655), hide=[], open=[],
         q="In the cubital fossa, the brachial artery divides into which two arteries?", options=["Radial and ulnar", "Radial and anterior interosseous", "Ulnar and posterior interosseous", "Profunda brachii and ulnar"], a=0, label="Brachial artery bifurcation",
         ask="Number twenty three. In the cubital fossa, the brachial artery divides into which two arteries?",
         say=["The radial and the ulnar arteries.", "The split happens at about the level of the neck of the radius. The brachial artery lies just inside the biceps tendon here."]),
    dict(level=3, plate=AR, zoom=(1.7, .62, .36), pin=(.616, .366), hide=[], open=[],
         q="This artery passes backward with the axillary nerve. Through which space?", options=["Quadrangular space", "Triangular space", "Cubital fossa", "Carpal tunnel"], a=0, label="Posterior circumflex humeral artery",
         ask="Number twenty four. Last one. This artery passes backward with the axillary nerve. Through which space?",
         say=["The quadrangular space.", "It's the posterior circumflex humeral artery. It winds around the surgical neck of the humerus and supplies the deltoid."]),
]
BOX = {"top": (.0, .09, 1.0, .49), "arm": (.08, .18, .88, .70), "hand": (.18, .74, .95, 1.0)}
def cp(k, x, y):
    a, b, c, d = BOX[k]
    return (round((x - a) / (c - a), 3), round((y - b) / (d - b), 3))
TOP = {"src": "plates/ar_top.png", "aspect": 1500 / 960}
ARM = {"src": "plates/ar_arm.png", "aspect": 1200 / 1248}
HAND = {"src": "plates/ar_hand.png", "aspect": 1155 / 624}
MNEMO = [
    dict(after=0, kicker="MEMORY TRICK · WHERE EACH NAME ENDS", title="RIB · TERES · FOSSA", plate=ARM, line="Three landmarks, three names",
         intro=["Quick memory trick. One long artery, three names. Rib, teres, fossa."],
         rows=[dict(tag="R", name="Subclavian ends", cue="R · at the 1st rib", pin=cp("arm", .405, .25), dir="r", off=[0, -40], say="R. The subclavian ends at the lateral border of the first rib. Then it is the axillary."),
               dict(tag="T", name="Axillary ends", cue="T · lower border of teres major", pin=cp("arm", .545, .35), dir="l", off=[-30, 0], say="T. The axillary ends at the lower border of teres major. Then it is the brachial."),
               dict(tag="F", name="Brachial ends", cue="F · cubital fossa: radial + ulnar", pin=cp("arm", .58, .65), dir="l", off=[0, 0], say="F. The brachial ends in the cubital fossa, where it divides into the radial and the ulnar.")],
         end=["Rib, teres, fossa. Three landmarks, three names."]),
    dict(after=1, kicker="MEMORY TRICK · NAME ALL 6", title="Screw The Lawyer", plate=TOP, line="Save A Patient · branches 1 + 2 + 3",
         intro=["Next memory trick. The six branches of the axillary artery. Screw the lawyer, save a patient."],
         rows=[dict(tag="S", name="Superior thoracic", cue="S · 1st part", pin=cp("top", .383, .287), dir="l", off=[0, -45], say="Screw. Superior thoracic. One branch from the first part."),
               dict(tag="T", name="Thoracoacromial", cue="T · 2nd part", pin=cp("top", .478, .259), dir="r", off=[0, -50], say="The. Thoracoacromial. The second part gives two."),
               dict(tag="L", name="Lateral thoracic", cue="L · 2nd part", pin=cp("top", .442, .356), dir="l", off=[0, 0], say="Lawyer. Lateral thoracic."),
               dict(tag="S", name="Subscapular", cue="S · 3rd part, the biggest", pin=cp("top", .483, .39), dir="l", off=[0, 55], say="Save. Subscapular. The third part gives three."),
               dict(tag="A", name="Anterior circumflex", cue="A · 3rd part", pin=cp("top", .582, .334), dir="r", off=[0, -5], say="A. Anterior circumflex humeral."),
               dict(tag="P", name="Posterior circumflex", cue="P · 3rd part, through the quadrangular space", pin=cp("top", .616, .366), dir="r", off=[-70, 55], say="Patient. Posterior circumflex humeral.")],
         end=["Screw the lawyer, save a patient. One, two, three branches."]),
    dict(after=2, kicker="MEMORY TRICK · NAME 4 BRANCHES", title="VIT-C", plate=TOP, line="Subclavian: Vertebral, Internal thoracic, Thyrocervical, Costocervical",
         intro=["Next memory trick. The main branches of the subclavian artery. Vitamin C."],
         rows=[dict(tag="V", name="Vertebral", cue="V · up to the brain", pin=cp("top", .184, .188), dir="r", off=[-20, -90], say="V. Vertebral artery."),
               dict(tag="I", name="Internal thoracic", cue="I · down behind the ribs", pin=cp("top", .204, .258), dir="r", off=[20, 60], say="I. Internal thoracic artery."),
               dict(tag="T", name="Thyrocervical trunk", cue="T · neck and shoulder", pin=cp("top", .257, .184), dir="r", off=[60, -30], say="T. Thyrocervical trunk."),
               dict(tag="C", name="Costocervical trunk", cue="C · deep neck, upper ribs", pin=cp("top", .341, .195), dir="r", off=[40, 35], say="C. Costocervical trunk.")],
         end=["Vitamin C. The dorsal scapular artery is sometimes a fifth, when it comes straight off the subclavian."]),
    dict(after=3, kicker="MEMORY TRICK · WHO MAKES WHICH ARCH", title="Ulna is Shallow, Radius is Deep", plate=HAND, line="Superficial arch = ulnar. Deep arch = radial.",
         intro=["Last memory trick. Two arches in the palm. Ulnar is shallow, radial is deep."],
         rows=[dict(tag="U", name="Superficial palmar arch", cue="mainly the ULNAR artery", pin=cp("hand", .507, .913), dir="r", off=[40, 70], say="One. The superficial palmar arch. It's mainly the ulnar artery."),
               dict(tag="R", name="Deep palmar arch", cue="mainly the RADIAL artery", pin=cp("hand", .669, .896), dir="r", off=[-40, -60], say="Two. The deep palmar arch. It's mainly the radial artery.")],
         end=["Ulnar is shallow. Radial is deep."]),
]
CTA_AFTER_LEVEL = 1
CTA = ["Quick break.", "Want these on one printable page? Grab the free PDF, ten anatomy cheat sheets.", "The link is in the description.", "Okay, level three."]
OUTRO = [
    "That's the quiz.",
    "Zero to eight, keep practising. Nine to fifteen, solid. Sixteen to twenty three, strong. Twenty four out of twenty four, you know the arteries of the arm better than most students.",
    "Tell me your score in the comments, and which artery got you.",
    "Next time: what happens in your body when you hold your breath.",
]
BANDS = [["0–8", "Keep practising"], ["9–15", "Solid"], ["16–23", "Strong"], ["24/24", "Artery pro"]]
HOOK = [("ONE ARTERY", "THREE NAMES", "artery"), ("WHERE DOES IT", "CHANGE NAME?", "name")]
NEXT = "What happens in your body when you hold your breath"
THUMB = dict(big="ONE ARTERY?", sub="ARM ARTERIES QUIZ", q=1, zoom=1.4, hl=3, bg="yellow")
INTRO_IMG = "plates/ar.png"
EXTRA_DICT = """subclavian S AH B K L EY V IY AH N
axillary AE K S AH L EH R IY
brachial B R EY K IY AH L
brachii B R EY K IY AY
profunda P R OW F AH N D AH
thoracoacromial TH AO R AH K OW AH K R OW M IY AH L
thoracic TH ER AE S IH K
subscapular S AH B S K AE P Y AH L ER
subscapularis S AH B S K AE P Y AH L EH R AH S
circumflex S ER K AH M F L EH K S
humeral HH Y UW M ER AH L
humerus HH Y UW M ER AH S
interosseous IH N T ER AA S IY AH S
palmar P AA L M ER
carpi K AA R P AY
radialis R EY D IY AE L AH S
ulnaris AH L N EH R AH S
princeps P R IH N S EH P S
pollicis P AA L AH S IH S
vertebral V ER T AH B R AH L
thyrocervical TH AY R OW S ER V AH K AH L
costocervical K AA S T OW S ER V AH K AH L
teres T EH R IY Z
pectoralis P EH K T ER AE L AH S
cubital K Y UW B AH T AH L
fossa F AA S AH
quadrangular K W AA D R AE NG G Y AH L ER
clavipectoral K L AE V AH P EH K T ER AH L
aponeurosis AE P AH N UH R OW S AH S
clavicle K L AE V AH K AH L
clavian K L EY V IY AH N
brachiocephalic B R EY K IY OW S AH F AE L IH K
brachioradialis B R EY K IY OW R EY D IY AE L AH S
anterior AE N T IH R IY ER
posterior P AA S T IH R IY ER
superficial S UW P ER F IH SH AH L
trunk T R AH NG K
ulnar AH L N ER
ulna AH L N AH
radius R EY D IY AH S
serratus S ER EY T AH S
latissimus L AH T IH S AH M AH S
dorsi D AO R S IY
collateral K AH L AE T ER AH L
recurrent R IH K ER AH N T
acromial AH K R OW M IY AH L
deltoid D EH L T OY D
carpal K AA R P AH L
dorsal D AO R S AH L
practising P R AE K T IH S IH NG
sternum S T ER N AH M
mammary M AE M ER IY
cartilages K AA R T AH L AH JH AH Z
costal K AA S T AH L
flexor F L EH K S ER
biceps B AY S EH P S
"""

# zoom fix: tall plates -> show much more of the plate, focus on the pin's height
for _q in Q:
    _s = 1.12 if _q["plate"] is AR else 1.0
    _q["zoom"] = (_s, 0.5, _q["pin"][1])

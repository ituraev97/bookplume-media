S=[
("Can you name all five openings of the middle cranial fossa?",0.15),
("Old Rotund Owls Spin Lazily.",0.8),
("O. Superior orbital fissure. Nerves to the eye.",0.12),
("R. Rotundum. The maxillary nerve.",0.12),
("O. Ovale. The mandibular nerve.",0.12),
("S. Spinosum. The middle meningeal artery.",0.12),
("L. Lacerum. Cartilage-filled. The greater petrosal nerve enters it.",0.3),
("Quick test. Which opening carries the middle meningeal artery?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Spinosum.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words", len(S),"lines")

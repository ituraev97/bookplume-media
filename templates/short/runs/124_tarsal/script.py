S=[
("Can you name all seven tarsal bones?",0.15),
("Tiny Chinese Nurses Might Ingest Large Cookies.",0.3),
("T. Talus. The ankle bone.",0.12),
("C. Calcaneus. The heel.",0.12),
("N. Navicular. In front of the talus.",0.12),
("M. Medial cuneiform. The biggest cuneiform.",0.12),
("I. Intermediate cuneiform. The smallest.",0.12),
("L. Lateral cuneiform. Beside the cuboid.",0.12),
("C. Cuboid. On the outer edge of the foot.",0.3),
("Quick test. Which tarsal bone is the largest?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Calcaneus.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

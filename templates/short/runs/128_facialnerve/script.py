S=[
("Can you name all five branches of the facial nerve?",0.15),
("To Zanzibar By Motor Car.",0.3),
("One letter for each branch.",0.25),
("T. Temporal. Raises your eyebrows.",0.12),
("Z. Zygomatic. Closes your eyes.",0.12),
("B. Buccal. Works your cheek.",0.12),
("M. Marginal mandibular. Moves your lower lip.",0.12),
("C. Cervical. Goes down your neck.",0.2),
("All five fan out across your face.",0.3),
("Quick test. Which branch goes down your neck?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Cervical.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

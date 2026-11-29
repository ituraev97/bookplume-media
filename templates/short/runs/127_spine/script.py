S=[
("Can you name all five regions of the spine?",0.15),
("Breakfast at seven. Lunch at twelve. Dinner at five.",0.3),
("C. Cervical. Seven bones in the neck.",0.12),
("T. Thoracic. Twelve, one for each pair of ribs.",0.12),
("L. Lumbar. Five in the lower back.",0.12),
("S. Sacrum. Five fused into one bone.",0.12),
("C. Coccyx. The tailbone, a few fused bones.",0.3),
("Quick test. Which region has the biggest movable vertebrae?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Lumbar.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

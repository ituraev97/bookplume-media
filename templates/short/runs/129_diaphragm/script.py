S=[
("Can you name all seven structures that pass through the diaphragm?",0.15),
("I eight. Ten Eggs. At twelve.",0.3),
("I. Eight. Vena cava, at T eight.",0.12),
("Same hole, the right phrenic nerve.",0.25),
("Ten. Eggs. The esophagus, at T ten.",0.12),
("Same hole, both vagus nerves.",0.25),
("At twelve. The aorta, at T twelve.",0.12),
("Same hole, the thoracic duct and azygos vein.",0.3),
("Quick test. Which hole sits highest?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("The vena cava hole, T eight.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

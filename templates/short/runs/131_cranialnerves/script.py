S=[
("Can you name all eight cranial nerves of the pons and medulla?",0.15),
("But My Brother Says Big Brains Matter More.",0.3),
("B. Trigeminal. Both.",0.12),
("M. Abducens. Motor.",0.12),
("B. Facial. Both.",0.12),
("S. Vestibulocochlear. Sensory.",0.12),
("B. Glossopharyngeal. Both.",0.12),
("B. Vagus. Both.",0.12),
("M. Accessory. Motor.",0.12),
("M. Hypoglossal. Motor.",0.3),
("Rule of four. Nuclei five to eight, pons. Nine to twelve, medulla.",0.3),
("Quick test. Which one is purely sensory?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Vestibulocochlear.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

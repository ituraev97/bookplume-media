S=[
("Can you name every intrinsic muscle in the sole of the foot?",0.15),
("Abs, flex, abs. Quad, lumb. Flex, add, flex. Four D A B, three P A D.",0.3),
("One. Abductor hallucis, flexor digitorum brevis, abductor digiti minimi.",0.12),
("Two. Quadratus plantae and the lumbricals.",0.12),
("Three. Flexor hallucis brevis, adductor hallucis, flexor digiti minimi.",0.12),
("Four. Four dorsal, three plantar interossei.",0.3),
("Quick test. Which layer holds the interossei?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Layer four. The interossei.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

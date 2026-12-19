S=[
("Can you name all five deep extensors of the forearm?",0.15),
("If it has a P, it's deep.",0.3),
("Supinator. Turns the palm up.",0.12),
("A P L. Abductor pollicis longus. Thumb out.",0.12),
("E P B. Extensor pollicis brevis. Short thumb extensor.",0.12),
("E P L. Extensor pollicis longus. Long thumb extensor.",0.12),
("E I P. Extensor indicis proprius. Index finger.",0.3),
("Quick test. Which one extends only the index finger?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Extensor indicis proprius.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

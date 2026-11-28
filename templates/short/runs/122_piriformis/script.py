S=[
("Can you name all seven structures below the piriformis?",0.15),
("PIN PINS.",0.8),
("P. Posterior cutaneous nerve of the thigh.",0.12),
("I. Inferior gluteal vessels and nerve.",0.12),
("N. Nerve to quadratus femoris.",0.12),
("P. Pudendal nerve.",0.12),
("I. Internal pudendal vessels.",0.12),
("N. Nerve to obturator internus.",0.12),
("S. Sciatic nerve.",0.3),
("Quick test. Which one is the biggest nerve in the body?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Sciatic nerve.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words", len(S),"lines")

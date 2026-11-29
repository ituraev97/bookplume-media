S=[
("Can you name all five parts of the brachial plexus?",0.15),
("Rugby Teams Drink Cold Beers.",0.3),
("R. Roots. Five of them, C five to T one.",0.12),
("T. Trunks. Three. Upper, middle, lower.",0.12),
("D. Divisions. Six. Three front, three back.",0.12),
("C. Cords. Three. Lateral, posterior, medial.",0.12),
("B. Branches. Five terminal nerves.",0.3),
("Quick test. Which part has six pieces?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Divisions.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

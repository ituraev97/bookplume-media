S=[
("Can you name all eight branches of the external carotid artery?",0.15),
("Some Anatomists Like Freaking Out Poor Medical Students.",0.3),
("S. Superior thyroid. The thyroid gland.",0.12),
("A. Ascending pharyngeal. The throat.",0.12),
("L. Lingual. The tongue.",0.12),
("F. Facial. The face.",0.12),
("O. Occipital. The back of the head.",0.12),
("P. Posterior auricular. Behind the ear.",0.12),
("M. Maxillary. The deep face.",0.12),
("S. Superficial temporal. The temple.",0.3),
("Quick test. Which branch supplies the tongue?",0.25),
("Three.",0.2),
("Two.",0.2),
("One.",0.3),
("Lingual.",0.3),
("Save this for your next anatomy exam.",0.3),
]
import re
print(sum(len(re.findall(r"[A-Za-z']+",s)) for s,_ in S),"words",len(S),"lines")

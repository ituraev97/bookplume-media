import json
chap=open("chapters.txt").read().strip()
TITLES={"A":"Muscles of Mastication Quiz: Only 1 of 4 Opens Your Jaw",
        "B":"5 Chewing Muscle Mix-Ups Every Anatomy Student Makes (Quiz)",
        "C":"Muscles of Mastication Explained: Can You Pass This Quiz?"}
for t in TITLES.values(): assert len(t)<=70,(t,len(t))
pdf="https://bookplume.com/pages/free-anatomy?utm_source=youtube&utm_medium=social&utm_campaign=muscles-of-mastication-quiz&utm_content=long"
assert "utm_source=" in pdf and "utm_campaign=" in pdf
desc=f"""Muscles of mastication quiz: 24 questions on the chewing muscles, the muscles of facial expression and the nerves that run them.
Three of the four chewing muscles close your jaw. Only one opens it. Can you name which?

Keep score — comment your result! 0–8: keep practising. 9–15: solid. 16–23: strong. 24/24: jaw pro. Which question got you?

Chapters:
{chap}

What you'll practise:
• All four muscles of mastication (masseter, temporalis, medial pterygoid, lateral pterygoid) are supplied by the mandibular nerve, V3. Trick: My Teeth Mash Lunch.
• Masseter, temporalis and medial pterygoid close the jaw; the lateral pterygoid helps open it (it pulls the mandible forward and down).
• The muscles of facial expression, including the buccinator and the platysma, are supplied by the facial nerve (VII), not V3.
• The facial nerve has five terminal branches in the parotid: temporal, zygomatic, buccal, marginal mandibular, cervical (Two Zebras Bit My Cousin). The platysma comes from the cervical branch, the buccinator from the buccal branch.
• Neck muscles: sternocleidomastoid and trapezius are supplied by the accessory nerve (XI).

Free PDF: 10 anatomy cheat sheets (printable, A4 + Letter) → {pdf}

Next video: what happens in your body when you hold your breath.

Sources:
https://teachmeanatomy.info/head/muscles/mastication/
https://teachmeanatomy.info/head/muscles/facial-expression/
https://teachmeanatomy.info/head/cranial-nerves/facial-nerve/

Educational content for anatomy study, not medical advice.

#anatomy #musclesofmastication #nursingstudent"""
assert len(desc)<5000
tags=["muscles of mastication","muscles of mastication quiz","muscles of mastication anatomy","chewing muscles","masseter temporalis pterygoid","lateral pterygoid","facial nerve branches","muscles of facial expression","anatomy quiz","nursing anatomy quiz","head and neck anatomy","mandibular nerve V3","buccinator","platysma","anatomy for nursing students","medical student anatomy"]
assert sum(len(t) for t in tags)<450
json.dump({"titles":TITLES,"description":desc,"tags":tags},open("pub.json","w"),indent=1,ensure_ascii=False)
open("description.txt","w").write(desc)
print(len(desc),len(tags),[len(t) for t in TITLES.values()])

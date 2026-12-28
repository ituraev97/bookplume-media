import json
chap=open("chapters.txt").read().strip()
TITLES={"A":"Your Sciatic Nerve Hides Under a Pear-Shaped Muscle: Glute Quiz",
        "B":"5 Gluteal Region Mix-Ups Every Anatomy Student Makes (Quiz)",
        "C":"Deep Hip Rotators Explained: Can You Name All 6?"}
for t in TITLES.values(): assert len(t)<=70,(t,len(t))
pdf="https://bookplume.com/pages/free-anatomy?utm_source=youtube&utm_medium=social&utm_campaign=gluteal-region-quiz&utm_content=long"
assert "utm_source=" in pdf and "utm_campaign=" in pdf
desc=f"""Gluteal region anatomy quiz: 24 questions on the glutei, the six deep hip rotators and the nerves that leave the pelvis above or below the piriformis.
Can you tell the superior gluteal nerve from the inferior one, and the obturator internus from the obturator externus? Test yourself.

Keep score — comment your result! 0–8: keep practising. 9–15: solid. 16–23: strong. 24/24: gluteal pro. Which question got you?

Chapters:
{chap}

What you'll practise:
• The piriformis is the landmark of the gluteal region: the superior gluteal nerve and vessels leave above it; everything else leaves below it.
• Six deep rotators, top to bottom: piriformis, gemellus superior, obturator internus, gemellus inferior, obturator externus, quadratus femoris. Trick: P-GO-GO-Q.
• Superior gluteal nerve (L4–S1): gluteus medius, gluteus minimus, tensor fasciae latae. Inferior gluteal nerve (L5–S2): gluteus maximus.
• Seven things leave below the piriformis. Trick: PIN PINS (posterior femoral cutaneous, inferior gluteal, nerve to obturator internus, pudendal, internal pudendal vessels, nerve to quadratus femoris, sciatic).
• The sciatic nerve (L4–S3) is the largest nerve in the body and divides into the tibial and common fibular nerves.
• The obturator externus is supplied by the obturator nerve, not by the sacral plexus. Medius and minimus keep the pelvis level on one leg.

Free PDF: 10 anatomy cheat sheets (printable, A4 + Letter) → {pdf}

Next video: what happens in your body when you laugh.

Sources:
https://teachmeanatomy.info/lower-limb/muscles/gluteal-region/
https://en.wikipedia.org/wiki/Greater_sciatic_foramen
https://doi.org/10.53347/rID-60938

Educational content for anatomy study, not medical advice.

#anatomy #gluteal #nursingstudent"""
assert len(desc)<5000
tags=["gluteal region","gluteal region anatomy","gluteal region quiz","anatomy quiz","piriformis muscle","sciatic nerve","superior gluteal nerve","inferior gluteal nerve","deep hip rotators","gluteus medius","gluteus maximus","obturator internus","nursing anatomy quiz","anatomy for nursing students","medical student anatomy","greater sciatic foramen"]
assert sum(len(t) for t in tags)<450
json.dump({"titles":TITLES,"description":desc,"tags":tags,"pdf":pdf},open("pub.json","w"),indent=1,ensure_ascii=False)
open("description.txt","w").write(desc)
print(len(desc),len(tags),[len(t) for t in TITLES.values()])

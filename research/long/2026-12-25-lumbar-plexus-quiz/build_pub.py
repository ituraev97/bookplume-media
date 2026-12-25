import json
chap=open("chapters.txt").read().strip()
TITLES={"A":"Your Thigh Nerves Hide Inside One Muscle: Lumbar Plexus Quiz",
        "B":"5 Lumbar Plexus Mix-Ups Every Anatomy Student Makes (Quiz)",
        "C":"Lumbar Plexus Explained: Can You Name All 6 Nerves?"}
for t in TITLES.values(): assert len(t)<=70,(t,len(t))
pdf="https://bookplume.com/pages/free-anatomy?utm_source=youtube&utm_medium=social&utm_campaign=lumbar-plexus-quiz&utm_content=long"
assert "utm_source=" in pdf and "utm_campaign=" in pdf
desc=f"""Lumbar plexus quiz: 24 questions on the six nerves that hide inside the psoas major muscle and run your whole thigh.
Can you tell the femoral nerve from the obturator nerve, and the ilioinguinal from the iliohypogastric? Test yourself.

Keep score — comment your result! 0–8: keep practising. 9–15: solid. 16–23: strong. 24/24: plexus pro. Which nerve got you?

Chapters:
{chap}

What you'll practise:
• The lumbar plexus is formed by the front branches of L1–L4 (with a twig from T12) inside the psoas major.
• Six branches: iliohypogastric, ilioinguinal, genitofemoral, lateral femoral cutaneous, femoral, obturator. Trick: I Invited Grandma, Lily, Fred, Olivia.
• Roots follow a number pattern: 1, 1, 1–2, 2–3, 2–3–4, 2–3–4.
• Femoral nerve (L2–L4): iliacus, pectineus, sartorius and the quadriceps; its skin branch is the saphenous nerve. Obturator nerve (L2–L4): the adductor group, gracilis and obturator externus.
• The lateral femoral cutaneous nerve (L2–L3) is purely sensory. The genital branch of the genitofemoral nerve supplies the cremaster.
• L4 and L5 form the lumbosacral trunk, the link to the sacral plexus.

Free PDF: 10 anatomy cheat sheets (printable, A4 + Letter) → {pdf}

Next video: what happens in your body when you cry.

Sources:
https://teachmeanatomy.info/lower-limb/nerves/lumbar-plexus/
https://www.ncbi.nlm.nih.gov/books/NBK545137/

Educational content for anatomy study, not medical advice.

#anatomy #lumbarplexus #nursingstudent"""
assert len(desc)<5000
tags=["lumbar plexus","lumbar plexus quiz","lumbar plexus anatomy","lumbar plexus branches","femoral nerve","obturator nerve","ilioinguinal nerve","iliohypogastric nerve","genitofemoral nerve","lateral femoral cutaneous nerve","psoas major","anatomy quiz","nursing anatomy quiz","nerves of the lower limb","anatomy for nursing students","medical student anatomy"]
assert sum(len(t) for t in tags)<450
json.dump({"titles":TITLES,"description":desc,"tags":tags,"pdf":pdf},open("pub.json","w"),indent=1,ensure_ascii=False)
open("description.txt","w").write(desc)
print(len(desc),len(tags),[len(t) for t in TITLES.values()])

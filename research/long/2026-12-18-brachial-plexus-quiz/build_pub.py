import json
chap=open("chapters.txt").read().strip()
TITLES={"A":"Your Arm Nerves Form a Letter M: Brachial Plexus Quiz",
        "B":"5 Brachial Plexus Mix-Ups Every Anatomy Student Makes (Quiz)",
        "C":"Brachial Plexus Explained: Can You Name All 24? (Quiz)"}
for t in TITLES.values(): assert len(t)<=70,(t,len(t))
pdf="https://bookplume.com/pages/free-anatomy?utm_source=youtube&utm_medium=social&utm_campaign=brachial-plexus-quiz&utm_content=long"
assert "utm_source=" in pdf and "utm_campaign=" in pdf
desc=f"""Brachial plexus anatomy quiz: 24 questions on the roots, trunks, divisions, cords and branches of the nerve network that runs every muscle in your arm and hand.
Seen from the front, three of its nerves form a letter M. Can you name every part?

Keep score — comment your result! 0–8: keep practising. 9–15: solid. 16–23: strong. 24/24: plexus pro. Which nerve got you?

Chapters:
{chap}

What you'll practise:
• 5 roots (C5–T1) → 3 trunks (upper C5+C6, middle C7, lower C8+T1) → 6 divisions → 3 cords (lateral, posterior, medial) → 5 terminal branches. Trick: Rugby Teams Drink Cold Beers.
• Terminal branches: musculocutaneous, axillary, radial, median, ulnar (MARMU).
• Lateral cord: lateral pectoral, lateral root of the median, musculocutaneous (L-L-M). Posterior cord: subscapulars, thoracodorsal, axillary, radial (STAR).
• Branches straight from the roots: dorsal scapular (C5) and long thoracic (C5–C7). From the upper trunk: suprascapular.
• The divisions pass behind the clavicle; the cords are named for the axillary artery.

Free PDF: 10 anatomy cheat sheets (printable, A4 + Letter) → {pdf}

Next video: what happens in your body when you yawn.

Sources:
https://teachmeanatomy.info/upper-limb/nerves/brachial-plexus/
https://radiopaedia.org/articles/brachial-plexus

Educational content for anatomy study, not medical advice.

#anatomy #brachialplexus #nursingstudent"""
assert len(desc)<5000
tags=["brachial plexus","brachial plexus anatomy","brachial plexus quiz","brachial plexus roots trunks divisions cords branches","brachial plexus mnemonic","anatomy quiz","nursing anatomy quiz","musculocutaneous nerve","axillary nerve","radial nerve","median nerve","ulnar nerve","long thoracic nerve","upper limb nerves","anatomy for nursing students","medical student anatomy"]
assert sum(len(t) for t in tags)<450
json.dump({"titles":TITLES,"description":desc,"tags":tags},open("pub.json","w"),indent=1,ensure_ascii=False)
open("description.txt","w").write(desc)
print(len(desc),len(tags))

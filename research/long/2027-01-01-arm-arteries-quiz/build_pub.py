import json
chap=open("chapters.txt").read().strip().replace("Memory trick: Screw The Lawyer","Memory trick: Screw The Lawyer, Save A Patient")
TITLES={"A":"One Artery, Three Names: Can You Name Every Arm Artery?",
        "B":"5 Arm Artery Mix-Ups Every Anatomy Student Makes (Quiz)",
        "C":"Arteries of the Upper Limb Explained: Can You Name All 24?"}
for t in TITLES.values(): assert len(t)<=70,(t,len(t))
pdf="https://bookplume.com/pages/free-anatomy?utm_source=youtube&utm_medium=social&utm_campaign=arm-arteries-quiz&utm_content=long"
assert "utm_source=" in pdf and "utm_campaign=" in pdf
desc=f"""Arteries of the arm quiz: can you name all 24 arteries of the upper limb, from the subclavian to the palmar arches?
It is one long vessel that carries three names on the way to the elbow. Where exactly does each name start and stop? Test yourself.

Keep score — comment your result! 0–8: keep practising. 9–15: solid. 16–23: strong. 24/24: artery pro. Which question got you?

Chapters:
{chap}

What you'll practise:
• One artery, three names: subclavian → axillary at the lateral border of the 1st rib, axillary → brachial at the lower border of teres major, brachial → radial + ulnar in the cubital fossa. Trick: RIB · TERES · FOSSA.
• Axillary artery branches by part (1-2-3): superior thoracic; thoracoacromial and lateral thoracic; subscapular, anterior and posterior circumflex humeral. Trick: Screw The Lawyer, Save A Patient.
• Subclavian branches: vertebral, internal thoracic, thyrocervical trunk, costocervical trunk. Trick: VIT-C.
• The brachial artery gives off the profunda brachii, then divides into the radial and ulnar arteries. The ulnar artery gives the common interosseous artery.
• Superficial palmar arch = mainly ulnar. Deep palmar arch = mainly radial. Trick: Ulna is shallow, radius is deep.

Free PDF: 10 anatomy cheat sheets (printable, A4 + Letter) → {pdf}

Next video: what happens in your body when you hold your breath.

Sources:
https://teachmeanatomy.info/upper-limb/vessels/arteries/
https://www.statpearls.com/point-of-care/18054
https://www.ncbi.nlm.nih.gov/books/NBK542225/

Educational content for anatomy study, not medical advice.

#anatomy #arteries #nursingstudent"""
assert len(desc)<5000
tags=["arm arteries","arteries of the arm","arteries of the upper limb","upper limb arteries","arm arteries quiz","anatomy quiz","axillary artery","brachial artery","radial artery","ulnar artery","subclavian artery","palmar arches","anatomy for nursing students","medical student anatomy","anatomy mnemonics","human anatomy quiz"]
assert 12<=len(tags)<=18 and sum(len(t) for t in tags)<450
json.dump({"titles":TITLES,"description":desc,"tags":tags,"pdf":pdf},open("pub.json","w"),indent=1,ensure_ascii=False)
open("description.txt","w").write(desc)
print(len(desc),len(tags),[len(t) for t in TITLES.values()])

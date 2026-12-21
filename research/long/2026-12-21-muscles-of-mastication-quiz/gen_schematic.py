import json
from playwright.sync_api import sync_playwright
BG="#EADFC2"; BONE="#F6EFD9"; BST="#8A7650"; MUS="#C5694F"; MUSD="#8E4330"; NERV="#F4C300"; OUT="#1F2A14"; SKIN="#F1D2B3"
def render(name, body):
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000"><rect width="1000" height="1000" fill="{BG}"/>{body}</svg>'
    open(name+".svg","w").write(svg)
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={"width":2000,"height":2000})
        pg.set_content(f'<body style="margin:0">{svg}</body>'); pg.screenshot(path=name+".png"); b.close()

# ---------- chewing muscles, side view, face to the left
s=""
s+=f'<path d="M330,440 C300,300 380,130 580,110 C790,95 930,220 920,400 C915,460 880,495 820,500 L700,500 L470,490 Z" fill="{BONE}" stroke="{BST}" stroke-width="6" stroke-linejoin="round"/>'
s+=f'<path d="M330,440 L215,455 C195,470 200,510 225,525 L235,572 L450,572 L475,495 Z" fill="{BONE}" stroke="{BST}" stroke-width="6" stroke-linejoin="round"/>'
s+=f'<rect x="222" y="566" width="225" height="32" rx="8" fill="#FFFFFF" stroke="{BST}" stroke-width="5"/>'
s+=f'<ellipse cx="300" cy="395" rx="52" ry="40" fill="{BG}" stroke="{BST}" stroke-width="5"/>'
# temporalis fan (behind the arch)
s+=f'<path id="temporalis" d="M505,545 L442,385 C430,255 560,150 700,160 C830,170 855,300 805,385 C770,435 660,462 575,475 Z" fill="#D9776A" stroke="{MUSD}" stroke-width="6" stroke-linejoin="round"/>'
for i in range(8):
    a=i/7
    s+=f'<path d="M505,545 Q{500+a*60},{330-a*40} {450+a*370},{250-abs(a-.5)*110+110}" fill="none" stroke="{MUSD}" stroke-width="3" opacity=".5"/>'
# zygomatic arch over it
s+=f'<path d="M345,470 C430,490 560,492 705,500" fill="none" stroke="{BST}" stroke-width="30" stroke-linecap="round"/><path d="M345,470 C430,490 560,492 705,500" fill="none" stroke="{BONE}" stroke-width="20" stroke-linecap="round"/>'
# mandible
s+=f'<path id="mand" d="M655,520 Q708,510 716,560 L724,765 Q722,850 645,862 L290,872 Q190,866 186,786 L198,666 L248,640 L440,656 L478,560 Q492,515 530,532 Q580,566 615,562 Z" fill="{BONE}" stroke="{BST}" stroke-width="6" stroke-linejoin="round"/>'
s+=f'<rect x="218" y="608" width="225" height="32" rx="8" fill="#FFFFFF" stroke="{BST}" stroke-width="5"/>'
# masseter (superficial)
s+=f'<path id="masseter" d="M418,498 L690,508 L712,775 C705,840 650,852 612,832 C520,790 470,690 438,590 Z" fill="#B5503A" fill-opacity=".92" stroke="{MUSD}" stroke-width="6" stroke-linejoin="round"/>'
for i in range(6):
    s+=f'<path d="M{450+i*45},{515+i*2} L{500+i*36},{790-abs(i-2)*8}" fill="none" stroke="#6E2B1E" stroke-width="3" opacity=".5"/>'
# lateral pterygoid (deep) ghost in the sigmoid notch
s+=f'<path id="lateral" d="M535,520 C575,512 625,508 668,522 C676,548 640,560 600,556 C565,552 540,545 535,520 Z" fill="#F4A340" stroke="{OUT}" stroke-width="5" stroke-dasharray="12 8"/>'
# medial pterygoid (deep) ghost on the inner angle
s+=f'<path id="medial" d="M560,600 C615,590 670,620 705,690 L712,790 C685,820 640,815 615,780 C585,730 565,660 560,600 Z" fill="#8FB56E" fill-opacity=".95" stroke="{OUT}" stroke-width="5" stroke-dasharray="12 8"/>'
render("chew", s)

# ---------- facial nerve, 5 branches, side view face to the left
s=""
s+=f'<path d="M570,105 C440,105 365,200 365,300 C365,345 345,372 312,412 C300,432 322,444 342,448 C332,472 337,500 352,520 C347,562 362,600 402,640 C440,700 480,760 520,810 L720,810 C780,700 830,600 840,450 C855,290 760,105 570,105 Z" fill="{SKIN}" stroke="{BST}" stroke-width="6" stroke-linejoin="round"/>'
# ear
s+=f'<ellipse cx="715" cy="430" rx="38" ry="75" fill="#E8BE98" stroke="{BST}" stroke-width="6"/>'
# jaw line hint
s+=f'<path d="M402,640 C470,700 560,730 690,640" fill="none" stroke="{BST}" stroke-width="4" opacity=".5"/>'
# eye, mouth
s+=f'<ellipse cx="420" cy="330" rx="34" ry="16" fill="#FFFFFF" stroke="{OUT}" stroke-width="5"/><circle cx="420" cy="330" r="9" fill="{OUT}"/>'
s+=f'<path d="M352,532 C375,542 398,542 420,532" fill="none" stroke="{OUT}" stroke-width="6" stroke-linecap="round"/>'
# parotid
s+=f'<ellipse cx="645" cy="505" rx="62" ry="74" fill="#D9A98A" stroke="{BST}" stroke-width="5"/>'
def nerve(id_, d, w=11, o=4):
    return (f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{w+2*o}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path id="{id_}" d="{d}" fill="none" stroke="{NERV}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
H=(690,520)  # exit point (stylomastoid foramen)
s+=nerve("trunk",f"M730,590 C720,560 705,540 {H[0]},{H[1]} L640,505",14)
s+=nerve("temporal","M640,505 C620,430 590,330 560,215",11)
s+=nerve("zygomatic","M640,505 C590,440 520,380 440,345",11)
s+=nerve("buccal","M640,505 C560,500 470,505 372,520",11)
s+=nerve("marginal","M640,505 C600,580 520,640 400,655",11)
s+=nerve("cervical","M640,505 C650,620 640,720 600,790",11)
s+=f'<circle cx="640" cy="505" r="17" fill="{NERV}" stroke="{OUT}" stroke-width="5"/>'
render("face", s)

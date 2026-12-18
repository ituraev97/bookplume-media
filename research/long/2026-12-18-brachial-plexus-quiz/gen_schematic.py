import json
from playwright.sync_api import sync_playwright
BG="#EADFC2"; BONE="#F6EFD9"; BST="#8A7650"; MUS="#C5694F"; MUSD="#8E4330"; NERV="#F4C300"; OUT="#1F2A14"; ART="#C0392B"
def nerve(id_, d, w=11, col=NERV, o=4):
    return (f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{w+2*o}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path id="{id_}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
def node(x,y,r=14): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{NERV}" stroke="{OUT}" stroke-width="5"/>'
s = f'<rect width="1000" height="1000" fill="{BG}"/>'
# vertebrae column (C5..T1) left
for i,y in enumerate([135,245,385,525,635]):
    h = 72 if i in (0,1) else 76
    s += f'<rect x="22" y="{y}" width="92" height="{h}" rx="14" fill="{BONE}" stroke="{BST}" stroke-width="4"/>'
# artery (axillary) as context? skip. Clavicle band (divisions pass behind it)
# --- posterior-cord branches first (drawn under)
P=(740,450)
body=""
body += nerve("axillary", f"M{P[0]},{P[1]} C820,450 870,260 960,235", 11)
body += nerve("radial",   f"M{P[0]},{P[1]} C840,440 890,380 960,380", 13)
# collateral stubs
body += nerve("dorsal_scap","M200,170 C240,115 280,80 330,62",8)
body += nerve("long_thor","M225,420 C190,600 175,760 200,880",8)
body += nerve("suprascap","M340,225 C370,150 400,100 440,62",8)
body += nerve("thoracodorsal",f"M{P[0]-6},{P[1]+10} C700,520 690,580 650,640",8)
body += nerve("sub_up",f"M{P[0]-4},{P[1]-8} C720,400 700,350 660,320",8)
body += nerve("sub_low",f"M{P[0]-4},{P[1]+2} C700,470 680,500 640,540",8)
body += nerve("lat_pect","M740,250 C720,200 700,160 670,120",8)
body += nerve("med_pect","M740,650 C720,720 700,780 660,830",8)
body += nerve("med_cut_arm","M744,656 C750,740 770,820 790,900",8)
body += nerve("med_cut_fore","M750,664 C800,740 850,810 900,870",8)
s += body
# roots and trunks
s += nerve("root_c5","M114,170 C170,170 215,170 250,170",11)
s += nerve("root_c6","M114,281 C170,281 215,281 250,281",11)
s += nerve("root_c7","M114,423 C170,423 215,423 250,423",11)
s += nerve("root_c8","M114,563 C170,563 215,563 250,563",11)
s += nerve("root_t1","M114,673 C170,673 215,673 250,673",11)
s += nerve("trunk_up","M250,170 C290,170 300,225 320,225 L360,225 M250,281 C290,281 300,225 320,225",15)
s += nerve("trunk_mid","M250,423 L360,423",15)
s += nerve("trunk_low","M250,563 C290,563 300,615 320,615 L360,615 M250,673 C290,673 300,615 320,615",15)
# divisions
s += nerve("div_ua","M360,225 C430,225 450,175 545,175",11)
s += nerve("div_up","M360,225 C430,225 450,285 545,285",11)
s += nerve("div_ma","M360,423 C430,423 450,385 545,385",11)
s += nerve("div_mp","M360,423 C430,423 450,462 545,462",11)
s += nerve("div_la","M360,615 C430,615 450,575 545,575",11)
s += nerve("div_lp","M360,615 C430,615 450,665 545,665",11)
# clavicle bar (over the nerves, semi-transparent so they pass behind)
s += f'<rect x="552" y="90" width="46" height="700" rx="26" fill="{BONE}" fill-opacity=".82" stroke="{BST}" stroke-width="5" id="clavicle"/>'
# cords
L=(740,250); M=(740,650)
s += nerve("cord_lat",f"M598,175 C660,175 680,250 {L[0]},{L[1]} M598,385 C660,385 680,300 {L[0]},{L[1]}",15)
s += nerve("cord_post",f"M598,285 C660,285 690,450 {P[0]},{P[1]} M598,462 L{P[0]},{P[1]} M598,665 C670,665 690,470 {P[0]},{P[1]}",15)
s += nerve("cord_med",f"M598,575 C670,575 690,650 {M[0]},{M[1]}",15)
# terminal branches on top
s += nerve("musculocut",f"M{L[0]},{L[1]} C810,250 870,130 960,125",13)
s += nerve("lat_root",f"M{L[0]},{L[1]} C800,270 830,430 860,510",11)
s += nerve("med_root",f"M{M[0]},{M[1]} C790,640 830,570 860,510",11)
s += nerve("median","M860,510 C900,520 930,520 960,520",13)
s += nerve("ulnar",f"M{M[0]},{M[1]} C820,650 900,700 960,720",13)
for (x,y) in [(250,170),(250,281),(250,423),(250,563),(250,673),(360,225),(360,423),(360,615),L,P,M,(860,510)]: s += node(x,y)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000">{s}</svg>'
open("bp.svg","w").write(svg)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":2000,"height":2000})
    pg.set_content(f'<body style="margin:0">{svg}</body>'); pg.screenshot(path="bp.png")
    pts=pg.evaluate("""()=>{const o={};document.querySelectorAll('path[id]').forEach(p=>{const L=p.getTotalLength();o[p.id]=[0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9].map(f=>{const q=p.getPointAtLength(L*f);return [Math.round(q.x),Math.round(q.y)]})});return o}""")
    b.close()
json.dump(pts,open("pts.json","w"))

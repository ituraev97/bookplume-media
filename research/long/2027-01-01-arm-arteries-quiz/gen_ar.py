import json
from playwright.sync_api import sync_playwright
BG="#EADFC2"; BONE="#F6EFD9"; BST="#8A7650"; MUS="#C5694F"; ART="#D7263D"; OUT="#1F2A14"
def art(id_, d, w=12, col=ART, o=4, dash=None):
    da = f' stroke-dasharray="{dash}"' if dash else ''
    return (f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{w+2*o}" stroke-linecap="round" stroke-linejoin="round"{da}/>'
            f'<path id="{id_}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"{da}/>')
def poly(pts,fill,stroke,sw=5,op=1): return f'<polygon points="{pts}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>'
def T(x,y,t,sz=24,col=BST,rot=0,anchor="middle"):
    return f'<text x="{x}" y="{y}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="{sz}" fill="{col}" text-anchor="{anchor}" transform="rotate({rot} {x} {y})" letter-spacing="1">{t}</text>'
s=f'<rect width="1000" height="1600" fill="{BG}"/>'
# bones
s+=f'<path d="M70,190 C250,130 420,150 575,275" fill="none" stroke="{BST}" stroke-width="40" stroke-linecap="round"/><path d="M70,190 C250,130 420,150 575,275" fill="none" stroke="{BONE}" stroke-width="31" stroke-linecap="round"/>'
s+=f'<path d="M80,530 C110,400 240,350 400,400" fill="none" stroke="{BST}" stroke-width="40" stroke-linecap="round"/><path d="M80,530 C110,400 240,350 400,400" fill="none" stroke="{BONE}" stroke-width="31" stroke-linecap="round"/>'
s+=f'<circle cx="615" cy="470" r="62" fill="{BONE}" stroke="{BST}" stroke-width="5"/>'
s+=poly("588,500 648,500 642,1030 592,1030",BONE,BST)
s+=poly("560,1020 700,1020 712,1085 548,1085",BONE,BST)
s+=poly("632,1085 692,1085 724,1385 652,1385",BONE,BST)   # radius (lateral = right)
s+=poly("498,1085 562,1085 548,1385 496,1385",BONE,BST)   # ulna (medial = left)
s+=f'<rect x="486" y="1385" width="250" height="60" rx="22" fill="{BONE}" stroke="{BST}" stroke-width="5"/>'
for x in (520,585,640,695):
    s+=f'<rect x="{x-14}" y="1445" width="28" height="90" rx="12" fill="{BONE}" stroke="{BST}" stroke-width="4"/>'
s+=f'<path d="M740,1400 C790,1420 830,1460 855,1530" fill="none" stroke="{BST}" stroke-width="34" stroke-linecap="round"/><path d="M740,1400 C790,1420 830,1460 855,1530" fill="none" stroke="{BONE}" stroke-width="26" stroke-linecap="round"/>'
# arteries
s+=art("subclavian","M140,390 C200,315 330,330 405,400",16)
s+=art("vertebral","M190,352 C184,320 182,290 186,250",7)
s+=art("thyrocervical","M245,334 C250,300 262,280 284,262",7)
s+=art("costocervical","M310,344 C330,318 352,300 382,296",7)
s+=art("internal_thoracic","M215,346 C205,390 200,430 205,480",7)
s+=art("axillary","M405,400 C450,430 500,470 545,560",14)
s+=art("sup_thoracic","M425,418 C400,440 372,470 345,505",6)
s+=art("thoracoacromial","M470,456 C470,425 480,400 505,380",6)
s+=art("lateral_thoracic","M490,486 C460,530 430,590 405,660",6)
s+=art("subscapular","M528,534 C500,580 470,640 455,720",8)
s+=art("ant_circumflex","M540,552 C570,530 600,530 625,545",5)
s+=art("post_circumflex","M542,556 C580,590 650,600 690,560",6,dash="14 8")
s+=art("brachial","M545,560 C560,700 575,900 580,1040",14)
s+=art("profunda","M552,610 C610,630 665,660 684,740",8,dash="14 8")
s+=art("sup_ulnar_coll","M566,800 C546,860 528,950 528,1040",6)
s+=art("radial","M580,1040 C625,1150 680,1270 698,1395",12)
s+=art("ulnar","M580,1040 C560,1110 520,1220 504,1395",12)
s+=art("common_interosseous","M566,1086 C592,1150 600,1250 605,1352",7,dash="12 7")
s+=art("radial_recurrent","M604,1088 C630,1070 660,1052 690,1040",6)
s+=art("sup_arch","M504,1395 C480,1480 550,1515 625,1500 C695,1492 722,1455 718,1418",12)
s+=art("sup_palmar_br","M698,1395 C712,1405 716,1412 718,1418",8)
s+=art("deep_arch","M698,1400 C690,1445 600,1458 540,1448 C524,1440 510,1425 508,1410",9,dash="14 7")
s+=art("princeps","M712,1412 C780,1432 822,1470 852,1520",7)
for i,x in enumerate((540,600,655,705)):
    s+=art(f"dig{i}",f"M{x},{1498 if i else 1488} L{x},1560",5)
# muscle pectoralis minor over axillary (semi-transparent)
s+=poly("230,590 270,535 480,420 500,470",MUS,OUT,4,.55)
# landmark labels (not answers)
s+=T(300,148,"CLAVICLE",24,rot=-3)
s+=T(160,470,"1ST RIB",22,rot=-20)
s+=T(330,565,"PECTORALIS MINOR",20,col="#FFFFFF",rot=-28)
s+=T(690,760,"HUMERUS",26,rot=90)
s+=T(765,1230,"RADIUS",24,rot=90)
s+=T(462,1230,"ULNA",24,rot=-90)
s+=T(610,1415,"CARPALS",20)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1600" width="1500" height="2400">{s}</svg>'
open("ar.svg","w").write(svg)
with sync_playwright() as p:
    bw=p.chromium.launch(); pg=bw.new_page(viewport={"width":1500,"height":2400})
    pg.set_content(f'<body style="margin:0">{svg}</body>'); pg.screenshot(path="plates/ar.png")
    pts=pg.evaluate("""()=>{const o={};document.querySelectorAll('path[id]').forEach(p=>{const L=p.getTotalLength();o[p.id]=[0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9].map(f=>{const q=p.getPointAtLength(L*f);return [+(q.x/1000).toFixed(3),+(q.y/1600).toFixed(3)]})});return o}""")
    bw.close()
json.dump(pts,open("pts.json","w"))
print({k:v[4] for k,v in pts.items()})

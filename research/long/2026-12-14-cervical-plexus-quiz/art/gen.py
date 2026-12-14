import json, sys
from playwright.sync_api import sync_playwright
BG="#EADFC2"; BONE="#F6EFD9"; BST="#8A7650"; MUS="#C5694F"; MUSD="#8E4330"; NERV="#F4C300"; OUT="#1F2A14"; SKIN="#E9B9A0"; HYP="#F08A24"
def nerve(id_, d, w=11, col=NERV, o=4):
    return (f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{w+2*o}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path id="{id_}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
def vert(x,y,w,h,r=14,extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{BONE}" stroke="{BST}" stroke-width="4" {extra}/>'
def node(x,y): return f'<circle cx="{x}" cy="{y}" r="15" fill="{NERV}" stroke="{OUT}" stroke-width="5"/>'
def fibers(x,y,w,h,ang=0,n=9,col=MUSD):
    s=""
    for i in range(1,n):
        xx=x+w*i/n; s+=f'<line x1="{xx}" y1="{y+10}" x2="{xx}" y2="{y+h-10}" stroke="{col}" stroke-width="2.5" opacity=".45"/>'
    return s
# ---------------- S1 sensory ----------------
s1 = f'<rect width="1000" height="1000" fill="{BG}"/>'
# skull base + vertebrae
s1 += f'<path d="M0,0 L190,0 L170,48 L110,62 L0,40 Z" fill="{BONE}" stroke="{BST}" stroke-width="4"/>'
for i,(y,h) in enumerate([(88,64),(168,72),(258,72),(348,72),(438,72)]):
    s1 += vert(30,y,100,h)
roots = {"c1":120,"c2":205,"c3":295,"c4":385}
for k,y in roots.items():
    s1 += nerve("root_"+k, f"M130,{y} L250,{y}", 11)
# loops
s1 += nerve("loop12","M250,120 Q312,162 250,205",9)+nerve("loop23","M250,205 Q312,250 250,295",9)+nerve("loop34","M250,295 Q312,340 250,385",9)
for k,y in roots.items(): s1 += node(250,y)
# destinations
s1 += f'<path d="M770,120 Q830,-10 980,30 L980,120 Z" fill="#D8C29C" stroke="{BST}" stroke-width="4"/>'
for i in range(7): s1 += f'<path d="M{800+i*24},{108-i*4} q 8,-40 {30+i*6},-52" fill="none" stroke="#9A8460" stroke-width="3" opacity=".6"/>'
s1 += f'<ellipse cx="900" cy="205" rx="34" ry="52" fill="{SKIN}" stroke="{BST}" stroke-width="4"/><path d="M890,170 q-22,28 4,62 q20,-6 20,-30 q-6,-18 -24,-32z" fill="none" stroke="#B9806A" stroke-width="5"/>'
s1 += f'<rect x="800" y="278" width="170" height="70" rx="30" fill="{SKIN}" stroke="{BST}" stroke-width="4"/>'
s1 += f'<rect x="800" y="395" width="170" height="260" rx="40" fill="{SKIN}" stroke="{BST}" stroke-width="4"/><path d="M806,470 Q880,430 966,500" fill="none" stroke="{BST}" stroke-width="16" stroke-linecap="round" opacity=".55"/>'
# nerves
s1 += nerve("lesser","M250,205 C420,205 560,165 650,125 S790,82 860,68",11)
s1 += nerve("great","M282,250 C440,250 600,232 700,205 S800,198 850,198",13)
s1 += nerve("trans","M250,295 C450,300 640,312 800,312",11)
s1 += nerve("supra_trunk","M282,340 C440,362 560,385 640,430",13)
s1 += nerve("supra_m","M640,430 C700,425 760,425 800,432",9)+nerve("supra_i","M640,430 C700,470 760,515 800,520",9)+nerve("supra_l","M640,430 C690,520 740,600 800,612",9)
# SCM band over the roots (nerves emerge from its posterior border)
bx = lambda y: 380+0.09*y
s1 += f'<polygon points="{bx(0)},0 {bx(0)+105},0 {bx(1000)+105},1000 {bx(1000)},1000" fill="{MUS}" stroke="{MUSD}" stroke-width="5" opacity="1" id="scm"/>'
for i in range(1,8):
    o=i*105/8; s1 += f'<line x1="{bx(0)+o}" y1="0" x2="{bx(1000)+o}" y2="1000" stroke="{MUSD}" stroke-width="3" opacity=".4"/>'
# re-draw first visible segments emerging at band edge for readability (nerves are drawn above band? no: keep under)
svg1 = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000">{s1}</svg>'
# ---------------- S2 motor ----------------
s2 = f'<rect width="1000" height="1000" fill="{BG}"/>'
for y,h in [(50,56),(116,66),(190,66),(266,66),(342,66),(418,66)]:
    s2 += vert(860,y,110,h)
s2 += f'<path d="M1000,0 L760,0 L720,30 L790,40 L1000,36 Z" fill="{BONE}" stroke="{BST}" stroke-width="4"/>'
nodes = {"c1":78,"c2":148,"c3":222,"c4":298,"c5":372}
for k,y in nodes.items(): s2 += nerve("root_"+k, f"M860,{y} L790,{y}", 11)
# tongue + muscle bars
s2 += f'<ellipse cx="85" cy="205" rx="95" ry="58" fill="#E39A98" stroke="{BST}" stroke-width="4"/><line x1="10" y1="205" x2="150" y2="205" stroke="#B66" stroke-width="4" opacity=".6"/>'
def bar(id_,x,y,w,h,rot=0):
    return f'<g transform="rotate({rot} {x+w/2} {y+h/2})" id="{id_}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="{MUS}" stroke="{MUSD}" stroke-width="5"/>{fibers(x,y,w,h,0,8)}</g>'
s2 += bar("geniohyoid",150,108,120,36,-6)+bar("thyrohyoid",120,262,130,36,8)
s2 += bar("sternohyoid",170,520,150,36,0)+bar("omohyoid",170,584,150,36,0)+bar("sternothyroid",170,648,150,36,0)
# diaphragm + scalenus (behind trunk)
s2 += f'<path d="M300,1000 Q650,770 1000,1000 Z" fill="{MUS}" stroke="{MUSD}" stroke-width="5"/><path d="M520,990 Q650,860 780,990 Z" fill="#EBC9A8" stroke="{MUSD}" stroke-width="4"/>'
s2 += f'<rect x="618" y="378" width="120" height="366" rx="50" fill="{MUS}" stroke="{MUSD}" stroke-width="5" id="scalene"/>'
s2 += "".join(f'<line x1="{628+i*13}" y1="410" x2="{628+i*13}" y2="715" stroke="{MUSD}" stroke-width="2.5" opacity=".4"/>' for i in range(1,9))
# loops among nodes
s2 += nerve("loop12","M790,78 Q745,113 790,148",9)+nerve("loop23","M790,148 Q745,185 790,222",9)
# hypoglossal + C1 hitchhiking
HYPD="M730,12 C650,60 570,118 450,150 S250,200 130,205"
s2 += nerve("hypo",HYPD,16,HYP)
s2 += nerve("c1_ride","M790,78 C760,68 745,40 733,26 C 650,75 580,130 455,163 S 300,205 270,205",7)
s2 += nerve("to_genio","M285,190 C 265,168 248,152 235,146",8)+nerve("to_thyro","M345,185 C 305,205 270,232 238,268",8)
s2 += nerve("sup_root","M520,128 C 492,200 488,330 505,445",10)
s2 += nerve("inf_root","M753,185 C 690,260 600,380 525,450",10)
s2 += nerve("ansa","M505,445 Q515,490 525,450",10)
for k,d in {"to_sh":"M515,478 C450,490 400,520 330,538","to_oh":"M515,478 C450,525 400,585 330,602","to_st":"M515,478 C450,565 400,635 330,666"}.items(): s2 += nerve(k,d,8)
# phrenic roots
s2 += nerve("ph_c3","M790,222 C720,260 700,330 690,400",10)+nerve("ph_c4","M790,298 C740,320 705,360 690,400",10)+nerve("ph_c5","M790,372 C750,385 710,395 690,400",10)
s2 += nerve("phrenic","M690,400 C685,500 682,600 672,700 C 665,770 660,810 652,852",13)
# brachial bundle
for i,(dx) in enumerate([0,16,32]):
    s2 += nerve(f"bp{i}",f"M800,{385+i*8} C {850+dx},{440} {890+dx},{540} {930+dx*0.6},{660+i*15}",9)
for k,y in nodes.items(): s2 += node(790,y)
svg2 = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000">{s2}</svg>'
open("s1.svg","w").write(svg1); open("s2.svg","w").write(svg2)
pts={}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":2000,"height":2000})
    for name,svg in (("s1",svg1),("s2",svg2)):
        pg.set_content(f'<body style="margin:0">{svg}</body>'); pg.screenshot(path=f"{name}.png")
        pts[name]=pg.evaluate("""()=>{const o={};document.querySelectorAll('path[id]').forEach(p=>{const L=p.getTotalLength();o[p.id]=[0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9].map(f=>{const q=p.getPointAtLength(L*f);return [Math.round(q.x),Math.round(q.y)]})});return o}""")
    b.close()
json.dump(pts,open("pts.json","w"))
print(json.dumps(pts)[:1500])

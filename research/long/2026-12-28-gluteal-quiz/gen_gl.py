import json
from playwright.sync_api import sync_playwright
BG="#EADFC2"; BONE="#F6EFD9"; BST="#8A7650"; MUS="#C5694F"; NERV="#F4C300"; OUT="#1F2A14"
def nerve(id_, d, w=11, col=NERV, o=4):
    return (f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{w+2*o}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path id="{id_}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
def node(x,y,r=11): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{NERV}" stroke="{OUT}" stroke-width="5"/>'
def poly(pts,fill,stroke,sw=5,op=1): return f'<polygon points="{pts}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>'
s=f'<rect width="1000" height="1000" fill="{BG}"/>'
# bones (back view): ilium, sacrum, ischium+tuberosity, femur + greater trochanter
s+=poly("300,40 560,30 760,120 800,260 640,300 430,300 330,330",BONE,BST)        # ilium wing
s+=poly("130,60 330,40 360,330 300,470 215,470 150,300",BONE,BST)               # sacrum
s+=f'<path d="M300,470 L360,620 L430,700 L330,700 L260,610 Z" fill="{BONE}" stroke="{BST}" stroke-width="5"/>'   # ischium
s+=f'<ellipse cx="330" cy="690" rx="62" ry="38" fill="{BONE}" stroke="{BST}" stroke-width="5"/>'               # ischial tuberosity
s+=f'<path d="M700,400 L820,400 L840,520 L820,980 L700,980 L690,540 Z" fill="{BONE}" stroke="{BST}" stroke-width="5"/>'  # femur
s+=f'<ellipse cx="770" cy="440" rx="85" ry="60" fill="{BONE}" stroke="{BST}" stroke-width="5"/>'               # greater trochanter
# muscles: piriformis band + deep rotator stack
for (y0,y1,op) in [(466,496,.78),(500,544,.9),(548,578,.78),(588,656,.85)]:
    s+=poly(f"430,{y0} 780,{y0-8} 790,{y1-8} 440,{y1}",MUS,OUT,4,op)
# nerves (they emerge from UNDER the piriformis band, which is drawn on top)
s+=nerve("sup_gluteal","M345,385 C350,330 450,288 580,290 C690,292 770,300 905,235",11)
s+=nerve("sup_gluteal_b","M690,293 C780,310 850,305 905,305",8)
s+=nerve("sciatic","M385,420 C430,520 470,600 520,700 L540,860",24)
s+=nerve("tibial","M540,860 L505,975",15)
s+=nerve("fibular","M540,860 L610,975",15)
s+=nerve("inf_gluteal","M342,415 C320,450 270,505 205,555",10)
s+=nerve("pfcn","M366,420 C395,560 430,700 470,905",8)
s+=nerve("n_oi","M402,420 C440,490 490,520 560,522",8)
s+=nerve("n_qf","M414,420 C450,570 560,625 640,622",8)
s+=nerve("pudendal","M354,420 C380,520 372,600 338,650",8)
s+=poly("250,350 760,395 800,455 260,435",MUS,OUT,5,1)

def T(x,y,t,sz=24,col="#FFFFFF",rot=0,anchor="middle"):
    return f'<text x="{x}" y="{y}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="{sz}" fill="{col}" text-anchor="{anchor}" transform="rotate({rot} {x} {y})" letter-spacing="2">{t}</text>'
s+=T(560,392,"PIRIFORMIS",30,rot=5)
s+=T(772,487,"GEMELLUS SUP.",19,rot=-1.3,anchor="end")
s+=T(772,529,"OBTURATOR INT.",22,rot=-1.3,anchor="end")
s+=T(772,567,"GEMELLUS INF.",19,rot=-1.3,anchor="end")
s+=T(772,640,"QUADRATUS FEMORIS",22,rot=-1.3,anchor="end")
s+=T(235,200,"SACRUM",26,col="#8A7650",rot=-8)
s+=T(520,150,"ILIUM",30,col="#8A7650")
s+=T(250,755,"ISCHIAL TUBEROSITY",17,col="#8A7650",anchor="middle")
s+=T(770,350,"GREATER",16,col="#8A7650");s+=T(770,370,"TROCHANTER",16,col="#8A7650")
s+=T(760,720,"FEMUR",30,col="#8A7650")
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000">{s}</svg>'
open("gl.svg","w").write(svg)
with sync_playwright() as p:
    bw=p.chromium.launch(); pg=bw.new_page(viewport={"width":2000,"height":2000})
    pg.set_content(f'<body style="margin:0">{svg}</body>'); pg.screenshot(path="gl.png")
    pts=pg.evaluate("""()=>{const o={};document.querySelectorAll('path[id]').forEach(p=>{const L=p.getTotalLength();o[p.id]=[0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9].map(f=>{const q=p.getPointAtLength(L*f);return [Math.round(q.x),Math.round(q.y)]})});return o}""")
    bw.close()
json.dump(pts,open("pts.json","w"))
print(json.dumps(pts))

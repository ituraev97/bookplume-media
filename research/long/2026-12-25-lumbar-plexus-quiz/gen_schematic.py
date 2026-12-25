import json
from playwright.sync_api import sync_playwright
BG="#EADFC2"; BONE="#F6EFD9"; BST="#8A7650"; MUS="#C5694F"; NERV="#F4C300"; OUT="#1F2A14"
def nerve(id_, d, w=11, col=NERV, o=4):
    return (f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{w+2*o}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path id="{id_}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
def node(x,y,r=13): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{NERV}" stroke="{OUT}" stroke-width="5"/>'
s=f'<rect width="1000" height="1000" fill="{BG}"/>'
# psoas major band behind the plexus
s+=f'<path d="M150,70 L470,40 L540,960 L150,960 Z" fill="{MUS}" fill-opacity=".28" stroke="{MUS}" stroke-opacity=".6" stroke-width="5" stroke-dasharray="14 10"/>'
for y in [110,220,330,440,550,660]:
    s+=f'<rect x="22" y="{y-40}" width="92" height="80" rx="14" fill="{BONE}" stroke="{BST}" stroke-width="4"/>'
R={"t12":110,"l1":220,"l2":330,"l3":440,"l4":550,"l5":660}
for k,y in R.items(): s+=nerve("root_"+k,f"M114,{y} L300,{y}",11)
b=""
b+=nerve("t12_link","M300,110 C330,110 330,170 300,220",8)
b+=nerve("iliohypogastric","M300,220 C430,205 640,130 900,105",10)
b+=nerve("ilioinguinal","M300,220 C440,230 660,200 900,180",10)
b+=nerve("genitofemoral","M300,330 C460,300 700,250 900,255",10)
b+=nerve("genito_l1","M300,220 C340,250 340,300 300,330",7)
b+=nerve("lfc_a","M300,330 C520,365 700,350 900,340",9)
b+=nerve("lfc_b","M300,440 C480,410 700,360 900,340",9)
b+=nerve("fem_a","M300,330 C540,430 740,450 900,450",13)
b+=nerve("fem_b","M300,440 C560,455 740,455 900,450",13)
b+=nerve("fem_c","M300,550 C560,500 740,460 900,450",13)
b+=nerve("obt_a","M300,330 C400,520 700,570 900,570",10)
b+=nerve("obt_b","M300,440 C520,540 720,572 900,570",10)
b+=nerve("obt_c","M300,550 C520,585 720,575 900,570",10)
b+=nerve("accobt","M300,495 C520,630 700,665 900,665",6)
b+=nerve("lsd","M300,550 C330,640 350,700 390,750",9)
b+=nerve("lst","M390,750 C440,830 500,900 560,950",16)
s+=b
s+=nerve("l5_to_trunk","M114,660 C250,660 330,720 390,750",11)
for (x,y) in [(300,110),(300,220),(300,330),(300,440),(300,550),(390,750)]: s+=node(x,y)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000">{s}</svg>'
open("lp.svg","w").write(svg)
with sync_playwright() as p:
    bw=p.chromium.launch(); pg=bw.new_page(viewport={"width":2000,"height":2000})
    pg.set_content(f'<body style="margin:0">{svg}</body>'); pg.screenshot(path="lp.png")
    pts=pg.evaluate("""()=>{const o={};document.querySelectorAll('path[id]').forEach(p=>{const L=p.getTotalLength();o[p.id]=[0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9].map(f=>{const q=p.getPointAtLength(L*f);return [Math.round(q.x),Math.round(q.y)]})});return o}""")
    bw.close()
json.dump(pts,open("pts.json","w"))

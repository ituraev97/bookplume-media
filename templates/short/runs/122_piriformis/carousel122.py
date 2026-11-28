import asyncio, base64
from playwright.async_api import async_playwright
F="/home/claude/work/vid/node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-%s-normal.woff2"
def b64(p): return base64.b64encode(open(p,'rb').read()).decode()
COL=dict(PC="#2F6B8F",IG="#C9483C",NQ="#8A6D12",PU="#7B4A9A",IP="#D9772B",NO="#5C7A2F",SC="#1F7A6D")
LET=dict(PC="P",IG="I",NQ="N",PU="P",IP="I",NO="N",SC="S")
ORDER=["PC","IG","NQ","PU","IP","NO","SC"]
CSS=f"""
@font-face{{font-family:J;font-weight:700;src:url(data:font/woff2;base64,{b64(F%'700')})}}
@font-face{{font-family:J;font-weight:800;src:url(data:font/woff2;base64,{b64(F%'800')})}}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1350px;background:#F7F6EC;font-family:J,sans-serif;color:#1F2A14;position:relative;overflow:hidden}}
.dots{{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(92,122,47,.13) 2.2px,transparent 2.4px);background-size:54px 54px}}
.top{{position:absolute;left:70px;top:60px;right:70px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:34px}}
.top small{{font-size:26px;color:#5C7A2F;letter-spacing:3px}}
.tile{{display:inline-flex;align-items:center;justify-content:center;border:6px solid #1F2A14;color:#F7F6EC;font-weight:800;border-radius:26px;flex:none}}
.card{{position:absolute;left:70px;right:70px;background:#1F2A14;color:#F7F6EC;border-radius:48px}}
.ban{{background:#F2D14E;color:#1F2A14;border-radius:22px;padding:2px 14px 6px}}
.g{{color:#B9D27A}}
"""
def tiles(sz=110,gap=12):
    return '<div style="display:flex;gap:%dpx;justify-content:center">'%gap+''.join(f'<div class="tile" style="width:{sz}px;height:{int(sz*1.4)}px;font-size:{int(sz*.72)}px;background:{COL[k]}">{LET[k]}</div>' for k in ORDER)+'</div>'
def page(n,body):
    return f"<html><head><style>{CSS}</style></head><body><div class='dots'></div><div class='top'><span>Book Plume</span><small>{n} / 6</small></div>{body}</body></html>"
def blocks(items):
    n=len(items); h=int(930/n); z=1.25 if n==2 else 1.0
    out=''
    for i,(k,t,s,lines) in enumerate(items):
        ls='<br>'.join(lines)
        out+=f'<div style="position:absolute;left:50px;right:50px;top:{40+i*h}px;display:flex;gap:28px;align-items:flex-start"><div class="tile" style="width:{int(128*z)}px;height:{int(150*z)}px;font-size:{int(100*z)}px;background:{COL[k]};border-color:#F7F6EC">{LET[k]}</div><div><div style="font-size:{int(54*z)}px;font-weight:800;line-height:1.05">{t}</div><div class="g" style="font-size:{int(34*z)}px;font-weight:800;margin-top:10px;line-height:1.15">{s}</div><div style="font-size:{int(34*z)}px;font-weight:700;margin-top:14px;line-height:1.25">{ls}</div></div></div>'
        if i<n-1: out+=f'<div style="position:absolute;left:60px;right:60px;top:{40+(i+1)*h-22}px;height:5px;background:#F7F6EC;opacity:.22;border-radius:3px"></div>'
    return '<div class="card" style="top:170px;height:1010px">'+out+'</div>'
D={
"PC":("PC","Posterior cutaneous nerve of the thigh","Below piriformis",["Skin of the back of the thigh"]),
"IG":("IG","Inferior gluteal artery, vein and nerve","Below piriformis",["The nerve supplies gluteus maximus"]),
"NQ":("NQ","Nerve to quadratus femoris","Below piriformis",["Supplies quadratus femoris"]),
"PU":("PU","Pudendal nerve","Below piriformis",["Nerve of the perineum"]),
"IP":("IP","Internal pudendal artery and vein","Below piriformis",["Artery and vein of the perineum"]),
"NO":("NO","Nerve to obturator internus","Below piriformis",["Supplies obturator internus"]),
"SC":("SC","Sciatic nerve","Below piriformis · the biggest nerve in the body",["The largest and thickest nerve in the human body"]),
}
S=[]
S.append(page(1,f'''<div style="position:absolute;left:70px;right:70px;top:150px;text-align:center"><div style="font-size:84px;font-weight:800;line-height:1">BELOW THE<br>PIRIFORMIS</div><div class="ban" style="display:inline-block;margin-top:26px;font-size:44px;font-weight:800">cheat sheet 🧠 swipe →</div></div>
<div style="position:absolute;left:0;right:0;top:580px">{tiles()}</div>
<div style="position:absolute;left:40px;right:40px;top:840px;text-align:center;font-size:150px;font-weight:800;line-height:1.05"><span class="ban">PIN PINS</span></div>
<div style="position:absolute;left:0;right:0;top:1130px;text-align:center;font-size:44px;font-weight:800;color:#5C7A2F">7 structures · greater sciatic foramen</div>'''))
S.append(page(2,blocks([D["PC"],D["IG"]])))
S.append(page(3,blocks([D["NQ"],D["PU"]])))
S.append(page(4,blocks([D["IP"],D["NO"]])))
S.append(page(5,blocks([D["SC"]])[:-6]+f'''<div style="position:absolute;left:50px;right:50px;top:620px;height:5px;background:#F7F6EC;opacity:.22;border-radius:3px"></div>
<div style="position:absolute;left:50px;right:50px;top:660px;font-size:46px;font-weight:800;line-height:1.1">Not on the list</div>
<div style="position:absolute;left:50px;right:50px;top:735px;font-size:36px;font-weight:700;line-height:1.28">The <span class="g">superior gluteal</span> artery, vein and nerve leave the pelvis <span class="g">above</span> the piriformis.</div></div>'''))
S.append(page(6,f'''<div style="position:absolute;left:70px;right:70px;top:140px;text-align:center"><div style="font-size:92px;font-weight:800;line-height:1">SAVE THIS 📌</div><div style="font-size:42px;font-weight:800;color:#5C7A2F;margin-top:10px">for your next anatomy exam</div></div>
<div class="card" style="top:380px;height:760px;padding:40px 44px"><div style="font-size:44px;font-weight:800;text-align:center" class="g">PIN PINS</div><div style="margin-top:20px">'''+''.join(f'<div style="display:flex;align-items:center;gap:20px;height:78px;border-bottom:2px solid rgba(247,246,236,.18)"><div class="tile" style="width:56px;height:56px;font-size:38px;border-radius:16px;border-width:4px;border-color:#F7F6EC;background:{COL[k]}">{LET[k]}</div><div style="font-size:33px;font-weight:800">{D[k][1]}</div></div>' for k in ORDER)+'</div></div>'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1350})
        for i,h in enumerate(S,1):
            await pg.set_content(h); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'/home/claude/work/car_{i}.jpg',type='jpeg',quality=95)
        await b.close()
asyncio.run(main())

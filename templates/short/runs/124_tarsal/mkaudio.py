import json,sys,re
E=sys.argv[1]
cfg=json.load(open(f'{E}/audiocfg.json'))
s=open('/home/claude/bookplume-media/templates/short/runs/121_spermaticcord/audio121.py').read()
V2S,V3S,HOLD,ANS,SAVE,TEND=cfg['v2'],cfg['v3'],cfg['hold'],cfg['ans'],cfg['save'],cfg['end']
TF=cfg['tf']; MT=cfg['mt']; CD=cfg['cd']
MID=round((V3S+HOLD)/2,2)
def rep(a,b,count=1):
    global s
    assert a in s, a
    s=s.replace(a,b,count)
rep("section(0.0, 2.62, PROG_A",f"section(0.0, {V2S}, PROG_A")
rep("section(2.62, 5.45, PROG_B",f"section({V2S}, {V3S}, PROG_B")
rep("section(5.45, 13.3, PROG_A",f"section({V3S}, {MID}, PROG_A")
rep("section(13.3, 21.1, PROG_B",f"section({MID}, {HOLD}, PROG_B")
rep("section(21.1, 25.5, PROG_M",f"section({HOLD}, {ANS-0.05}, PROG_M")
rep("section(25.55, END + 0.5",f"section({ANS}, END + 0.5")
rep("a, b = int(25.35 * SR), int(25.5 * SR)",f"a, b = int({ANS-0.2} * SR), int({ANS-0.05} * SR)")
rep("fade[b : int(25.55 * SR)] = 0",f"fade[b : int({ANS} * SR)] = 0")
rep("a2, b2 = int(23.3 * SR), int(25.3 * SR)",f"a2, b2 = int({CD[0]-0.4} * SR), int({ANS-0.25} * SR)")
rep("place(sfx, W, 2.5, -4); place(sfx, S[\"paper\"], 2.65, -6)",f"place(sfx, W, {V2S-0.12}, -4); place(sfx, S[\"paper\"], {V2S+0.03}, -6)")
rep("for tt in (2.69, 3.1, 3.31, 3.89, 4.09, 4.36, 4.94):",f"for tt in {tuple(MT)}:")
rep("place(sfx, S[\"ding\"], 5.0, -11)",f"place(sfx, S[\"ding\"], {MT[-1]+0.4}, -11)")
rep("place(sfx, W, 5.3, -4); place(sfx, S[\"paper\"], 5.4, -7)",f"place(sfx, W, {V3S-0.15}, -4); place(sfx, S[\"paper\"], {V3S-0.05}, -7)")
rep("for tt in (5.55, 7.92, 10.04, 11.56, 14.0, 15.9, 18.6, 20.04):",f"for tt in {tuple(TF)}:")
rep("place(sfx, whoosh(0.6), 20.95, -12)",f"place(sfx, whoosh(0.6), {HOLD-0.15}, -12)")
rep("for i in range(8): place(sfx, S[\"tick\"], 21.0 + i * 0.06, -12)",f"for i in range(8): place(sfx, S[\"tick\"], {HOLD-0.1} + i * 0.06, -12)")
rep("place(sfx, W, 21.08, -4); place(sfx, S[\"paper\"], 21.18, -5); place(sfx, S[\"question\"], 21.5, -7); place(sfx, S[\"pop\"], 22.3, -8)",f"place(sfx, W, {HOLD-0.02}, -4); place(sfx, S[\"paper\"], {HOLD+0.08}, -5); place(sfx, S[\"question\"], {HOLD+0.4}, -7); place(sfx, S[\"pop\"], {HOLD+1.2}, -8)")
rep("for tt, f in ((23.72, 880), (24.35, 880), (24.99, 1320))",f"for tt, f in (({CD[0]}, 880), ({CD[1]}, 880), ({CD[2]}, 1320))")
rep("place(sfx, riser(0.3), 25.2, -12)",f"place(sfx, riser(0.3), {ANS-0.4}, -12)")
rep("place(sfx, BOOM * 0.5, 25.55, -8); place(sfx, S[\"maximize\"], 25.6, -5); place(sfx, S[\"select\"], 25.85, -9)",f"place(sfx, BOOM * 0.5, {ANS}, -8); place(sfx, S[\"maximize\"], {ANS+0.05}, -5); place(sfx, S[\"select\"], {ANS+0.3}, -9)")
rep("place(sfx, W, 27.0, -4); place(sfx, S[\"paper\"], 27.07, -5); place(sfx, S[\"stamp\"], 27.12, -8)",f"place(sfx, W, {SAVE-0.07}, -4); place(sfx, S[\"paper\"], {SAVE}, -5); place(sfx, S[\"stamp\"], {SAVE+0.05}, -8)")
rep("S[\"tick\"], 27.3 + i * 0.05",f"S[\"tick\"], {SAVE+0.23} + i * 0.05")
rep("place(sfx, W, 29.45, -4); place(sfx, S[\"maximize\"], 29.6, -6); place(sfx, S[\"ding\"], 29.75, -8)",f"place(sfx, W, {TEND-0.12}, -4); place(sfx, S[\"maximize\"], {TEND+0.03}, -6); place(sfx, S[\"ding\"], {TEND+0.18}, -8)")
rep("i0 = int(29.27 * SR); i1 = int(29.57 * SR)",f"i0 = int({TEND-0.3} * SR); i1 = int({TEND} * SR)")
rep('"/home/claude/work/voice_final.wav"',f'"/home/claude/work/{E}/voice_final.wav"')
open(f'{E}/audioP.py','w').write(s)
print('ok',E)

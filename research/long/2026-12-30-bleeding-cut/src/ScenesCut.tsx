import React from "react";
import { C, FONT, ramp, useT } from "./kit";
import { Stage } from "./Chrome16";
import { CHAPTERS, END } from "./timeline";
import { ts } from "./cues";
import { Ring } from "./IllusCry";
import { Arr, BDrop, Bx, CommonX, ConvertX, FibrinX, LiverX, SpeedX, FingerX, InflamX, K, MegaX, PathwaysX, PhasesX, PlugSteps, SkinX, ThreeX, VesselX } from "./IllusCut";

const abs = (x: number, y: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left: x, top: y, ...extra });
const pop = (t: number, t0: number, d = 0.3): React.CSSProperties => {
  const p = ramp(t, t0, t0 + d);
  return { opacity: p, transform: `scale(${0.6 + 0.4 * p + 0.08 * Math.sin(Math.min(1, p) * Math.PI)})` };
};
const Big: React.FC<{ size?: number; color?: string; children: React.ReactNode }> = ({ size = 100, color = C.forest, children }) => (
  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color, lineHeight: 1.02, letterSpacing: -2 }}>{children}</div>
);
const Mk: React.FC<{ p: number; children: React.ReactNode }> = ({ p, children }) => (
  <span style={{ background: `linear-gradient(${C.banana}, ${C.banana}) no-repeat 0 88% / ${p * 100}% 38%` }}>{children}</span>
);
const Card: React.FC<{ bg?: string; color?: string; size?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ bg = C.forest, color = C.paper, size = 44, children, style }) => (
  <div style={{ background: bg, color, borderRadius: 30, padding: "22px 30px", fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.18, boxShadow: "0 12px 30px rgba(31,42,20,0.12)", ...style }}>{children}</div>
);
const Chip: React.FC<{ t: number; t0: number; children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ t, t0, children, bg = C.card, color = C.forest, size = 40 }) => (
  <div style={{ ...pop(t, t0), display: "inline-block", background: bg, color, border: `3px solid ${C.forest}`, borderRadius: 999, padding: "8px 26px 10px", fontFamily: FONT, fontWeight: 800, fontSize: size, margin: "0 14px 14px 0" }}>{children}</div>
);
const Stat: React.FC<{ big: string; small: string; bg?: string; t: number; t0: number; w?: number }> = ({ big, small, bg = C.forest, t, t0, w }) => (
  <div style={{ ...pop(t, t0), width: w, background: bg, color: C.paper, borderRadius: 30, padding: "18px 30px 22px", fontFamily: FONT, fontWeight: 800, boxShadow: "0 12px 30px rgba(31,42,20,0.14)" }}>
    <div style={{ fontSize: 88, lineHeight: 1, color: C.banana }}>{big}</div>
    <div style={{ fontSize: 38, lineHeight: 1.2, marginTop: 6 }}>{small}</div>
  </div>
);
const Mnem: React.FC<{ t: number; t0: number; items: [string, string][]; step?: number; size?: number; title?: string; w?: number }> = ({ t, t0, items, step = 0.5, size = 66, title, w = 900 }) => (
  <div style={{ width: w, background: C.forest, borderRadius: 40, padding: "26px 36px 30px", fontFamily: FONT, fontWeight: 800, boxShadow: "0 14px 0 rgba(31,42,20,0.2)", ...pop(t, t0) }}>
    {title && <div style={{ fontSize: 34, color: C.matchaLight, letterSpacing: 3, marginBottom: 8 }}>{title}</div>}
    {items.map(([a, b], i) => {
      const p = ramp(t, t0 + 0.3 + i * step, t0 + 0.7 + i * step);
      return (
        <div key={i} style={{ fontSize: size, color: C.paper, lineHeight: 1.12, opacity: p, transform: `translateX(${(1 - p) * 40}px)` }}>
          <span style={{ color: C.banana, fontSize: size * 1.22 }}>{a[0]}</span>
          <span>{a.slice(1)}</span>
          <span style={{ color: C.matchaLight, fontSize: size * 0.62 }}>  {b}</span>
        </div>
      );
    })}
  </div>
);
type Cue = number | string;
const cv = (x: Cue): number => (typeof x === "string" ? ts(x) : x);
const L: React.FC<{ a: Cue; b: Cue; children: (t: number, a: number, b: number) => React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  const A = cv(a), B = cv(b);
  if (t < A - 0.05 || t > B + 0.3) return null;
  const o = ramp(t, A, A + 0.35) * (1 - ramp(t, B - 0.1, B + 0.25));
  return <div style={{ position: "absolute", inset: 0, opacity: o }}>{children(t, A, B)}</div>;
};
const chS = (i: number) => CHAPTERS[i].s;
const chE = (i: number) => (i < CHAPTERS.length - 1 ? CHAPTERS[i + 1].s : END);
const X = 960;
const bob = (t: number, k = 1) => Math.sin(t * 1.4 * k) * 8;
/** half-size wrapper for the 1800x740 diagrams, to sit in the left column */
const Half: React.FC<{ children: React.ReactNode; h?: number; s?: number }> = ({ children, h = 370, s = 0.5 }) => (
  <div style={{ position: "relative", width: 1800 * s, height: h }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1800, height: 740, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);
const Q = (a: number, b: number, t: number) => ramp(t, a, b);

/* ===================== 0. INTRO ===================== */
export const SIntro: React.FC = () => (
  <Stage a={-1} b={chE(0) - 0.1}>
    <L a={-1} b="Here's the surprise">
      {(t) => (
        <>
          <div style={abs(40, 70)}><FingerX w={880} t={t} cut={ramp(t, 3, 4.5)} /></div>
          <div style={abs(X + 40, 30, { width: 800 })}><Big size={92}>How does your body <Mk p={ramp(t, 0.5, 1.5)}>stop bleeding</Mk> after a cut?</Big></div>
          <div style={abs(X + 40, 470, pop(t, 2.2))}><Card size={46}>Second by second, <span style={{ color: C.banana }}>one small cut</span></Card></div>
        </>
      )}
    </L>
    <L a="Here's the surprise" b="Before it,">
      {(t, a) => (
        <>
          <div style={abs(10, 70)}><ThreeX show={0} /></div>
          <div style={abs(60, 30, { width: 1700 })}><Big size={112}>The clot comes <Mk p={ramp(t, a + 0.8, a + 2)}>third</Mk></Big></div>
          <div style={abs(40, 90)}><div style={{ transform: "translateY(10px)" }}><ThreeX show={ramp(t, a + 1.2, a + 5.2) * 3} hot={-1} /></div></div>
        </>
      )}
    </L>
    <L a="Before it," b="So we'll follow">
      {(t, a) => (
        <>
          <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={ramp(t, a + 0.5, a + 3)} plat={ramp(t, a + 4, a + 7)} adhere={1} /></div>
          <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}>Squeeze the vessel. <Mk p={ramp(t, a + 3.5, a + 4.5)}>Plug</Mk> the hole.</Big></div>
          <div style={abs(X + 40, 400, pop(t, a + 6))}><Card bg={K.platDark} size={46}>a plug made of fragments of a giant cell</Card></div>
        </>
      )}
    </L>
    <L a="So we'll follow" b={chE(0) - 0.2}>
      {(t, a) => (
        <>
          <div style={abs(60, 60)}>
            {["The squeeze", "The plug", "The glue", "The rebuild"].map((m, i) => <Chip key={m} t={t} t0={a + 1.5 + i * 1.3} size={56} bg={[C.banana, C.card, C.banana, C.card][i]}>{i + 1}  {m}</Chip>)}
          </div>
          <div style={abs(60, 380, pop(t, ts("You'll also get") - 0.1))}><Card bg={C.matcha} size={58}>+ 5 memory tricks · 3-question quiz</Card></div>
          <div style={abs(1250, 380 + bob(t))}><BDrop w={260} /></div>
        </>
      )}
    </L>
  </Stage>
);

/* ===================== 1. SECOND ZERO: THE CUT ===================== */
export const SCut: React.FC = () => {
  const s = chS(1);
  return (
    <Stage a={s - 0.2} b={chE(1) - 0.1}>
      <L a="Second zero." b="Whether it bleeds">
        {(t, a) => (
          <>
            <div style={abs(10, 60)}><FingerX w={880} t={t} cut={ramp(t, a + 1.5, a + 3.5)} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={150}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Second</Mk> 0</Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 1.8))}><Card size={54}>Paper slides across a fingertip. <span style={{ color: C.banana }}>The skin opens.</span></Card></div>
          </>
        )}
      </L>
      <L a="Whether it bleeds" b="The outer layer">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} /></div>
            <div style={abs(X + 40, 80, { width: 800 })}><Big size={96}>Depth <Mk p={ramp(t, a + 0.5, a + 1.5)}>decides</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2.5))}><Card bg={C.matcha} size={50}>3 layers: epidermis · dermis · hypodermis</Card></div>
          </>
        )}
      </L>
      <L a="The outer layer" b="Under it sits">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} lab={{ epi: ramp(t, a + 0.3, a + 0.8), avas: ramp(t, a + 3.5, a + 4) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={96}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Epidermis</Mk></Big></div>
            <div style={abs(X + 40, 260, pop(t, a + 3.6))}><Card bg={C.red} size={60}>NO blood vessels</Card></div>
          </>
        )}
      </L>
      <L a="Under it sits" b="Below that is">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} lab={{ epi: 1, pap: ramp(t, a + 0.8, a + 1.3), cap: ramp(t, a + 2.5, a + 3), ret: ramp(t, a + 7.5, a + 8), vess: ramp(t, a + 11, a + 11.5) }} /></div>
            <div style={abs(X + 40, 50, { width: 800 })}><Big size={96}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Dermis</Mk></Big></div>
            <div style={abs(X + 40, 230, pop(t, a + 1.2))}><Card bg={K.pap} color={C.forest} size={46}>papillary: loose · vessels + nerves</Card></div>
            <div style={abs(X + 40, 400, pop(t, a + 7.2))}><Card bg={K.ret} color={C.forest} size={46}>reticular: thick · dense · rich blood supply</Card></div>
          </>
        )}
      </L>
      <L a="Below that is" b="So a scratch">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} lab={{ epi: 1, pap: 1, ret: 1, hyp: ramp(t, a + 0.3, a + 0.8) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={96}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Hypodermis</Mk></Big></div>
            <div style={abs(X + 40, 260, pop(t, a + 1.2))}><Card bg={K.fatDark} color={C.forest} size={50}>loose connective tissue + fat</Card></div>
          </>
        )}
      </L>
      <L a="So a scratch" b="The epidermis has">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={ramp(t, a + 4.6, a + 6)} epiOnly={t < a + 4.6 ? 1 : 0} bleed={ramp(t, a + 6, a + 8)} /></div>
            <div style={abs(X + 40, 60, { width: 800, ...pop(t, a + 0.3) })}><Card bg={C.card} color={C.forest} size={48} style={{ border: `4px solid ${C.matcha}` }}>shallow · epidermis only <span style={{ color: C.matcha }}>→ no bleeding</span></Card></div>
            <div style={abs(X + 40, 280, pop(t, a + 5))}><Card bg={C.red} size={52}>reaches the dermis → vessels open</Card></div>
          </>
        )}
      </L>
      <L a="The epidermis has" b="One detail:">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} strata={ramp(t, a + 3.2, a + 7.5)} /></div>
            <div style={abs(X + 40, 20, { width: 800 })}><Mnem t={t} t0={a + 3.3} size={50} w={800} step={0.55} title="SURFACE → DEEP" items={[["Corneum", "Come"], ["Lucidum", "Let's"], ["Granulosum", "Get"], ["Spinosum", "Sun"], ["Basale", "Burned"]]} /></div>
          </>
        )}
      </L>
      <L a="One detail:" b="Now the clock starts.">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} strata={1} /></div>
            <div style={abs(X + 40, 90, { width: 800 })}><Big size={92}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Lucidum</Mk> = thick skin only</Big></div>
            <div style={abs(X + 40, 420, pop(t, a + 2))}><Card bg={C.matcha} size={50}>palms · soles of the feet</Card></div>
          </>
        )}
      </L>
      <L a="Now the clock starts." b={chE(1) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(40, 0, { width: 1700 })}><Big size={104}>Hemostasis: <Mk p={ramp(t, a + 1, a + 2)}>3 steps</Mk></Big></div>
            <div style={abs(10, 70)}><ThreeX show={ramp(t, a + 2.5, a + 6) * 3} /></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 2. THE SQUEEZE ===================== */
export const SSqueeze: React.FC = () => {
  const s = chS(2);
  return (
    <Stage a={s - 0.2} b={chE(2) - 0.1}>
      <L a="Seconds zero to ten." b="When a small vessel">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={0} lab={{ breach: ramp(t, a + 1.5, a + 2), endo: ramp(t, a + 3, a + 3.5) }} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={110}>Step 1: <Mk p={ramp(t, a + 0.5, a + 1.5)}>the squeeze</Mk></Big></div>
            <div style={abs(X + 40, 340, pop(t, a + 2.2))}><Card bg={C.red} size={50}>blood escapes through the breach</Card></div>
          </>
        )}
      </L>
      <L a="When a small vessel" b="The trigger is">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={ramp(t, a + 1.5, a + 5)} lab={{ wall: ramp(t, a + 0.8, a + 1.3), lumen: ramp(t, a + 6, a + 6.6) }} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={96}>Wall muscle <Mk p={ramp(t, a + 1.5, a + 2.5)}>contracts</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 7))}><Card bg={K.wallDark} size={56}>= vascular spasm</Card></div>
          </>
        )}
      </L>
      <L a="The trigger is" b="The spasm can last">
        {(t, a) => (
          <>
            <svg width={1800} height={740} viewBox="0 0 1800 740" style={abs(0, 0)}>
              <Bx x={30} y={90} w={520} h={150} title={"Vessel-lining cells"} bg={K.endo} color={C.forest} o={Q(a + 0.5, a + 1, t)} fs={44} />
              <Bx x={30} y={400} w={520} h={150} title={"Pain receptors"} bg={C.matcha} o={Q(a + 4.5, a + 5, t)} fs={44} />
              <Arr x1={560} y1={165} x2={680} y2={280} o={Q(a + 2.5, a + 3, t)} />
              <Arr x1={560} y1={475} x2={680} y2={370} o={Q(a + 5, a + 5.5, t)} />
              <Bx x={690} y={230} w={500} h={190} title={"ENDOTHELIN"} sub={"a chemical signal"} bg={C.red} o={Q(a + 2.2, a + 2.8, t)} fs={56} hot />
              <Arr x1={1200} y1={325} x2={1300} y2={325} o={Q(a + 6.5, a + 7, t)} />
              <Bx x={1310} y={210} w={460} h={230} title={"Wall muscle\nsqueezes"} bg={K.wallDark} o={Q(a + 6.5, a + 7, t)} fs={52} />
            </svg>
          </>
        )}
      </L>
      <L a="The spasm can last" b="It doesn't seal">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={1} /></div>
            <div style={abs(X + 40, 90, { width: 820 })}><Stat big="up to 30 min" small="sometimes hours" t={t} t0={a + 0.3} w={780} /></div>
          </>
        )}
      </L>
      <L a="It doesn't seal" b="Here's the trick for all three">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={1} leak={0.35} lab={{ lumen: 1 }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={92}>It <Mk p={ramp(t, a + 0.5, a + 1.5)}>buys time</Mk></Big></div>
            <div style={abs(X + 40, 300, pop(t, a + 2.5))}><Card bg={C.matcha} size={50}>slows the flow so step 2 can work</Card></div>
          </>
        )}
      </L>
      <L a="Here's the trick for all three" b="Say it back. Squeeze">
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}><Big size={92}>Three steps. <Mk p={ramp(t, a + 0.5, a + 1.5)}>One trick.</Mk></Big></div>
            <div style={abs(10, 90)}><ThreeX show={3} hot={t < ts("Squeeze is the spasm.") ? -1 : t < ts("Squeeze is the spasm.") + 2 ? 0 : t < ts("Squeeze is the spasm.") + 4 ? 1 : 2} /></div>
          </>
        )}
      </L>
      <L a="Say it back. Squeeze" b="So the very first">
        {(t, a) => (
          <div style={abs(120, 120, { width: 1560, ...pop(t, a) })}><Mnem t={t} t0={a} size={120} w={1560} step={0.4} title="SAY IT BACK" items={[["Squeeze", "spasm"], ["Plug", "platelets"], ["Glue", "clot"]]} /></div>
        )}
      </L>
      <L a="So the very first" b={chE(2) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={1} leak={0.35} lab={{ wall: 1 }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={92}>First: <Mk p={ramp(t, a + 0.5, a + 1.5)}>a muscle</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2.5))}><Card bg={C.red} size={56}>NOT a clot</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 3. THE PLUG ===================== */
export const SPlug: React.FC = () => {
  const s = chS(3);
  return (
    <Stage a={s - 0.2} b={chE(3) - 0.1}>
      <L a="Seconds ten to sixty." b="Platelets are tiny">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={1} leak={0.6} plat={ramp(t, a + 1, a + 3.5)} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={110}>Step 2: <Mk p={ramp(t, a + 0.5, a + 1.5)}>the plug</Mk></Big></div>
          </>
        )}
      </L>
      <L a="Platelets are tiny" b="It's a fragment">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><MegaX w={900} t={t} p={0} lab={{}} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={92}>Platelets: <Mk p={ramp(t, a + 0.5, a + 1.5)}>tiny</Mk></Big></div>
            <div style={abs(X + 40, 260, pop(t, a + 1))}><Stat big="2–4 µm" small="across" bg={K.platDark} t={t} t0={a + 1} w={620} /></div>
            <div style={abs(X + 40, 520, pop(t, a + 5))}><Card bg={C.red} size={54}>not a whole cell?</Card></div>
          </>
        )}
      </L>
      <L a="It's a fragment" b="One megakaryocyte">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><MegaX w={900} t={t} p={ramp(t, a + 1.5, a + 3.5)} lab={{ mk: ramp(t, a + 0.5, a + 1), pl: ramp(t, a + 3.5, a + 4) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}>A <Mk p={ramp(t, a + 0.5, a + 1.5)}>fragment</Mk> of a giant bone-marrow cell</Big></div>
            <div style={abs(X + 40, 430, pop(t, a + 3.5))}><Card bg={K.platDark} size={50}>megakaryocyte → platelets</Card></div>
          </>
        )}
      </L>
      <L a="One megakaryocyte" b="Platelets last only">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><MegaX w={900} t={t} p={1} lab={{ mk: 1, n: ramp(t, a + 4.5, a + 5) }} /></div>
            <div style={abs(X + 40, 40, pop(t, a + 0.4))}><Stat big="50–100 µm" small="the megakaryocyte" bg={K.platDark} t={t} t0={a + 0.4} w={720} /></div>
            <div style={abs(X + 40, 300, pop(t, a + 3.8))}><Stat big="2,000–3,000" small="platelets released in its lifetime" bg={C.forest} t={t} t0={a + 3.8} w={780} /></div>
          </>
        )}
      </L>
      <L a="Platelets last only" b="In the cut,">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><MegaX w={900} t={t} p={1} lab={{ pl: 1 }} /></div>
            <div style={abs(X + 40, 80, pop(t, a + 0.3))}><Stat big="~10 days" small="then macrophages clear them" bg={K.platDark} t={t} t0={a + 0.3} w={780} /></div>
          </>
        )}
      </L>
      <L a="In the cut," b="That's adhesion.">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><PlugSteps w={900} t={t} stage={ramp(t, a + 2, a + 6)} lab={{ col: ramp(t, a + 0.8, a + 1.3), vwf: ramp(t, a + 5, a + 5.5), adh: ramp(t, a + 6, a + 6.5) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={92}><Mk p={ramp(t, a + 0.5, a + 1.5)}>Collagen</Mk> is exposed</Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 5.8))}><Card bg={K.platDark} size={50}>1 · ADHESION: platelets stick</Card></div>
          </>
        )}
      </L>
      <L a="That's adhesion." b="That's the release step.">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><PlugSteps w={900} t={t} stage={1 + ramp(t, a + 3.5, a + 6)} lab={{ adh: 1, rel: ramp(t, a + 3, a + 3.5), adp: ramp(t, a + 5.5, a + 6) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}>Stuck platelets <Mk p={ramp(t, a + 0.5, a + 1.5)}>release</Mk> chemicals</Big></div>
            <div style={abs(X + 40, 380, pop(t, a + 4.2))}><Card bg={C.red} size={46}>ADP calls in more platelets</Card></div>
            <div style={abs(X + 40, 530, pop(t, a + 6.5))}><Card bg={C.matcha} size={46}>serotonin keeps the squeeze</Card></div>
          </>
        )}
      </L>
      <L a="That's the release step." b="Adhesion, release, aggregation.">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><PlugSteps w={900} t={t} stage={2 + ramp(t, a + 1.5, a + 5)} lab={{ adh: 1, rel: 1, agg: ramp(t, a + 1, a + 1.5) }} /></div>
            <div style={abs(X + 40, 90, { width: 800 })}><Big size={92}>New platelets <Mk p={ramp(t, a + 0.5, a + 1.5)}>pile on</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2.5))}><Card bg={K.plat} size={50}>3 · AGGREGATION</Card></div>
          </>
        )}
      </L>
      <L a="Adhesion, release, aggregation." b="The result is">
        {(t, a) => (
          <div style={abs(200, 60, { width: 1400 })}><Mnem t={t} t0={a} size={104} w={1400} step={0.7} title="THE PLUG IN 3 WORDS" items={[["Adhesion", "Stick"], ["Release", "Signal"], ["Aggregation", "Stack"]]} /></div>
        )}
      </L>
      <L a="The result is" b="But it's fragile.">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={1} leak={0.1} plat={1} adhere={1} lab={{ pl: ramp(t, a + 0.5, a + 1) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={92}>A soft <Mk p={ramp(t, a + 0.5, a + 1.5)}>platelet plug</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2.5))}><Card bg={K.platDark} size={50}>quick · seals small holes</Card></div>
          </>
        )}
      </L>
      <L a="But it's fragile." b={chE(3) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><VesselX w={900} t={t} spasm={1} leak={0.1} plat={1} adhere={1} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={92}>Fragile. Bigger cuts need <Mk p={ramp(t, a + 1, a + 2)}>glue</Mk></Big></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 4. THE GLUE ===================== */
export const SGlue: React.FC = () => {
  const s = chS(4);
  const MN = (a: string, b: string) => [a, b] as [string, string];
  return (
    <Stage a={s - 0.2} b={chE(4) - 0.1}>
      <L a="Minutes one to ten." b="The final goal">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><FibrinX w={900} t={t} mesh={0} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={104}>Step 3: <Mk p={ramp(t, a + 0.5, a + 1.5)}>the glue</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2))}><Card bg={K.fibrinDark} size={50}>the clotting cascade</Card></div>
          </>
        )}
      </L>
      <L a="The final goal" b="The enzyme that">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><FibrinX w={900} t={t} mesh={ramp(t, a + 6, a + 11, 0, 0.9)} /></div>
            <div style={abs(X + 40, 40, pop(t, a + 0.5))}><Card bg={K.fibrin} color={C.forest} size={54}>FIBRINOGEN<div style={{ fontSize: 34, fontWeight: 700 }}>dissolved in the blood</div></Card></div>
            <div style={abs(X + 400, 250, { opacity: ramp(t, a + 4, a + 4.6) })}><Big size={110} color={C.red}>↓</Big></div>
            <div style={abs(X + 40, 400, pop(t, a + 4.5))}><Card bg={K.fibrinDark} size={54}>FIBRIN<div style={{ fontSize: 34, fontWeight: 700 }}>solid threads</div></Card></div>
          </>
        )}
      </L>
      <L a="The enzyme that" b="Last, factor thirteen">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><FibrinX w={900} t={t} mesh={0.9 + ramp(t, a, a + 4, 0, 0.1)} lab={{ fib: ramp(t, a + 3, a + 3.6), rbc: ramp(t, a + 7, a + 7.6) }} /></div>
            <div style={abs(X + 40, 50, { width: 800 })}><Big size={92}><Mk p={ramp(t, a + 0.5, a + 1.5)}>Thrombin</Mk> cuts fibrinogen into fibrin</Big></div>
            <div style={abs(X + 40, 400, pop(t, a + 6.5))}><Card bg={C.red} size={46}>the mesh traps blood cells</Card></div>
          </>
        )}
      </L>
      <L a="Last, factor thirteen" b="Thrombin comes from">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><FibrinX w={900} t={t} mesh={1} /></div>
            <div style={abs(X + 40, 90, pop(t, a + 0.5))}><Stat big="XIII" small="stabilizes the mesh" bg={C.forest} t={t} t0={a + 0.5} w={700} /></div>
          </>
        )}
      </L>
      <L a="Thrombin comes from" b="The first is the extrinsic">
        {(t, a) => (
          <>
            <div style={abs(0, 0, { width: 1800 })}><CommonX show={ramp(t, a, a + 8, 0, 3.5)} hot={t > a + 4 ? 2 : 1} /></div>
            <div style={abs(40, 600, { width: 1700, ...pop(t, a + 4) })}><Card bg={C.banana} color={C.forest} size={50}>2 ways to start the chain: extrinsic · intrinsic</Card></div>
          </>
        )}
      </L>
      <L a="The first is the extrinsic" b="Tissue factor activates">
        {(t, a) => (
          <>
            <PathwaysX show={ramp(t, a + 2, a + 5, 0, 1)} hot="III" />
            <div style={abs(40, 620, { width: 1700, ...pop(t, a + 0.5) })}><Card bg={K.blue} size={48}>Extrinsic = outside the vessel</Card></div>
          </>
        )}
      </L>
      <L a="Tissue factor activates" b="It's fast.">
        {(t, a) => (
          <>
            <PathwaysX show={ramp(t, a + 0.3, a + 2.5, 1, 2.6)} hot={t > a + 3 ? "VII" : "III"} />
          </>
        )}
      </L>
      <L a="It's fast." b="Here's the trick. Three plus">
        {(t, a) => (
          <>
            <PathwaysX show={2.6} hot="X" />
            <div style={abs(900, 560, pop(t, a + 0.3))}><Stat big="seconds" small="extrinsic pathway" bg={K.blue} t={t} t0={a + 0.3} w={760} /></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Three plus" b="The second way is">
        {(t, a) => (
          <div style={abs(120, 90, { width: 1560 })}><Mnem t={t} t0={a} size={110} w={1560} step={0.9} title="EXTRINSIC TRICK" items={[MN("3 + 7 = 10", "tissue factor (III) + factor VII → factor X")]} /></div>
        )}
      </L>
      <L a="The second way is" b="Then the chain runs">
        {(t, a) => (
          <>
            <PathwaysX show={ramp(t, a + 0.3, a + 3, 2.6, 4.2)} hot={t > a + 7 ? "XII" : ""} />
            <div style={abs(40, 640, pop(t, a + 3.5))}><Card bg={K.orange} color={C.forest} size={46}>Intrinsic = inside the blood · starts with factor XII</Card></div>
          </>
        )}
      </L>
      <L a="Then the chain runs" b="It's slower.">
        {(t, a) => <PathwaysX show={ramp(t, a + 0.5, a + 7, 4, 6.5)} hot={t < a + 2 ? "XII" : t < a + 3.6 ? "XI" : t < a + 5 ? "IX" : t < a + 7 ? "VIII" : "X"} />}
      </L>
      <L a="It's slower." b="Here's the trick. Twelve">
        {(t, a) => (
          <>
            <PathwaysX show={6.5} hot="VIII" />
            <div style={abs(900, 600, pop(t, a + 0.3))}><Stat big="minutes" small="intrinsic pathway" bg={K.orange} t={t} t0={a + 0.3} w={760} /></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Twelve" b="Both pathways meet">
        {(t, a) => (
          <div style={abs(120, 90, { width: 1560 })}><Mnem t={t} t0={a} size={104} w={1560} step={0.8} title="INTRINSIC TRICK" items={[MN("12", "contact"), MN("11", ""), MN("9", ""), MN("8 + 9", "together → factor 10")]} /></div>
        )}
      </L>
      <L a="Both pathways meet" b="The first four factors">
        {(t, a) => (
          <>
            <CommonX show={ramp(t, a + 2.5, a + 12, 0, 6.5)} hot={t < a + 9 ? 0 : t < a + 11 ? 2 : 4} />
            <div style={abs(40, 620, { width: 1700, ...pop(t, a + 0.4) })}><Card bg={C.red} size={48}>Common pathway: both routes meet at factor X</Card></div>
          </>
        )}
      </L>
      <L a="The first four factors" b="One more fact.">
        {(t, a) => (
          <div style={abs(180, 50, { width: 1440 })}><Mnem t={t} t0={a} size={96} w={1440} step={1.1} title="FACTORS I–IV" items={[MN("Fibrinogen", "I · Four"), MN("Prothrombin", "II · Pizzas"), MN("Tissue factor", "III · Taste"), MN("Calcium", "IV · Cheesy")]} /></div>
        )}
      </L>
      <L a="One more fact." b="Your liver makes">
        {(t, a) => (
          <>
            <div style={abs(40, 70, { width: 880 })}><Stat big="12 factors" small="numbered I to XIII" bg={C.forest} t={t} t0={a + 0.4} w={800} /></div>
            <div style={abs(40, 330, pop(t, a + 5))}><Card bg={C.red} size={52}>factor VI = unused placeholder</Card></div>
            <div style={abs(1000, 100, pop(t, a + 5.5))}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 220, color: C.line, lineHeight: 1 }}>VI</div></div>
          </>
        )}
      </L>
      <L a="Your liver makes" b="So the glue is">
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}><Big size={92}>The <Mk p={ramp(t, a + 0.5, a + 1.5)}>liver</Mk> makes many factors</Big></div>
            <LiverX show={ramp(t, a + 1.5, a + 9, 0, 3.6)} />
            <div style={abs(40, 520, pop(t, a + 3))}><Card bg={C.matcha} size={50}>needs fat-soluble vitamin K</Card></div>
            <div style={abs(40, 640, pop(t, a + 6))}><Card bg={C.card} color={C.forest} size={44} style={{ border: `4px solid ${C.line}` }}>large-intestine bacteria make some too</Card></div>
          </>
        )}
      </L>
      <L a="So the glue is" b={chE(4) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><FibrinX w={900} t={t} mesh={1} lab={{ fib: 1 }} /></div>
            <div style={abs(X + 40, 90, { width: 800 })}><Big size={92}>A <Mk p={ramp(t, a + 0.5, a + 1.5)}>chain reaction</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2.5))}><Card bg={K.fibrinDark} size={50}>a tiny signal becomes a mesh</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 5. THE SEAL ===================== */
export const SSeal: React.FC = () => {
  const s = chS(5);
  return (
    <Stage a={s - 0.2} b={chE(5) - 0.1}>
      <L a="Minutes to hours." b="Platelets inside">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><FibrinX w={900} t={t} mesh={1} /></div>
            <div style={abs(X + 40, 80, { width: 800 })}><Big size={100}>The mesh gets <Mk p={ramp(t, a + 0.5, a + 1.5)}>tighter</Mk></Big></div>
          </>
        )}
      </L>
      <L a="Platelets inside" b="It pulls the edges">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><FibrinX w={900} t={t} mesh={1} retract={ramp(t, a + 3.5, a + 8)} lab={{ ret: ramp(t, a + 3.5, a + 4) }} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={88}>Platelet proteins <Mk p={ramp(t, a + 0.8, a + 1.8)}>pull</Mk> on the fibrin</Big></div>
            <div style={abs(X + 40, 400, pop(t, a + 8))}><Card bg={K.platDark} size={54}>= clot retraction</Card></div>
          </>
        )}
      </L>
      <L a="It pulls the edges" b="On the surface,">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} bleed={1 - ramp(t, a, a + 2)} clot={ramp(t, a, a + 2)} /></div>
            <div style={abs(X + 40, 90, { width: 800 })}><Big size={92}>Edges <Mk p={ramp(t, a + 0.5, a + 1.5)}>closer</Mk> together</Big></div>
          </>
        )}
      </L>
      <L a="On the surface," b="The whole hemostasis">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} clot={1} scab={ramp(t, a + 0.5, a + 3)} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={92}>The clot dries into a <Mk p={ramp(t, a + 1, a + 2)}>scab</Mk></Big></div>
            <div style={abs(X + 40, 380, pop(t, a + 4))}><Card bg={C.matcha} size={50}>protects the wound while skin repairs</Card></div>
          </>
        )}
      </L>
      <L a="The whole hemostasis" b="And the body doesn't">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} clot={1} scab={1} /></div>
            <div style={abs(X + 40, 100, pop(t, a + 0.3))}><Stat big="up to 1 hour" small="the whole of hemostasis" bg={C.forest} t={t} t0={a + 0.3} w={780} /></div>
          </>
        )}
      </L>
      <L a="And the body doesn't" b="There's also an exam fact">
        {(t, a) => (
          <svg width={1800} height={740} viewBox="0 0 1800 740" style={abs(0, 0)}>
            <Bx x={30} y={230} w={480} h={200} title={"Plasminogen"} bg={K.plat} o={Q(a + 3, a + 3.5, t)} fs={50} />
            <Arr x1={520} y1={330} x2={620} y2={330} o={Q(a + 5, a + 5.5, t)} />
            <Bx x={630} y={230} w={440} h={200} title={"PLASMIN"} sub={"the enzyme"} bg={K.platDark} o={Q(a + 5, a + 5.5, t)} fs={56} hot />
            <Arr x1={1080} y1={330} x2={1180} y2={330} o={Q(a + 6.5, a + 7, t)} />
            <Bx x={1190} y={230} w={580} h={200} title={"Breaks down fibrin"} sub={"= fibrinolysis"} bg={K.fibrinDark} o={Q(a + 6.5, a + 7, t)} fs={48} />
            <text x={30} y={150} fontFamily={FONT} fontWeight={800} fontSize={72} fill={C.forest}>No permanent clot</text>
          </svg>
        )}
      </L>
      <L a="There's also an exam fact" b="That connects back">
        {(t, a) => (
          <>
            <div style={abs(40, 40, { width: 1700 })}><Big size={92}><Mk p={ramp(t, a + 0.5, a + 1.5)}>Hemophilia</Mk>: a missing factor</Big></div>
            <div style={abs(40, 260, pop(t, a + 3))}><Stat big="A ≈ 80%" small="factor VIII" bg={C.red} t={t} t0={a + 3} w={780} /></div>
            <div style={abs(960, 300, pop(t, a + 9))}><Stat big="B ≈ 20%" small="factor IX" bg={K.blue} t={t} t0={a + 9} w={780} /></div>
          </>
        )}
      </L>
      <L a="That connects back" b={chE(5) - 0.2}>
        {(t, a) => (
          <>
            <PathwaysX show={6.5} hot={t > a + 1.5 ? "VIII" : "IX"} />
            <div style={abs(40, 620, { width: 1700, ...pop(t, a + 0.5) })}><Card bg={C.banana} color={C.forest} size={50}>8 and 9 are in the intrinsic chain</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 6. THE CLEANUP ===================== */
export const SClean: React.FC = () => {
  const s = chS(6);
  return (
    <Stage a={s - 0.2} b={chE(6) - 0.1}>
      <L a="Days one to seven." b="Bleeding has stopped">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><InflamX w={900} t={t} p={0} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={110}>Days 1–7: <Mk p={ramp(t, a + 0.5, a + 1.5)}>the cleanup</Mk></Big></div>
          </>
        )}
      </L>
      <L a="Bleeding has stopped" b="Damaged cells send">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><InflamX w={900} t={t} p={0.1} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={92}>Stopped, but <Mk p={ramp(t, a + 0.5, a + 1.5)}>not closed</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2.5))}><Card bg={K.orange} color={C.forest} size={56}>INFLAMMATION begins</Card></div>
          </>
        )}
      </L>
      <L a="Damaged cells send" b="Mast cells release">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><InflamX w={900} t={t} p={ramp(t, a, a + 4, 0.1, 0.4)} lab={{ vd: ramp(t, a + 2, a + 2.5) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}>Vessels <Mk p={ramp(t, a + 0.8, a + 1.8)}>widen</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 3))}><Card bg={C.red} size={50}>redness + warmth</Card></div>
          </>
        )}
      </L>
      <L a="Mast cells release" b="Neutrophils arrive">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><InflamX w={900} t={t} p={ramp(t, a, a + 6, 0.4, 0.6)} lab={{ vd: 1, mast: ramp(t, a + 0.3, a + 0.8), sw: ramp(t, a + 4.5, a + 5) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}><Mk p={ramp(t, a + 0.5, a + 1.5)}>Histamine</Mk> makes walls leaky</Big></div>
            <div style={abs(X + 40, 400, pop(t, a + 5))}><Card bg={K.platDark} size={52}>fluid leaks out = swelling</Card></div>
          </>
        )}
      </L>
      <L a="Neutrophils arrive" b="Inflammation usually">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><InflamX w={900} t={t} p={ramp(t, a, a + 8, 0.6, 1)} lab={{ vd: 1, mast: 1, neu: ramp(t, a + 0.3, a + 0.8), mac: ramp(t, a + 3, a + 3.5) }} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}>Neutrophils, then <Mk p={ramp(t, a + 1, a + 2)}>macrophages</Mk></Big></div>
            <div style={abs(X + 40, 380, pop(t, a + 4.5))}><Card bg={C.matcha} size={52}>clear bacteria + debris</Card></div>
          </>
        )}
      </L>
      <L a="Inflammation usually" b="Platelets help here">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><InflamX w={900} t={t} p={1} /></div>
            <div style={abs(X + 40, 100, pop(t, a + 0.3))}><Stat big="3–7 days" small="usual length of inflammation" bg={K.orange} t={t} t0={a + 0.3} w={780} /></div>
          </>
        )}
      </L>
      <L a="Platelets help here" b="So the platelet isn't">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><PlugSteps w={900} t={t} stage={3} /></div>
            <div style={abs(X + 40, 80, { width: 800 })}><Big size={88}>Platelets release <Mk p={ramp(t, a + 0.8, a + 1.8)}>growth factors</Mk></Big></div>
            <div style={abs(X + 40, 380, pop(t, a + 2.5))}><Card bg={K.platDark} size={50}>repair starts</Card></div>
          </>
        )}
      </L>
      <L a="So the platelet isn't" b={chE(6) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(40, 80, { width: 1700 })}><Big size={104}>It stopped the bleeding.</Big></div>
            <div style={abs(40, 300, pop(t, a + 3))}><Card bg={K.platDark} size={84}>And it called the <span style={{ color: C.banana }}>builders</span>.</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 7. THE REBUILD ===================== */
export const SRebuild: React.FC = () => {
  const s = chS(7);
  return (
    <Stage a={s - 0.2} b={chE(7) - 0.1}>
      <L a="Weeks to a year." b="First comes proliferation">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} clot={1} scab={1} gran={ramp(t, a + 2, a + 4, 0, 0.2)} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={104}>Weeks to a year: <Mk p={ramp(t, a + 0.5, a + 1.5)}>the rebuild</Mk></Big></div>
            <div style={abs(X + 40, 400, pop(t, a + 3))}><Card bg={C.matcha} size={50}>starts within a few days · 2 stages</Card></div>
          </>
        )}
      </L>
      <L a="First comes proliferation" b="The new tissue is called">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} gran={ramp(t, a + 1, a + 9, 0.2, 0.8)} /></div>
            <div style={abs(X + 40, 40, pop(t, a + 0.5))}><Stat big="several weeks" small="proliferation" bg={C.matcha} t={t} t0={a + 0.5} w={780} /></div>
            <div style={abs(X + 40, 290, pop(t, a + 2.5))}><Card bg={K.fibrinDark} size={48}>fibroblasts lay down new collagen</Card></div>
            <div style={abs(X + 40, 450, pop(t, a + 6.5))}><Card bg={C.red} size={48}>angiogenesis = new vessels sprout</Card></div>
          </>
        )}
      </L>
      <L a="The new tissue is called" b="At the same time,">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} gran={ramp(t, a, a + 4, 0.8, 1)} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={88}><Mk p={ramp(t, a + 0.5, a + 1.5)}>Granulation</Mk> tissue</Big></div>
            <div style={abs(X + 40, 260, pop(t, a + 2))}><Card bg={K.gran2} color={C.forest} size={50}>pink · bumpy</Card></div>
            <div style={abs(X + 40, 400, pop(t, a + 4))}><Card bg={C.card} color={C.forest} size={46} style={{ border: `4px solid ${K.gran2}` }}>fragile thin-walled capillaries</Card></div>
          </>
        )}
      </L>
      <L a="At the same time," b="Then comes remodeling">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} gran={1} epi={ramp(t, a + 1, a + 7)} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}><Mk p={ramp(t, a + 0.5, a + 1.5)}>Keratinocytes</Mk> migrate across</Big></div>
            <div style={abs(X + 40, 400, pop(t, a + 4))}><Card bg={K.spin} color={C.forest} size={50}>edges multiply until they meet</Card></div>
          </>
        )}
      </L>
      <L a="Then comes remodeling" b="The collagen is">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} gran={0.7} epi={1} scar={ramp(t, a + 2, a + 6, 0, 0.4)} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={88}><Mk p={ramp(t, a + 0.5, a + 1.5)}>Remodeling</Mk> / maturation</Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 3))}><Stat big="week 3 → 12 mo" small="can last up to twelve months" bg={K.blue} t={t} t0={a + 3} w={780} /></div>
          </>
        )}
      </L>
      <L a="The collagen is" b="And here's a fact">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} gran={0.3} epi={1} scar={ramp(t, a, a + 3, 0.4, 1)} /></div>
            <div style={abs(X + 40, 100, { width: 800 })}><Big size={92}>Collagen is <Mk p={ramp(t, a + 0.8, a + 1.8)}>reorganized</Mk></Big></div>
            <div style={abs(X + 40, 340, pop(t, a + 2.5))}><Card bg={C.card} color={C.forest} size={56} style={{ border: `4px solid ${C.line}` }}>→ a scar</Card></div>
          </>
        )}
      </L>
      <L a="And here's a fact" b="Here's the trick for all four">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={1} gran={0} epi={1} scar={1} /></div>
            <div style={abs(X + 40, 40, pop(t, a + 4.5))}><Stat big="80%" small="max strength vs. original skin" bg={C.red} t={t} t0={a + 4.5} w={780} /></div>
            <div style={abs(X + 40, 330, { width: 800, ...pop(t, a + 0.5) })}><Card bg={C.card} color={C.forest} size={46} style={{ border: `4px solid ${C.red}` }}>a healed scar never reaches 100%</Card></div>
          </>
        )}
      </L>
      <L a="Here's the trick for all four" b="And the timeline is">
        {(t, a) => (
          <>
            <PhasesX show={ramp(t, a + 1, a + 6, 0, 4)} hot={t < a + 6 ? -1 : t < ts("Hemostasis, inflammation") + 1.5 ? 0 : t < ts("Hemostasis, inflammation") + 3 ? 1 : t < ts("Hemostasis, inflammation") + 4.5 ? 2 : 3} />
          </>
        )}
      </L>
      <L a="And the timeline is" b="Say it back. Hit">
        {(t, a) => <PhasesX show={4} p={ramp(t, a + 0.5, a + 4)} hot={t < a + 1.1 ? 0 : t < a + 1.9 ? 1 : t < a + 2.9 ? 2 : 3} />}
      </L>
      <L a="Say it back. Hit" b="So one tiny cut">
        {(t, a) => (
          <div style={abs(120, 60, { width: 1560 })}><Mnem t={t} t0={a} size={90} w={1560} step={0.4} title="SAY IT BACK" items={[["Hit", "Hemostasis"], ["Inflame", "Inflammation"], ["Patch", "Proliferation"], ["Reshape", "Remodeling"]]} /></div>
        )}
      </L>
      <L a="So one tiny cut" b={chE(7) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><SkinX w={900} t={t} depth={0} scar={1} /></div>
            <div style={abs(X + 40, 70, { width: 800 })}><Big size={88}>One tiny cut. <Mk p={ramp(t, a + 1, a + 2)}>A whole program.</Mk></Big></div>
            <div style={abs(X + 40, 380, pop(t, a + 3))}><Card bg={C.forest} size={48}>a squeeze at second 0 → a scar a year later</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 8. MIX-UPS ===================== */
const Myth: React.FC<{ t: number; a: number; n: number; myth: string; fact: string; visual: React.ReactNode }> = ({ t, a, n, myth, fact, visual }) => (
  <>
    <div style={abs(10, 10)}>{visual}</div>
    <div style={abs(X + 60, 10, { width: 880 })}><Big size={70} color={C.red}>MIX-UP {n}</Big></div>
    <div style={abs(X + 60, 110, { width: 780, ...pop(t, a + 0.6) })}><Card bg={C.card} color={C.forest} size={44} style={{ border: `4px solid ${C.red}` }}>✗ {myth}</Card></div>
    <div style={abs(X + 60, 360, { width: 780, ...pop(t, a + 3.4) })}><Card bg={C.matcha} size={46}>✓ {fact}</Card></div>
  </>
);
export const SMix: React.FC = () => {
  const s = chS(8);
  return (
    <Stage a={s - 0.2} b={chE(8) - 0.1}>
      <L a="Now five exam" b="Mix-up one.">
        {(t, a) => (<><div style={abs(80, 50 + bob(t))}><BDrop w={360} /></div><div style={abs(560, 140, { width: 1200 })}><Big size={150}><Mk p={ramp(t, a + 0.3, a + 1.3)}>5</Mk> exam mix-ups</Big></div></>)}
      </L>
      <L a="Mix-up one." b="Mix-up two.">
        {(t, a) => <Myth t={t} a={a} n={1} myth="The clot stops the bleeding first" fact="Squeeze → plug → glue. The clot is third" visual={<Half h={370}><ThreeX show={3} hot={t > a + 5 ? 2 : -1} /></Half>} />}
      </L>
      <L a="Mix-up two." b="Mix-up three.">
        {(t, a) => <Myth t={t} a={a} n={2} myth="Platelets are small cells" fact="Fragments of a megakaryocyte" visual={<MegaX w={900} t={t} p={1} lab={{ mk: 1, pl: 1 }} />} />}
      </L>
      <L a="Mix-up three." b="Mix-up four.">
        {(t, a) => <Myth t={t} a={a} n={3} myth="Thrombin makes fibrinogen" fact="Thrombin turns fibrinogen INTO fibrin" visual={<ConvertX w={900} hot={t > a + 5} />} />}
      </L>
      <L a="Mix-up four." b="Mix-up five.">
        {(t, a) => <Myth t={t} a={a} n={4} myth="The intrinsic pathway is the fast one" fact="Extrinsic: seconds · Intrinsic: minutes" visual={<SpeedX w={900} hot />} />}
      </L>
      <L a="Mix-up five." b="That's the whole story.">
        {(t, a) => <Myth t={t} a={a} n={5} myth="A healed scar is as strong as skin" fact="At most about 80% of the original" visual={<SkinX w={900} t={t} scar={1} />} />}
      </L>
      <L a="That's the whole story." b={chE(8) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}><Big size={92}>The whole story</Big></div>
            <div style={abs(10, 130)}><ThreeX show={ramp(t, a + 0.5, a + 5) * 3} /></div>
            <div style={abs(300, 600, pop(t, a + 6))}><Card bg={C.forest} size={50}>… then a year of rebuilding</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 9. QUIZ + OUTRO ===================== */
const QuizQ: React.FC<{ q: string; n: number; ans: string; a: Cue; b: Cue; cd: Cue; ansCue: Cue; visual: (t: number) => React.ReactNode }> = ({ q, n, ans, a, b, cd, ansCue, visual }) => (
  <L a={a} b={b}>
    {(t, A) => {
      const c0 = cv(cd), c1 = cv(ansCue);
      const k = t < c0 + 0.75 ? 3 : t < c0 + 1.4 ? 2 : t < c0 + 2.0 ? 1 : 0;
      const showAns = t >= c1 - 0.05;
      return (
        <>
          <div style={abs(10, 10)}>{visual(t)}</div>
          <div style={abs(X + 60, 20)}><Big size={64} color={C.red}>QUESTION {n}</Big></div>
          <div style={abs(X + 60, 110, { width: 780, ...pop(t, A + 0.1) })}><Card bg={C.forest} size={48}>{q}</Card></div>
          {!showAns && t >= c0 - 0.1 && <div style={abs(X + 230, 400)}><Ring size={280} p={ramp(t, c0, c0 + 2.2, 1, 0)} label={String(Math.max(1, k))} /></div>}
          {showAns && <div style={abs(X + 60, 420, { width: 780, ...pop(t, c1) })}><Card bg={C.matcha} size={56}>✓ {ans}</Card></div>}
        </>
      );
    }}
  </L>
);
export const SQuiz: React.FC = () => {
  const s = chS(9);
  return (
    <Stage a={s - 0.2} b={END}>
      <L a="Quick quiz." b="Question one.">
        {(t, a) => (<>
          <div style={abs(40, 40, { width: 1100 })}><Big size={150}>Quick <Mk p={ramp(t, a + 0.3, a + 1.3)}>quiz</Mk></Big></div>
          <div style={abs(40, 330, { width: 1000, ...pop(t, a + 0.6) })}><Card bg={C.matcha} size={60}>3 questions · 5 seconds each</Card></div>
          <div style={abs(1250, 80 + bob(t))}><BDrop w={340} /></div>
        </>)}
      </L>
      <QuizQ n={1} q="What is the first step of hemostasis?" ans="Vascular spasm: the squeeze" a="Question one." b="Question two." cd={ts("Three. Two. One.", 1)} ansCue="The vascular spasm." visual={(t) => { const c = ts("The vascular spasm."); return <Half h={370}><ThreeX show={3} hot={t >= c - 0.05 ? 0 : -1} /></Half>; }} />
      <QuizQ n={2} q="Which protein does thrombin turn into fibrin?" ans="Fibrinogen" a="Question two." b="Question three." cd={ts("Three. Two. One.", 2)} ansCue="Fibrinogen." visual={(t) => { const c = ts("Fibrinogen."); return <ConvertX w={900} hot={t >= c - 0.05} />; }} />
      <QuizQ n={3} q="Which pathway starts when damaged cells release tissue factor?" ans="The extrinsic pathway" a="Question three." b="If you got three" cd={ts("Three. Two. One.", 3)} ansCue="The extrinsic pathway." visual={(t) => { const c = ts("The extrinsic pathway."); return <SpeedX w={900} hot={t >= c - 0.05} />; }} />
      <L a="If you got three" b={END}>
        {(t) => (
          <>
            <div style={abs(80, 100 + bob(t))}><BDrop w={300} /></div>
            <div style={abs(620, 20, pop(t, ts("For the printable")))}>
              <div style={{ background: C.forest, color: C.paper, borderRadius: 40, padding: "26px 36px", fontFamily: FONT, fontWeight: 800, width: 1000, boxShadow: "0 14px 0 rgba(31,42,20,0.2)" }}>
                <div style={{ fontSize: 40, color: C.banana, letterSpacing: 3 }}>FREE PDF</div>
                <div style={{ fontSize: 68, lineHeight: 1.05 }}>10 anatomy cheat sheets</div>
                <div style={{ fontSize: 40, color: C.matchaLight }}>link in the description</div>
              </div>
            </div>
            <div style={abs(620, 290, pop(t, ts("Next video, a quiz")))}><Card bg={C.red} size={50}>NEXT: Arteries of the arm quiz</Card></div>
            <div style={abs(620, 440, { width: 1080, ...pop(t, ts("And tell me")) })}><Card bg={C.banana} color={C.forest} size={48}>Comment: which of the 5 mix-ups did you get wrong?</Card></div>
            <div style={abs(620, 630, pop(t, ts("And tell me") + 3))}><Card bg={C.matcha} size={46}>Follow Book Plume Anatomy</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

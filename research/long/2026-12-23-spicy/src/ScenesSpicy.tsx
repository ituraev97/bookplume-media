import React from "react";
import { C, FONT, ramp, useT } from "./kit";
import { Stage } from "./Chrome16";
import { CHAPTERS, END } from "./timeline";
import { ts } from "./cues";
import { Chili, FaceFront, Gate, Head, OilWater, Path5, Ring, Thermo, TongueTop } from "./IllusSpicy";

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
  <div style={{ ...pop(t, t0), display: "inline-block", background: bg, color, border: `3px solid ${C.forest}`, borderRadius: 999, padding: "8px 26px 10px", fontFamily: FONT, fontWeight: 800, fontSize: size, margin: "0 12px 14px 0" }}>{children}</div>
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
const HW = 700;
const X = 840;
const R = (x: number): React.CSSProperties => abs(X + 60, x, { width: 900 });
const loop = (t: number, t0: number, per = 6) => {
  const c = (((t - t0) % per) + per) % per;
  return ramp(c, 0.5, 2.2) * (1 - ramp(c, per * 0.5, per * 0.5 + 1.8));
};

/* A-delta (fast, thin myelin) and C (slow, unmyelinated) fibres */
const Fibers: React.FC<{ t: number; hl?: "A" | "C" | "" }> = ({ t, hl = "" }) => {
  const f = (k: number, sp: number) => ((t * sp + k) % 1);
  const a = f(0, 0.55), c = f(0, 0.14);
  return (
    <svg width={760} height={520} viewBox="0 0 760 520">
      <text x={20} y={60} fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.forest}>A-delta · fast, sharp</text>
      <g opacity={hl === "C" ? 0.3 : 1}>
        <line x1={30} y1={130} x2={730} y2={130} stroke="#B8821E" strokeWidth={10} strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={70 + i * 130} y={110} width={96} height={40} rx={20} fill="#F2D14E" stroke="#B8821E" strokeWidth={5} />)}
        <circle cx={30 + 700 * a} cy={130} r={18} fill="#FF3B2F" stroke="#fff" strokeWidth={5} />
      </g>
      <text x={20} y={290} fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.forest}>C · slow, deep burn</text>
      <g opacity={hl === "A" ? 0.3 : 1}>
        <line x1={30} y1={360} x2={730} y2={360} stroke="#8FA86A" strokeWidth={6} strokeLinecap="round" />
        <circle cx={30 + 700 * c} cy={360} r={18} fill="#FF3B2F" stroke="#fff" strokeWidth={5} />
      </g>
      <text x={20} y={470} fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.matchaDark}>{hl === "C" ? "unmyelinated" : hl === "A" ? "thin myelin sheath" : "myelin = faster"}</text>
    </svg>
  );
};

/* ===================== 0. INTRO ===================== */
export const SIntro: React.FC = () => (
  <Stage a={-1} b={chE(0) - 0.1}>
    <L a={-1} b="Here's the surprise">
      {(t) => (
        <>
          <div style={abs(120, 80)}><Chili w={560} rot={Math.sin(t * 1.3) * 6} /></div>
          <div style={abs(X, 40, { width: 960 })}><Big size={104}>What happens when you eat something <Mk p={ramp(t, 0.5, 1.5)}>spicy?</Mk></Big></div>
          <div style={abs(X, 500, pop(t, 2))}><Card size={46}>Second by second, <span style={{ color: C.banana }}>inside your body</span></Card></div>
        </>
      )}
    </L>
    <L a="Here's the surprise" b="Your taste buds">
      {(t, a) => (
        <>
          <div style={abs(120, 80)}><Chili w={560} /></div>
          <div style={abs(X, 80, { width: 960 })}><Big size={150}><Mk p={ramp(t, a + 0.5, a + 1.6)}>Spicy</Mk> is not a taste</Big></div>
        </>
      )}
    </L>
    <L a="Your taste buds" b="The burn from a chili">
      {(t, a) => (
        <>
          <div style={abs(30, 60)}><TongueTop w={560} zones={{}} pap={{ fili: 1, fungi: 1, vall: 1 }} /></div>
          <div style={abs(X, 20, { width: 960 })}>
            {["sweet", "salty", "sour", "bitter", "umami"].map((m, i) => <Chip key={m} t={t} t0={a + 1.2 + i * 0.7} bg={i % 2 ? C.card : C.banana} size={52}>{m}</Chip>)}
          </div>
          <div style={abs(X, 380, pop(t, a + 5.4))}><Card bg={C.red} size={70}>heat? ✕ not on the list</Card></div>
        </>
      )}
    </L>
    <L a="The burn from a chili" b="So how does">
      {(t, a) => (
        <>
          <div style={abs(180, 40)}><Thermo w={460} p={0} /></div>
          <div style={abs(X, 90, pop(t, a + 0.6))}><Card bg={C.red} size={60}>The burn = your pain system sounding an alarm</Card></div>
          <div style={abs(X, 360, pop(t, a + 3.2))}><Stat t={t} t0={a + 3.2} big="no heat" small="about a temperature that isn't there" w={760} /></div>
        </>
      )}
    </L>
    <L a="So how does" b="We'll follow">
      {(t, a) => (
        <>
          <div style={abs(80, 0)}><FaceFront w={560} react={ramp(t, a + 2, a + 4)} t={t} lab={{ nose: ramp(t, a + 4.5, a + 5) }} /></div>
          <div style={abs(X, 60, { width: 960 })}><Big size={84}>How can a <Mk p={ramp(t, a + 0.4, a + 1.4)}>plant chemical</Mk> fool your nerves?</Big></div>
          <div style={abs(X, 430, pop(t, a + 4.2))}><Card bg={C.matcha} size={56}>…and why does your nose run?</Card></div>
        </>
      )}
    </L>
    <L a="We'll follow" b="You'll also get">
      {(t, a) => (
        <>
          <div style={abs(120, 80)}><Chili w={520} /></div>
          <div style={abs(X, 60)}><Stat t={t} t0={a + 0.6} big="1 bite" small="second by second" w={700} /></div>
          <div style={abs(X, 330, { width: 960 })}>
            {["tongue", "nerve ending", "trigeminal nerve", "face"].map((m, i) => <Chip key={m} t={t} t0={a + 2.5 + i * 0.8} bg={i % 2 ? C.card : C.banana}>{m}</Chip>)}
          </div>
          <div style={abs(X, 520, pop(t, a + 6.5))}><Stat t={t} t0={a + 6.5} big="3" small="question quiz at the end" bg={C.matcha} w={700} /></div>
        </>
      )}
    </L>
    <L a="You'll also get" b={chE(0) - 0.2}>
      {(t, a) => (
        <>
          <div style={abs(60, 60)}><Stat t={t} t0={a + 0.4} big="4" small="memory tricks for your exam" w={780} /></div>
          <div style={abs(60, 360, { width: 1500 })}>
            {["Filiform Feels only", "Front 7 · Back 9 · Throat 10", "Lingual feels · Chorda tastes", "Delta darts · C simmers", "Standing Room Only"].map((m, i) => <Chip key={m} t={t} t0={a + 1.4 + i * 0.5} bg={i % 2 ? C.card : C.banana} size={38}>{m}</Chip>)}
          </div>
        </>
      )}
    </L>
  </Stage>
);

/* ===================== 1. NOT A TASTE ===================== */
export const SNot: React.FC = () => {
  const s = chS(1);
  return (
    <Stage a={s - 0.2} b={chE(1) - 0.1}>
      <L a="Second zero." b="The chemical that">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.25} brain={0} lab={{ tongue: ramp(t, a + 2, a + 2.5) }} hl="tongue" /></div>
            <div style={abs(X + 60, 40)}><Stat t={t} t0={a + 0.3} big="0 s" small="a chili lands on your tongue" w={800} /></div>
            <div style={abs(1330, 340)}><Chili w={300} rot={Math.sin(t * 2) * 8} /></div>
          </>
        )}
      </L>
      <L a="The chemical that" b="It's an oily molecule">
        {(t, a) => (
          <>
            <div style={abs(140, 100)}><Chili w={520} /></div>
            <div style={abs(X, 100, { width: 960 })}><Big size={120}><Mk p={ramp(t, a + 0.4, a + 1.4)}>capsaicin</Mk></Big></div>
            <div style={abs(X, 330, pop(t, a + 1.6))}><Card bg={C.card} color={C.forest} size={50} style={{ border: `4px solid ${C.line}` }}>The chemical that matters</Card></div>
          </>
        )}
      </L>
      <L a="It's an oily molecule" b="Now here's the question">
        {(t, a) => (
          <>
            <div style={abs(80, 40)}><div style={{ width: 640, height: 560 }}><OilWater w={640} mode="water" p={0} t={t} /></div></div>
            <div style={abs(X + 60, 60, pop(t, a + 0.5))}><Card bg={C.forest} size={54}>An oily molecule made by the plant</Card></div>
            <div style={abs(X + 60, 270, pop(t, a + 3))}><Card bg={C.red} size={54}>Active ingredient in pepper spray</Card></div>
          </>
        )}
      </L>
      <L a="Now here's the question" b="The textbook answer">
        {(t, a) => (
          <div style={abs(120, 160, { width: 1600 })}>
            <Big size={150}>Is the burn <Mk p={ramp(t, a + 0.8, a + 1.8)}>a taste?</Mk></Big>
          </div>
        )}
      </L>
      <L a="The textbook answer" b="Taste is carried">
        {(t, a) => (
          <div style={abs(300, 100)}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 420, color: C.red, ...pop(t, a + 0.3) }}>NO</div></div>
        )}
      </L>
      <L a="Taste is carried" b="Burning, touch">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.1} brain={0} nerves={ramp(t, a + 1, a + 2)} lab={{ n7: ramp(t, a + 2.2, a + 2.6), n910: ramp(t, a + 3.2, a + 3.6) }} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={64} color={C.matchaDark}>TASTE NERVES</Big></div>
            <div style={abs(X + 60, 170, { width: 900 })}>
              {[["VII", "facial"], ["IX", "glossopharyngeal"], ["X", "vagus"]].map(([n, nm], i) => <div key={n} style={{ marginBottom: 14 }}><Chip t={t} t0={a + 2.2 + i * 1.0} bg={C.banana} size={52}>{n} · {nm}</Chip></div>)}
            </div>
          </>
        )}
      </L>
      <L a="Burning, touch" b="Researchers call">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.1} brain={0} nerves={1} lab={{ n5: ramp(t, a + 2.5, a + 3) }} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={64} color={C.red}>BURN · TOUCH · TEMPERATURE</Big></div>
            <div style={abs(X + 60, 250, pop(t, a + 3.2))}><Card bg={C.red} size={70}>V · trigeminal nerve</Card></div>
          </>
        )}
      </L>
      <L a="Researchers call" b="Even the two">
        {(t, a) => (
          <>
            <div style={abs(X - 600, 40, { width: 1500 })}><Big size={140}><Mk p={ramp(t, a + 0.4, a + 1.4)}>chemesthesis</Mk></Big></div>
            <div style={abs(X - 600, 300, pop(t, a + 2))}><Card bg={C.forest} size={52}>A chemical triggering your <span style={{ color: C.banana }}>touch and pain nerves</span> — not your taste buds</Card></div>
          </>
        )}
      </L>
      <L a="Even the two" b="So the chili">
        {(t, a) => (
          <>
            <div style={abs(60, 60, pop(t, a + 0.3))}><Card bg={C.banana} color={C.forest} size={50} style={{ width: 760 }}>TASTE lane<br />VII · IX · X → solitary nucleus</Card></div>
            <div style={abs(60, 330, pop(t, a + 1.6))}><Card bg={C.red} size={50} style={{ width: 760 }}>BURN lane<br />V → trigeminal nuclei</Card></div>
            <div style={abs(940, 120)}><Big size={90} color={C.matchaDark}>mostly separate in the brain</Big></div>
          </>
        )}
      </L>
      <L a="So the chili" b={chE(1) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.1} brain={0} nerves={1} lab={{ n5: 1 }} /></div>
            <div style={abs(X + 60, 120, pop(t, a + 0.3))}><Card bg={C.forest} size={56}>The chili talks to a different part of the tongue’s wiring</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 2. THE TONGUE ===================== */
export const STongue: React.FC = () => {
  const s = chS(2);
  const TL = (t: number, extra: React.ComponentProps<typeof TongueTop>) => <div style={abs(40, -20)}><TongueTop w={600} {...extra} /></div>;
  return (
    <Stage a={s - 0.2} b={chE(2) - 0.1}>
      <L a="Seconds zero to one." b="The top surface">
        {(t, a) => (<>{TL(t, { pap: { fili: 0, fungi: 0, vall: 0 } })}<div style={abs(X + 100, 100)}><Stat t={t} t0={a + 0.3} big="0–1 s" small="the tongue itself" w={700} /></div></>)}
      </L>
      <L a="The top surface" b="There are four">
        {(t, a) => (<>{TL(t, { pap: { fili: ramp(t, a + 1, a + 2), fungi: 0, vall: 0 } })}<div style={abs(X + 100, 100, pop(t, a + 0.5))}><Card size={56}>Covered in tiny bumps called <span style={{ color: C.banana }}>papillae</span></Card></div></>)}
      </L>
      <L a="There are four" b="The filiform ones">
        {(t, a) => (
          <>
            {TL(t, { pap: { fili: 1, fungi: ramp(t, a + 2, a + 2.6), vall: ramp(t, a + 3, a + 3.6) } })}
            <div style={abs(X + 100, 60, { width: 900 })}>
              {["Filiform", "Fungiform", "Vallate", "Foliate"].map((m, i) => <div key={m}><Chip t={t} t0={a + 1.4 + i * 0.8} bg={i === 0 ? C.card : C.banana} size={58}>{m}</Chip></div>)}
            </div>
          </>
        )}
      </L>
      <L a="The filiform ones" b="They have no taste">
        {(t, a) => (<>{TL(t, { pap: { fili: 1, fungi: 0.3, vall: 0.3 }, lab: { fili: ramp(t, a + 0.6, a + 1) } })}<div style={abs(X + 100, 100, pop(t, a + 0.8))}><Card size={54}>Filiform: the smallest, the most numerous, <span style={{ color: C.banana }}>purely mechanical</span></Card></div></>)}
      </L>
      <L a="They have no taste" b="Here's the trick. Filiform">
        {(t, a) => (
          <>
            {TL(t, { pap: { fili: 1, fungi: 1, vall: 1 }, lab: { fili: 1, fungi: ramp(t, a + 2, a + 2.4), vall: ramp(t, a + 2.6, a + 3) } })}
            <div style={abs(X + 100, 80, pop(t, a + 0.4))}><Card bg={C.red} size={56}>Filiform: no taste buds ✕</Card></div>
            <div style={abs(X + 100, 280, pop(t, a + 2))}><Card bg={C.matcha} size={56}>Fungiform · vallate · foliate: taste buds ✓</Card></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Filiform" b="Now the wiring">
        {(t, a) => (<>{TL(t, { pap: { fili: 1, fungi: 1, vall: 1 } })}<div style={abs(X + 100, 80)}><Mnem t={t} t0={a} items={[["Filiform", "no taste buds"], ["Feels", "touch only"]]} step={0.7} w={820} /></div></>)}
      </L>
      <L a="Now the wiring" b="The back third sends">
        {(t, a) => (<>{TL(t, { zones: { v7: ramp(t, a + 0.6, a + 1.2) }, lab: { vii: ramp(t, a + 1.4, a + 1.8) }, pap: { fili: 0.5, fungi: 0.5, vall: 0.5 } })}<div style={abs(X + 100, 80, pop(t, a + 0.8))}><Card bg={C.banana} color={C.forest} size={54}>Front ⅔ · taste<br />chorda tympani → CN VII</Card></div></>)}
      </L>
      <L a="The back third sends" b="And a few taste buds">
        {(t, a) => (<>{TL(t, { zones: { v7: 0.6, v9: ramp(t, a + 0.4, a + 1) }, lab: { vii: 0.6, ix: ramp(t, a + 1, a + 1.4) }, pap: { fili: 0.5, fungi: 0.5, vall: 1 } })}<div style={abs(X + 100, 80, pop(t, a + 0.5))}><Card bg={C.matcha} size={54}>Back ⅓ · taste<br />glossopharyngeal → CN IX</Card></div></>)}
      </L>
      <L a="And a few taste buds" b="Here's the trick. Front">
        {(t, a) => (<>{TL(t, { zones: { v7: 0.5, v9: 0.5, v10: ramp(t, a + 0.6, a + 1.2) }, lab: { vii: 0.5, ix: 0.5, x: ramp(t, a + 1.2, a + 1.6) }, pap: { fili: 0.5, fungi: 0.5, vall: 0.5 } })}<div style={abs(X + 100, 80, pop(t, a + 0.6))}><Card bg="#7C4DC4" size={54}>Near the epiglottis · taste<br />vagus → CN X</Card></div></>)}
      </L>
      <L a="Here's the trick. Front" b="Plain touch">
        {(t, a) => (<>{TL(t, { zones: { v7: 1, v9: 1, v10: 1 }, lab: { vii: 1, ix: 1, x: 1 } })}<div style={abs(X + 100, 80)}><Mnem t={t} t0={a} items={[["Front", "→ VII"], ["Back", "→ IX"], ["Throat", "→ X"]]} step={0.8} w={820} /></div></>)}
      </L>
      <L a="Plain touch" b="The back third uses">
        {(t, a) => (<>{TL(t, { zones: { lingual: ramp(t, a + 0.6, a + 1.2) }, lab: { lingual: ramp(t, a + 1.4, a + 1.8) }, pap: { fili: 0.6, fungi: 0.4, vall: 0.4 } })}<div style={abs(X + 100, 60, pop(t, a + 0.8))}><Card bg="#2F7BEA" size={52}>Touch &amp; temperature, front ⅔<br />lingual nerve · branch of V₃</Card></div></>)}
      </L>
      <L a="The back third uses" b="Here's the trick. Lingual">
        {(t, a) => (<>{TL(t, { zones: { v9: ramp(t, a + 0.4, a + 1) }, lab: { ix: ramp(t, a + 1, a + 1.4) }, pap: { fili: 0.5, fungi: 0.5, vall: 1 } })}<div style={abs(X + 100, 80, pop(t, a + 0.5))}><Card bg={C.matcha} size={54}>Back ⅓: CN IX does <span style={{ color: C.banana }}>both</span> jobs</Card></div></>)}
      </L>
      <L a="Here's the trick. Lingual" b="So the burn">
        {(t, a) => (<>{TL(t, { zones: { v7: 0.6, lingual: 0.6 }, lab: { lingual: 1, vii: 1 } })}<div style={abs(X + 100, 80)}><Mnem t={t} t0={a} items={[["Lingual", "feels"], ["Chorda", "tastes"]]} step={0.8} w={820} /></div></>)}
      </L>
      <L a="So the burn" b={chE(2) - 0.2}>
        {(t, a) => (<>{TL(t, { zones: { lingual: 0.8 }, lab: { lingual: 1 } })}<div style={abs(X + 100, 120, pop(t, a + 0.5))}><Card bg={C.red} size={56}>The burn rides the <span style={{ color: C.banana }}>touch &amp; temperature</span> wires, not the taste wires</Card></div></>)}
      </L>
    </Stage>
  );
};

/* ===================== 3. THE FAKE FIRE ===================== */
export const SGate: React.FC = () => {
  const s = chS(3);
  const G = (t: number, p: React.ComponentProps<typeof Gate>) => <div style={abs(20, 20)}><Gate w={820} t={t} {...p} /></div>;
  const R2 = (n: number, t: number, a: number, bg: string, size: number, body: React.ReactNode) => <div style={abs(1000, n, { width: 780, ...pop(t, a) })}><Card bg={bg} size={size}>{body}</Card></div>;
  return (
    <Stage a={s - 0.2} b={chE(3) - 0.1}>
      <L a="Seconds one to three." b="Its surface carries">
        {(t, a) => (<>{G(t, { lab: { out: ramp(t, a + 1, a + 1.4), mem: ramp(t, a + 1.8, a + 2.2), inn: ramp(t, a + 2.6, a + 3) } })}{R2(60, t, a + 0.3, C.forest, 54, <>Zoom in on <span style={{ color: C.banana }}>one nerve ending</span></>)}</>)}
      </L>
      <L a="Its surface carries" b="TRPV one is an ion">
        {(t, a) => (<>{G(t, { lab: { gate: ramp(t, a + 1.2, a + 1.8) } })}<div style={abs(1000, 60)}><Big size={140} color={"#4A2A8A"}>TRPV1</Big></div>{R2(280, t, a + 1.5, C.banana, 46, <span style={{ color: C.forest }}>a protein on the nerve ending’s surface</span>)}</>)}
      </L>
      <L a="TRPV one is an ion" b="Its job in everyday">
        {(t, a) => (<>{G(t, { lab: { gate: 1 } })}{R2(60, t, a + 0.5, C.forest, 54, <>An <span style={{ color: C.banana }}>ion channel</span> — a tiny gate</>)}{R2(260, t, a + 2.5, C.card, 52, <span style={{ color: C.forest }}>normally closed</span>)}</>)}
      </L>
      <L a="Its job in everyday" b="That's about one hundred">
        {(t, a) => (<>{G(t, { heat: ramp(t, a + 3, a + 4), open: ramp(t, a + 6, a + 7.5), lab: { gate: 1 } })}<div style={abs(1000, 40)}><Stat t={t} t0={a + 0.4} big="heat sensor" small="its everyday job" w={780} /></div><div style={abs(1000, 330)}><Stat t={t} t0={a + 4.6} big="43 °C" small="the gate opens much more past about here" bg={C.red} w={780} /></div></>)}
      </L>
      <L a="That's about one hundred" b="Capsaicin fits">
        {(t, a) => (<>{G(t, { heat: 1, open: 1, lab: { gate: 1 } })}<div style={abs(1000, 80)}><Stat t={t} t0={a + 0.3} big="≈ 110 °F" small="where hot food starts to hurt" bg={C.red} w={780} /></div></>)}
      </L>
      <L a="Capsaicin fits" b="When it binds">
        {(t, a) => (<>{G(t, { cap: ramp(t, a + 0.6, a + 2.2), lab: { gate: 1 } })}{R2(80, t, a + 0.4, C.forest, 60, <>capsaicin fits the gate <span style={{ color: C.banana }}>like a key</span></>)}</>)}
      </L>
      <L a="When it binds" b="That makes an electrical">
        {(t, a) => (<>{G(t, { cap: 1, open: ramp(t, a + 1.2, a + 2.2), lab: { gate: 1 } })}{R2(60, t, a + 0.4, C.forest, 50, <>Gate swings open</>)}{R2(240, t, a + 2.6, C.matcha, 54, <>sodium &amp; calcium rush in</>)}</>)}
      </L>
      <L a="That makes an electrical" b="Your mouth isn't hot">
        {(t, a) => (<>{G(t, { cap: 1, open: 1, lab: { fire: ramp(t, a + 1.5, a + 2) } })}{R2(120, t, a + 0.5, C.red, 64, <>The nerve fires</>)}</>)}
      </L>
      <L a="Your mouth isn't hot" b="That's why a chili">
        {(t, a) => (<>{G(t, { cap: 1, open: 1 })}<div style={abs(1000, 40)}><Stat t={t} t0={a + 0.4} big="same temp" small="your mouth isn’t hotter" w={780} /></div><div style={abs(1000, 330)}><Stat t={t} t0={a + 2} big="gate open" small="as if it were" bg={C.red} w={780} /></div></>)}
      </L>
      <L a="That's why a chili" b="By the way">
        {(t, a) => (
          <>
            <div style={abs(80, 80)}><Chili w={420} /></div>
            <div style={abs(560, 200)}><Big size={120} color={C.red}>=</Big></div>
            <div style={abs(780, 120)}><Thermo w={420} p={0} /></div>
            <div style={abs(1250, 80, { width: 560 })}><Card bg={C.forest} size={56}>hot soup and a hot pepper send the <span style={{ color: C.banana }}>same message</span></Card></div>
          </>
        )}
      </L>
      <L a="By the way" b="Which fibers">
        {(t, a) => (<>
          <div style={abs(120, 60)}><Stat t={t} t0={a + 1} big="1997" small="the capsaicin receptor channel identified" w={800} /></div>
          <div style={abs(120, 380)}><Stat t={t} t0={a + 5} big="2021" small="Nobel Prize: how we sense temperature and touch" bg={C.red} w={1100} /></div>
        </>)}
      </L>
      <L a="Which fibers" b="A delta fibers">
        {(t, a) => (<><div style={abs(40, 80)}><Fibers t={t} /></div>{R2(80, t, a + 0.4, C.forest, 54, <>Two kinds of <span style={{ color: C.banana }}>pain fibers</span> carry TRPV1</>)}</>)}
      </L>
      <L a="A delta fibers" b="C fibers are">
        {(t, a) => (<><div style={abs(40, 80)}><Fibers t={t} hl="A" /></div>{R2(80, t, a + 0.4, C.banana, 54, <span style={{ color: C.forest }}>A-delta: thin myelin → fast<br />sharp first jab</span>)}</>)}
      </L>
      <L a="C fibers are" b="Here's the trick. Delta">
        {(t, a) => (<><div style={abs(40, 80)}><Fibers t={t} hl="C" /></div>{R2(80, t, a + 0.4, C.red, 54, <>C: unmyelinated → slow<br />long deep burn</>)}</>)}
      </L>
      <L a="Here's the trick. Delta" b="The nerve ending also">
        {(t, a) => (<><div style={abs(40, 80)}><Fibers t={t} /></div><div style={abs(900, 100)}><Mnem t={t} t0={a} items={[["Delta", "darts"], ["C", "simmers"]]} step={0.8} w={820} size={80} /></div></>)}
      </L>
      <L a="The nerve ending also" b="It helps spread">
        {(t, a) => (<>{G(t, { cap: 1, open: 1 })}<div style={abs(1000, 80)}><Stat t={t} t0={a + 0.6} big="substance P" small="a chemical messenger released by the ending" w={780} /></div></>)}
      </L>
      <L a="It helps spread" b={chE(3) - 0.2}>
        {(t, a) => (<>
          <div style={abs(120, 0)}><FaceFront w={560} react={0.5} t={t} /></div>
          {R2(100, t, a + 0.4, C.forest, 54, <>Spreads the signal</>)}
          {R2(280, t, a + 2.2, C.red, 54, <>brief swelling &amp; redness — lips may <span style={{ color: C.banana }}>tingle and flush</span></>)}
        </>)}
      </L>
    </Stage>
  );
};

/* ===================== 4. THE SIGNAL ===================== */
export const SSignal: React.FC = () => {
  const s = chS(4);
  const P = (t: number, p: number, lab = 1) => <div style={abs(30, 40)}><Path5 w={940} p={p} lab={lab} /></div>;
  const F = (t: number, z: { v1?: number; v2?: number; v3?: number }, lab: Record<string, number> = {}) => <div style={abs(120, -10)}><FaceFront w={560} z={z} lab={lab} /></div>;
  const R2 = (n: number, t: number, a: number, bg: string, size: number, body: React.ReactNode) => <div style={abs(1000, n, { width: 780, ...pop(t, a) })}><Card bg={bg} size={size}>{body}</Card></div>;
  return (
    <Stage a={s - 0.2} b={chE(4) - 0.1}>
      <L a="Seconds three to ten." b="The cell bodies">
        {(t, a) => (<>{P(t, ramp(t, a + 0.8, a + 3), ramp(t, a + 0.5, a + 1.5))}{R2(120, t, a + 0.3, C.forest, 58, <>The signal has to <span style={{ color: C.banana }}>travel</span></>)}</>)}
      </L>
      <L a="The cell bodies" b="The trigeminal nerve is">
        {(t, a) => (<>{P(t, 0.25, 1)}{R2(80, t, a + 0.4, C.banana, 54, <span style={{ color: C.forest }}>Cell bodies sit in the trigeminal ganglion — next to the brainstem</span>)}</>)}
      </L>
      <L a="The trigeminal nerve is" b="It has three">
        {(t, a) => (<><div style={abs(20, 0)}><Head w={HW} open={0.1} brain={1} nerves={1} lab={{ n5: ramp(t, a + 0.6, a + 1) }} /></div><div style={abs(X + 60, 60, { width: 900 })}><Big size={110}><Mk p={ramp(t, a + 0.4, a + 1.4)}>CN V</Mk></Big></div><div style={abs(X + 60, 260, pop(t, a + 1.6))}><Card size={52}>The largest cranial nerve</Card></div></>)}
      </L>
      <L a="It has three" b="V one, the">
        {(t, a) => (<>{F(t, { v1: ramp(t, a + 0.6, a + 1.2), v2: ramp(t, a + 1.2, a + 1.8), v3: ramp(t, a + 1.8, a + 2.4) })}<div style={abs(1000, 100, { width: 780 })}><Big size={150}><Mk p={ramp(t, a + 0.3, a + 1.3)}>3</Mk> sensory branches</Big></div></>)}
      </L>
      <L a="V one, the" b="V two, the">
        {(t, a) => (<>{F(t, { v1: 1 }, { v1: ramp(t, a + 0.4, a + 0.8) })}{R2(100, t, a + 0.3, C.banana, 56, <span style={{ color: C.forest }}>V₁ ophthalmic<br />forehead &amp; eye</span>)}</>)}
      </L>
      <L a="V two, the" b="V three, the">
        {(t, a) => (<>{F(t, { v1: 0.3, v2: 1 }, { v2: ramp(t, a + 0.4, a + 0.8) })}{R2(100, t, a + 0.3, C.matcha, 56, <>V₂ maxillary<br />mid-face, upper teeth &amp; lip</>)}</>)}
      </L>
      <L a="V three, the" b="Only V three">
        {(t, a) => (<>{F(t, { v1: 0.3, v2: 0.3, v3: 1 }, { v3: ramp(t, a + 0.4, a + 0.8) })}{R2(100, t, a + 0.3, "#2F7BEA", 56, <>V₃ mandibular<br />lower face, lower teeth, front of tongue</>)}</>)}
      </L>
      <L a="Only V three" b="Here's the trick. Standing">
        {(t, a) => (<>{F(t, { v3: 1 }, { v3: 1 })}{R2(100, t, a + 0.3, C.forest, 56, <>Only V₃ also has a <span style={{ color: C.banana }}>motor</span> job</>)}{R2(320, t, a + 1.2, C.card, 52, <span style={{ color: C.forest }}>chewing</span>)}</>)}
      </L>
      <L a="Here's the trick. Standing" b="For a bite of chili">
        {(t, a) => (<>{F(t, { v1: 1, v2: 1, v3: 1 })}<div style={abs(960, 60)}><Mnem t={t} t0={a} items={[["Standing", "V₁ · superior orbital fissure"], ["Room", "V₂ · foramen Rotundum"], ["Only", "V₃ · foramen Ovale"]]} step={1.1} w={880} size={56} /></div></>)}
      </L>
      <L a="For a bite of chili" b="The signal enters">
        {(t, a) => (<>{F(t, { v2: 1, v3: 1 }, { v2: 1, v3: 1 })}{R2(100, t, a + 0.4, C.red, 52, <>Chili in the mouth:<br />V₂ upper lip &amp; teeth<br />V₃ lower lip &amp; tongue</>)}</>)}
      </L>
      <L a="The signal enters" b="From there, it's relayed">
        {(t, a) => (<>{P(t, 0.5 * ramp(t, a, a + 4) + 0.25, 1)}{R2(100, t, a + 0.4, C.forest, 52, <>Brainstem: the <span style={{ color: C.banana }}>spinal trigeminal nucleus</span><br />processes face pain &amp; temperature</>)}</>)}
      </L>
      <L a="From there, it's relayed" b="That whole trip">
        {(t, a) => (<>{P(t, 0.5 + 0.5 * ramp(t, a + 0.3, a + 4.5), 1)}{R2(100, t, a + 0.4, C.forest, 52, <>Thalamus → <span style={{ color: C.banana }}>sensory cortex</span><br />maps exactly where it hurts</>)}</>)}
      </L>
      <L a="That whole trip" b="And the TRPV one gate">
        {(t, a) => (<>{P(t, 1, 1)}<div style={abs(1000, 100)}><Stat t={t} t0={a + 0.4} big="< 1 s" small="a fraction of a second" w={780} /></div></>)}
      </L>
      <L a="And the TRPV one gate" b="A bonus effect">
        {(t, a) => (<>{F(t, { v2: 0.7, v3: 0.7 })}{R2(100, t, a + 0.4, C.forest, 52, <>TRPV1 also sits on neurons serving the <span style={{ color: C.banana }}>lips</span> and the <span style={{ color: C.banana }}>tooth pulp</span></>)}</>)}
      </L>
      <L a="A bonus effect" b="So very spicy food">
        {(t, a) => (<>
          <div style={abs(120, 80)}><TongueTop w={520} /></div>
          <div style={abs(900, 60, { width: 900 })}>
            {["sweet", "bitter", "sour", "umami"].map((m, i) => <Chip key={m} t={t} t0={a + 1 + i * 0.7} bg={C.card} size={56}><span style={{ opacity: 0.55 }}>{m} ↓</span></Chip>)}
          </div>
          <div style={abs(900, 330, pop(t, a + 4.5))}><Card bg={C.matcha} size={50}>Studies: lower sensitivity after a dose of capsaicin</Card></div>
        </>)}
      </L>
      <L a="So very spicy food" b={chE(4) - 0.2}>
        {(t, a) => (<>
          <div style={abs(120, 80)}><TongueTop w={520} /></div>
          <div style={abs(900, 160, pop(t, a + 0.4))}><Card bg={C.forest} size={62}>Very spicy food can make everything else taste a bit <span style={{ color: C.banana }}>quieter</span></Card></div>
        </>)}
      </L>
    </Stage>
  );
};

/* ===================== 5. THE BODY REACTS ===================== */
export const SReact: React.FC = () => {
  const s = chS(5);
  const F = (t: number, a: number, r: number, lab: Record<string, number> = {}) => <div style={abs(120, -10)}><FaceFront w={560} react={r} t={t} lab={lab} /></div>;
  const R2 = (n: number, t: number, a: number, bg: string, size: number, body: React.ReactNode) => <div style={abs(1000, n, { width: 780, ...pop(t, a) })}><Card bg={bg} size={size}>{body}</Card></div>;
  return (
    <Stage a={s - 0.2} b={chE(5) - 0.1}>
      <L a="Minutes one to ten." b="Your brain reads">
        {(t, a) => (<>{F(t, a, ramp(t, a + 2, a + 5))}<div style={abs(1000, 80)}><Stat t={t} t0={a + 0.4} big="1–10 min" small="now your body reacts" w={780} /></div></>)}
      </L>
      <L a="Your brain reads" b="Your nose runs.">
        {(t, a) => (<>{F(t, a, 0.4)}{R2(60, t, a + 0.3, C.red, 56, <>Brain reads: <b>HEAT</b></>)}{R2(230, t, a + 2.5, C.forest, 52, <>→ cool the body down<br />→ flush out the irritant</>)}</>)}
      </L>
      <L a="Your nose runs." b="The irritation">
        {(t, a) => (<>{F(t, a, 1, { nose: ramp(t, a + 0.6, a + 1) })}{R2(60, t, a + 0.3, C.forest, 54, <>Your nose runs</>)}{R2(220, t, a + 2.0, C.banana, 50, <span style={{ color: C.forest }}>Nonallergic <b>gustatory rhinitis</b>:<br />a nerve reflex, not an allergy</span>)}</>)}
      </L>
      <L a="The irritation" b="Your eyes may">
        {(t, a) => (<>{F(t, a, 1, { nose: 1 })}{R2(80, t, a + 0.3, C.forest, 52, <>Irritated lining of nose &amp; mouth → <span style={{ color: C.banana }}>more mucus</span></>)}{R2(300, t, a + 3, C.card, 46, <span style={{ color: C.forest }}>exact pathway: not fully understood</span>)}</>)}
      </L>
      <L a="Your eyes may" b="Many people also">
        {(t, a) => (<>{F(t, a, 1, { eyes: ramp(t, a + 0.4, a + 0.8) })}{R2(100, t, a + 0.3, C.forest, 54, <>Eyes may water — the face &amp; eyes share <span style={{ color: C.banana }}>trigeminal</span> pathways</>)}</>)}
      </L>
      <L a="Many people also" b="It's the same set">
        {(t, a) => (<>{F(t, a, 1, { sweat: ramp(t, a + 0.4, a + 0.8), flush: ramp(t, a + 1.2, a + 1.6) })}{R2(100, t, a + 0.3, C.forest, 56, <>Many people also <span style={{ color: C.banana }}>sweat</span> and <span style={{ color: "#FF9A8A" }}>flush</span>, especially on the face</>)}</>)}
      </L>
      <L a="It's the same set" b="Why do people">
        {(t, a) => (<>{F(t, a, 1, { nose: 1, eyes: 1, sweat: 1, flush: 1 })}{R2(100, t, a + 0.3, C.red, 56, <>Real-heat responses<br />set off by a <span style={{ color: C.banana }}>fake signal</span></>)}</>)}
      </L>
      <L a="Why do people" b="One popular idea">
        {(t, a) => (<><div style={abs(220, 60)}><Chili w={420} /></div><div style={abs(740, 120, { width: 1000 })}><Big size={110}>Why enjoy it? <Mk p={ramp(t, a + 1.2, a + 2.2)}>still debated</Mk></Big></div></>)}
      </L>
      <L a="One popular idea" b="There's one more">
        {(t, a) => (<><div style={abs(220, 60)}><Chili w={420} /></div><div style={abs(740, 120, pop(t, a + 0.4))}><Card bg={C.forest} size={56} style={{ width: 960 }}>A safe thrill: a little danger, no real damage</Card></div><div style={abs(740, 360, pop(t, a + 3.4))}><Card bg={C.card} color={C.red} size={52} style={{ border: `4px solid ${C.red}` }}>a hypothesis — not a fact</Card></div></>)}
      </L>
      <L a="There's one more" b="The channel is overloaded">
        {(t, a) => (<><div style={abs(20, 20)}><Gate w={820} t={t} cap={1} open={1} /></div>{R2(80, t, a + 0.4, C.forest, 54, <>Repeated exposure can <span style={{ color: C.banana }}>desensitize</span> the endings</>)}</>)}
      </L>
      <L a="The channel is overloaded" b="Here's the trick. Run">
        {(t, a) => (<><div style={abs(20, 20)}><Gate w={820} t={t} cap={1} open={1} /></div>{R2(80, t, a + 0.4, C.forest, 52, <>Calcium overload → signal quiets down</>)}{R2(280, t, a + 3.4, C.matcha, 50, <>one explanation why regular chili eaters feel <span style={{ color: C.banana }}>less burn</span></>)}</>)}
      </L>
      <L a="Here's the trick. Run" b={chE(5) - 0.2}>
        {(t, a) => (<>{F(t, a, 1, { nose: 1, eyes: 1, sweat: 1, flush: 1 })}<div style={abs(1000, 60)}><Mnem t={t} t0={a} items={[["Run", "nose runs"], ["Water", "eyes water"], ["Sweat", "face sweats"], ["Flush", "face flushes"]]} step={0.9} w={780} size={62} /></div></>)}
      </L>
    </Stage>
  );
};

/* ===================== 6. WHY WATER FAILS ===================== */
export const SWater: React.FC = () => {
  const s = chS(6);
  const R2 = (n: number, t: number, a: number, bg: string, size: number, body: React.ReactNode) => <div style={abs(900, n, { width: 880, ...pop(t, a) })}><Card bg={bg} size={size}>{body}</Card></div>;
  return (
    <Stage a={s - 0.2} b={chE(6) - 0.1}>
      <L a="Now, the classic" b="Capsaicin is an oily">
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="water" t={t} /></div><div style={abs(900, 100, { width: 900 })}><Big size={96}>Why doesn’t <Mk p={ramp(t, a + 0.8, a + 1.8)}>water</Mk> put out the fire?</Big></div></>)}
      </L>
      <L a="Capsaicin is an oily" b="Think of trying">
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="water" t={t} /></div>{R2(100, t, a + 0.4, C.forest, 56, <>Capsaicin is an <span style={{ color: C.banana }}>oily</span> molecule</>)}{R2(320, t, a + 2.2, C.red, 56, <>It doesn’t dissolve in water</>)}</>)}
      </L>
      <L a="Think of trying" b="Milk contains">
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="water" t={t} /></div>{R2(120, t, a + 0.4, C.card, 52, <span style={{ color: C.forest }}>Like washing a greasy pan with plain water: it just spreads the grease around</span>)}</>)}
      </L>
      <L a="Milk contains" b="A study found">
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="milk" p={ramp(t, a + 3, a + 6)} t={t} /></div>{R2(100, t, a + 0.4, C.matcha, 54, <>Milk has a protein: <span style={{ color: C.banana }}>casein</span></>)}{R2(300, t, a + 2.2, C.forest, 50, <>It can pull capsaicin off — a little like dish soap on grease</>)}</>)}
      </L>
      <L a="A study found" b="Milk substitutes">
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="milk" p={1} t={t} /></div>{R2(120, t, a + 0.4, C.forest, 54, <>Skim and whole milk both worked</>)}{R2(310, t, a + 2.2, C.banana, 54, <span style={{ color: C.forest }}>fat content didn’t matter</span>)}</>)}
      </L>
      <L a="Milk substitutes" b="That's chemistry">
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="water" note="no casein, no grab ✕" t={t} /></div>{R2(120, t, a + 0.4, C.forest, 56, <>Almond &amp; oat milk: <span style={{ color: C.banana }}>no casein</span></>)}</>)}
      </L>
      <L a="That's chemistry" b="Here's the trick. Oil">
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="milk" p={1} t={t} /></div>{R2(80, t, a + 0.4, C.card, 52, <span style={{ color: C.forest }}>Chemistry, not medical advice</span>)}{R2(280, t, a + 2.8, C.matcha, 56, <>Exam idea: capsaicin dissolves in <b>oil</b>, not water</>)}</>)}
      </L>
      <L a="Here's the trick. Oil" b={chE(6) - 0.2}>
        {(t, a) => (<><div style={abs(40, 60)}><OilWater w={780} mode="milk" p={1} t={t} /></div><div style={abs(900, 100)}><Mnem t={t} t0={a} items={[["Oil", "likes oil"], ["Water", "won’t do"]]} step={0.8} w={860} size={80} /></div></>)}
      </L>
    </Stage>
  );
};

/* ===================== 7. EXAM MIX-UPS ===================== */
const Myth: React.FC<{ t: number; a: number; n: number; myth: string; fact: string; visual: React.ReactNode }> = ({ t, a, n, myth, fact, visual }) => (
  <>
    <div style={abs(20, 0)}>{visual}</div>
    <div style={abs(X + 60, 10, { width: 900 })}><Big size={70} color={C.red}>MIX-UP {n}</Big></div>
    <div style={abs(X + 60, 120, pop(t, a + 0.6))}><Card bg={C.card} color={C.forest} size={46} style={{ border: `4px solid ${C.red}` }}>✗ {myth}</Card></div>
    <div style={abs(X + 60, 360, pop(t, a + 3.0))}><Card bg={C.matcha} size={50}>✓ {fact}</Card></div>
  </>
);
export const SMix: React.FC = () => {
  const s = chS(7);
  return (
    <Stage a={s - 0.2} b={chE(7) - 0.1}>
      <L a="Now four exam" b="Mix-up one.">
        {(t, a) => (<><div style={abs(120, 80)}><Chili w={520} /></div><div style={abs(X + 60, 120, { width: 900 })}><Big size={130}><Mk p={ramp(t, a + 0.3, a + 1.3)}>4</Mk> exam mix-ups</Big></div></>)}
      </L>
      <L a="Mix-up one." b="Mix-up two.">
        {(t, a) => <Myth t={t} a={a} n={1} myth="Spicy is a taste" fact="Burning rides the trigeminal nerve, not taste nerves" visual={<div style={abs(60, 60)}><Chili w={560} /></div>} />}
      </L>
      <L a="Mix-up two." b="Mix-up three.">
        {(t, a) => <Myth t={t} a={a} n={2} myth="Facial nerve tastes the whole tongue" fact="Front ⅔ only (VII). Back ⅓ is IX" visual={<TongueTop w={560} zones={{ v7: 1, v9: ramp(t, a + 3, a + 4) }} lab={{ vii: 1, ix: ramp(t, a + 3.5, a + 4) }} pap={{ fili: 0.4, fungi: 0.4, vall: 0.8 }} />} />}
      </L>
      <L a="Mix-up three." b="Mix-up four.">
        {(t, a) => <Myth t={t} a={a} n={3} myth="Chorda tympani carries touch on the front" fact="That’s the lingual nerve — Lingual feels, Chorda tastes" visual={<TongueTop w={560} zones={{ lingual: 1 }} lab={{ lingual: 1 }} pap={{ fili: 0.4, fungi: 0.4, vall: 0.4 }} />} />}
      </L>
      <L a="Mix-up four." b="One clinical link">
        {(t, a) => <Myth t={t} a={a} n={4} myth="A chili physically burns your tongue" fact="It opens a heat sensor — without raising the temperature" visual={<div style={abs(0, 20)}><Gate w={700} t={t} cap={1} open={1} /></div>} />}
      </L>
      <L a="One clinical link" b={chE(7) - 0.2}>
        {(t, a) => (<>
          <div style={abs(120, -10)}><FaceFront w={560} z={{ v1: 1, v2: 1, v3: 1 }} /></div>
          <div style={abs(X + 160, 40, { width: 900 })}><Big size={78}>Clinical link</Big></div>
          <div style={abs(X + 160, 160, pop(t, a + 0.8))}><Card bg={C.forest} size={50}>Trigeminal nerve = pain from the <span style={{ color: C.banana }}>whole face</span></Card></div>
          <div style={abs(X + 160, 380, pop(t, a + 4))}><Card bg={C.red} size={54}>a classic exam topic</Card></div>
        </>)}
      </L>
    </Stage>
  );
};

/* ===================== 8. QUIZ + OUTRO ===================== */
const QuizQ: React.FC<{ q: string; n: number; ans: string; a: Cue; b: Cue; cd: Cue; ansCue: Cue; visual: (t: number) => React.ReactNode }> = ({ q, n, ans, a, b, cd, ansCue, visual }) => (
  <L a={a} b={b}>
    {(t, A) => {
      const c0 = cv(cd), c1 = cv(ansCue);
      const k = t < c0 + 0.75 ? 3 : t < c0 + 1.4 ? 2 : t < c0 + 2.0 ? 1 : 0;
      const showAns = t >= c1 - 0.05;
      return (
        <>
          <div style={abs(20, 0)}>{visual(t)}</div>
          <div style={abs(X + 60, 20)}><Big size={64} color={C.red}>QUESTION {n}</Big></div>
          <div style={abs(X + 60, 120, { width: 900, ...pop(t, A + 0.1) })}><Card bg={C.forest} size={50}>{q}</Card></div>
          {!showAns && t >= c0 - 0.1 && <div style={abs(X + 230, 400)}><Ring size={280} p={ramp(t, c0, c0 + 2.2, 1, 0)} label={String(Math.max(1, k))} /></div>}
          {showAns && <div style={abs(X + 60, 420, pop(t, c1))}><Card bg={C.matcha} size={60}>✓ {ans}</Card></div>}
        </>
      );
    }}
  </L>
);
export const SQuiz: React.FC = () => {
  const s = chS(8);
  return (
    <Stage a={s - 0.2} b={END}>
      <L a="Quick quiz." b="Question one.">
        {(t, a) => (<>
          <div style={abs(40, 40, { width: 1100 })}><Big size={150}>Quick <Mk p={ramp(t, a + 0.3, a + 1.3)}>quiz</Mk></Big></div>
          <div style={abs(40, 330, { width: 1000, ...pop(t, a + 0.6) })}><Card bg={C.matcha} size={60}>3 questions · 5 seconds each</Card></div>
          <div style={abs(1200, 80)}><Chili w={420} rot={Math.sin(t * 2) * 6} /></div>
        </>)}
      </L>
      <QuizQ n={1} q="Which cranial nerve carries the burning sensation from a chili?" ans="Trigeminal nerve (V)" a="Question one." b="Question two." cd={ts("Three. Two. One.", 1)} ansCue="The trigeminal nerve." visual={(t) => { const c = ts("The trigeminal nerve."); return <FaceFront w={560} z={{ v1: ramp(t, c, c + 0.6), v2: ramp(t, c, c + 0.6), v3: ramp(t, c, c + 0.6) }} />; }} />
      <QuizQ n={2} q="Which nerve carries taste from the front two thirds of the tongue?" ans="Chorda tympani (facial nerve, VII)" a="Question two." b="Question three." cd={ts("Three. Two. One.", 2)} ansCue="The chorda tympani" visual={(t) => { const c = ts("The chorda tympani"); return <TongueTop w={560} zones={{ v7: ramp(t, c, c + 0.6) }} lab={{ vii: ramp(t, c, c + 0.6) }} pap={{ fili: 0.4, fungi: 0.6, vall: 0.4 }} />; }} />
      <QuizQ n={3} q="Which ion channel opens when capsaicin binds?" ans="TRPV1" a="Question three." b="If you got three" cd={ts("Three. Two. One.", 3)} ansCue="TRPV one." visual={(t) => { const c = ts("TRPV one."); return <div style={abs(0, 20)}><Gate w={700} t={t} cap={ramp(t, c, c + 1)} open={ramp(t, c + 0.6, c + 1.4)} /></div>; }} />
      <L a="If you got three" b={END}>
        {(t, a) => (
          <>
            <div style={abs(80, 80)}><Chili w={440} rot={Math.sin(t * 2) * 6} /></div>
            <div style={abs(620, 20, pop(t, ts("For the printable")))}>
              <div style={{ background: C.forest, color: C.paper, borderRadius: 40, padding: "26px 36px", fontFamily: FONT, fontWeight: 800, width: 1000, boxShadow: "0 14px 0 rgba(31,42,20,0.2)" }}>
                <div style={{ fontSize: 40, color: C.banana, letterSpacing: 3 }}>FREE PDF</div>
                <div style={{ fontSize: 68, lineHeight: 1.05 }}>10 anatomy cheat sheets</div>
                <div style={{ fontSize: 40, color: C.matchaLight }}>link in the description</div>
              </div>
            </div>
            <div style={abs(620, 290, pop(t, ts("Next video, we follow")))}><Card bg={C.red} size={50}>NEXT: What happens when you cry</Card></div>
            <div style={abs(620, 440, { width: 1080, ...pop(t, ts("And tell me")) })}><Card bg={C.banana} color={C.forest} size={48}>Comment: which of the 4 mix-ups did you get wrong?</Card></div>
            <div style={abs(620, 630, pop(t, ts("And tell me") + 3))}><Card bg={C.matcha} size={46}>Follow Book Plume Anatomy</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

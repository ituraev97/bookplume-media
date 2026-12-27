import React from "react";
import { C, FONT, ramp, useT } from "./kit";
import { Stage } from "./Chrome16";
import { CHAPTERS, END } from "./timeline";
import { ts, tw } from "./cues";
import { Arrow, COL, Drop, DrainMap, Heart, Node, NodeBox, NoseSide, Onion, Ring, Sob, Speck, TearFilmX } from "./IllusCry";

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
const X = 960;
const bob = (t: number, k = 1) => Math.sin(t * 1.4 * k) * 8;

/* ===== node-chain data ===== */
const REF: Node[] = [
  { id: "r1", title: "Cornea\nnerve endings", sub: "feel the irritant", kind: "sens" },
  { id: "r2", title: "Ciliary nerves", sub: "branches of V1", kind: "sens" },
  { id: "r3", title: "Brainstem", sub: "reflex centre", kind: "mix" },
  { id: "r4", title: "Facial nerve", sub: "cranial nerve VII", kind: "para" },
  { id: "r5", title: "Lacrimal gland", sub: "makes tears", kind: "end" },
  { id: "r6", title: "TEARS", sub: "reflex tears", kind: "end" },
];
const WIRE: Node[] = [
  { id: "w1", title: "Lacrimatory\nnucleus", sub: "pons · facial nerve VII", kind: "para" },
  { id: "w2", title: "Geniculate\nganglion", sub: "facial nerve", kind: "para" },
  { id: "w3", title: "Greater\npetrosal nerve", sub: "via foramen lacerum", kind: "para" },
  { id: "w4", title: "Nerve of\npterygoid canal", sub: "+ deep petrosal (symp)", kind: "mix" },
  { id: "w5", title: "Pterygopalatine\nganglion", sub: "synapse here", kind: "para" },
  { id: "w6", title: "Zygomatic nerve", sub: "branch of V2", kind: "para" },
  { id: "w7", title: "Lacrimal nerve", sub: "branch of V1", kind: "sens" },
  { id: "w8", title: "Lacrimal gland", sub: "secretes tears", kind: "end" },
];
const Chain6: React.FC<{ t: number; t0: number; step: number; hot?: number }> = ({ t, t0, step, hot = -1 }) => {
  const pos = [[20, 60], [640, 60], [1260, 60], [1260, 400], [640, 400], [20, 400]];
  return (
    <svg width={1800} height={740} viewBox="0 0 1800 740" style={{ position: "absolute", left: 0, top: 0 }}>
      {REF.map((n, i) => {
        const o = ramp(t, t0 + i * step, t0 + i * step + 0.35);
        const [x, y] = pos[i];
        return <NodeBox key={n.id} x={x} y={y} w={520} h={150} fs={42} n={n} o={o} hot={hot === i} />;
      })}
      {[0, 1].map((i) => <Arrow key={i} x1={pos[i][0] + 530} y1={pos[i][1] + 75} x2={pos[i + 1][0] - 10} y2={pos[i + 1][1] + 75} o={ramp(t, t0 + (i + 1) * step, t0 + (i + 1) * step + 0.3)} />)}
      <Arrow x1={1520} y1={220} x2={1520} y2={390} o={ramp(t, t0 + 3 * step, t0 + 3 * step + 0.3)} />
      {[3, 4].map((i) => <Arrow key={i} x1={pos[i][0] - 10} y1={pos[i][1] + 75} x2={pos[i + 1][0] + 530} y2={pos[i + 1][1] + 75} o={ramp(t, t0 + (i + 1) * step, t0 + (i + 1) * step + 0.3)} />)}
    </svg>
  );
};
const Chain8: React.FC<{ t: number; show: number; hot?: number; shows?: number[]; t0?: number }> = ({ t, show, hot = -1 }) => {
  const xs = [10, 480, 950, 1420];
  const pos: [number, number][] = [[xs[0], 30], [xs[1], 30], [xs[2], 30], [xs[3], 30], [xs[3], 410], [xs[2], 410], [xs[1], 410], [xs[0], 410]];
  return (
    <svg width={1800} height={740} viewBox="0 0 1800 740" style={{ position: "absolute", left: 0, top: 0 }}>
      {WIRE.map((n, i) => {
        const o = clampN(show - i);
        const [x, y] = pos[i];
        return <NodeBox key={n.id} x={x} y={y} w={380} h={170} fs={37} n={n} o={o} hot={hot === i} />;
      })}
      {[0, 1, 2].map((i) => <Arrow key={i} x1={pos[i][0] + 388} y1={pos[i][1] + 85} x2={pos[i + 1][0] - 8} y2={pos[i + 1][1] + 85} o={clampN(show - i - 1)} />)}
      <Arrow x1={1610} y1={208} x2={1610} y2={402} o={clampN(show - 4)} />
      {[4, 5, 6].map((i) => <Arrow key={i} x1={pos[i][0] - 10} y1={pos[i][1] + 85} x2={pos[i + 1][0] + 388} y2={pos[i + 1][1] + 85} o={clampN(show - i - 1)} />)}
    </svg>
  );
};
const clampN = (x: number) => Math.max(0, Math.min(1, x));

/* ===================== 0. INTRO ===================== */
export const SIntro: React.FC = () => (
  <Stage a={-1} b={chE(0) - 0.1}>
    <L a={-1} b="Here's the surprise">
      {(t) => (
        <>
          <div style={abs(10, 30)}><DrainMap w={900} t={t} basal={1} spill={ramp(t, 3, 4)} /></div>
          <div style={abs(X + 40, 40, { width: 860 })}><Big size={98}>What happens in your body when you <Mk p={ramp(t, 0.5, 1.5)}>cry?</Mk></Big></div>
          <div style={abs(X + 40, 470, pop(t, 2.2))}><Card size={46}>Second by second, <span style={{ color: C.banana }}>one tear</span></Card></div>
        </>
      )}
    </L>
    <L a="Here's the surprise" b="Crying doesn't build">
      {(t, a) => (
        <>
          <div style={abs(120, 90 + bob(t))}><Drop w={360} /></div>
          <div style={abs(X - 60, 70, { width: 900 })}><Big size={104}>Your eyes make <Mk p={ramp(t, a + 0.6, a + 1.6)}>tears</Mk> right now</Big></div>
          <div style={abs(X - 60, 400, pop(t, a + 3.2))}><Stat big="every second" small="not only when you cry" t={t} t0={a + 3.2} w={820} /></div>
        </>
      )}
    </L>
    <L a="Crying doesn't build" b="And the reason">
      {(t, a) => (
        <>
          <div style={abs(40, 40)}><DrainMap w={880} t={t} basal={1} gland={ramp(t, a, a + 0.6)} glandHot={ramp(t, a + 2.5, a + 3)} lab={{ gland: ramp(t, a + 1.2, a + 1.8) }} /></div>
          <div style={abs(X + 20, 90, { width: 860, ...pop(t, a + 0.4) })}><Card bg={C.card} color={C.forest} size={56} style={{ border: `4px solid ${C.line}` }}>NOT a new system</Card></div>
          <div style={abs(X + 20, 290, { width: 860, ...pop(t, a + 3.2) })}><Card bg={C.matcha} size={62}>the same one, <span style={{ color: C.banana }}>turned up</span></Card></div>
        </>
      )}
    </L>
    <L a="And the reason" b="So we'll follow">
      {(t, a) => (
        <>
          <div style={abs(10, 30)}><DrainMap w={940} t={t} basal={1} drain={ramp(t, a + 1, a + 4)} flow={ramp(t, a + 4, a + 5)} spill={ramp(t, a + 3, a + 4)} /></div>
          <div style={abs(X + 60, 90, { width: 800 })}><Big size={96}>Your nose is <Mk p={ramp(t, a + 1, a + 2)}>the drain</Mk></Big></div>
          <div style={abs(X + 80, 420, pop(t, a + 4.2))}><Card bg={C.red} size={52}>eye → nose, one tube</Card></div>
        </>
      )}
    </L>
    <L a="So we'll follow" b={chE(0) - 0.2}>
      {(t, a) => (
        <>
          <div style={abs(60, 60)}>
            {["The trigger", "The factory", "The wire", "The drain"].map((m, i) => <Chip key={m} t={t} t0={a + 1.5 + i * 1.3} size={56} bg={[C.banana, C.card, C.banana, C.card][i]}>{i + 1}  {m}</Chip>)}
          </div>
          <div style={abs(60, 380, pop(t, ts("You'll also get") - 0.1))}><Card bg={C.matcha} size={58}>+ 5 memory tricks · 3-question quiz</Card></div>
          <div style={abs(1200, 380 + bob(t))}><Drop w={260} /></div>
        </>
      )}
    </L>
  </Stage>
);

/* ===================== 1. SECOND ZERO ===================== */
export const SBasal: React.FC = () => {
  const s = chS(1);
  return (
    <Stage a={s - 0.2} b={chE(1) - 0.1}>
      <L a="Second zero." b="A thin film">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} basal={ramp(t, a + 2, a + 3)} /></div>
            <div style={abs(X + 40, 60, { width: 800 })}><Big size={150}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Second</Mk> 0</Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 1.8))}><Card size={54}>Not crying yet. <span style={{ color: C.banana }}>Eyes already wet.</span></Card></div>
          </>
        )}
      </L>
      <L a="A thin film" b="It holds only">
        {(t, a) => (
          <>
            <div style={abs(10, 40)}><TearFilmX w={900} t={t} p={0} lab={{ cor: 1, air: 1 }} /></div>
            <div style={abs(X + 40, 90, { width: 800 })}><Big size={120}>The <Mk p={ramp(t, a + 0.4, a + 1.4)}>tear film</Mk></Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 1.8))}><Card bg={C.matcha} size={50}>a thin wet layer on each cornea</Card></div>
          </>
        )}
      </L>
      <L a="It holds only" b="These are basal">
        {(t, a) => (
          <>
            <div style={abs(10, 40)}><TearFilmX w={900} t={t} p={0} lab={{ cor: 1, air: 1 }} /></div>
            <div style={abs(X + 40, 40)}><Stat big="3–10 µL" small="on the eye at any moment" t={t} t0={a + 0.5} w={800} /></div>
            <div style={abs(X + 40, 340)}><Stat big="1–2 µL" small="made every minute" bg={C.matcha} t={t} t0={a + 3.2} w={800} /></div>
          </>
        )}
      </L>
      <L a="These are basal" b="The film has three">
        {(t, a) => (
          <>
            <div style={abs(60, 60 + bob(t))}><Drop w={300} /></div>
            <div style={abs(500, 70, { width: 1200 })}><Big size={130}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Basal</Mk> tears</Big></div>
            <div style={abs(500, 300)}>
              {["smooth the cornea", "keep it moist", "keep it clean"].map((m, i) => <Chip key={m} t={t} t0={a + 1.5 + i * 1.1} size={52} bg={i % 2 ? C.card : C.banana}>{m}</Chip>)}
            </div>
          </>
        )}
      </L>
      <L a="The film has three" b="First, mucin.">
        {(t, a) => (
          <>
            <div style={abs(10, 40)}><TearFilmX w={900} t={t} p={0} lab={{ cor: 1, air: 1 }} /></div>
            <div style={abs(X + 40, 90, { width: 800 })}><Big size={120}><Mk p={ramp(t, a + 0.4, a + 1.4)}>3 layers</Mk></Big></div>
            <div style={abs(X + 40, 300, pop(t, a + 1.5))}><Card bg={C.matcha} size={50}>counting from the cornea outward</Card></div>
          </>
        )}
      </L>
      <L a="First, mucin." b="Second, the aqueous">
        {(t, a) => (
          <>
            <div style={abs(10, 40)}><TearFilmX w={900} t={t} p={0.33 * ramp(t, a, a + 1.2) * 3} lab={{ cor: 1, muc: 1, air: 1 }} /></div>
            <div style={abs(X + 40, 40)}><Stat big="1  Mucin" small="anchors the water to the eye" bg={COL.mucinDark} t={t} t0={a + 0.4} w={800} /></div>
            <div style={abs(X + 40, 330, pop(t, a + 1.6))}><Card bg={C.card} color={C.forest} size={50} style={{ border: `4px solid ${COL.mucinDark}` }}>made by <span style={{ color: COL.mucinDark }}>goblet cells</span> of the conjunctiva</Card></div>
          </>
        )}
      </L>
      <L a="Second, the aqueous" b="Third, the lipid">
        {(t, a) => (
          <>
            <div style={abs(10, 40)}><TearFilmX w={900} t={t} p={0.33 + 0.33 * ramp(t, a, a + 1.2)} lab={{ cor: 1, muc: 1, aq: 1, air: 1 }} /></div>
            <div style={abs(X + 40, 40)}><Stat big="2  Aqueous" small="the watery middle" bg={COL.waterDark} t={t} t0={a + 0.4} w={800} /></div>
            <div style={abs(X + 40, 330, pop(t, a + 2))}><Card bg={C.card} color={C.forest} size={50} style={{ border: `4px solid ${COL.waterDark}` }}>made mostly by the <span style={{ color: COL.waterDark }}>lacrimal gland</span></Card></div>
          </>
        )}
      </L>
      <L a="Third, the lipid" b="Here's the trick. Mucin">
        {(t, a) => (
          <>
            <div style={abs(10, 40)}><TearFilmX w={900} t={t} p={0.66 + 0.34 * ramp(t, a, a + 1.2)} lab={{ cor: 1, muc: 1, aq: 1, lip: 1, air: 1 }} /></div>
            <div style={abs(X + 40, 20)}><Stat big="3  Lipid" small="oily coat · 50–100 nm thick" bg={COL.lipidDark} t={t} t0={a + 0.4} w={800} /></div>
            <div style={abs(X + 40, 310, pop(t, a + 2.2))}><Card bg={C.card} color={C.forest} size={48} style={{ border: `4px solid ${COL.lipidDark}` }}>made mostly by <span style={{ color: COL.lipidDark }}>meibomian glands</span> on the lid edge</Card></div>
            <div style={abs(X + 40, 560, pop(t, a + 6.5))}><Card bg={C.matcha} size={46}>slows evaporation</Card></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Mucin" b="Tears aren't just">
        {(t, a) => (
          <>
            <div style={abs(10, 60)}><TearFilmX w={900} t={t} p={1} lab={{ cor: 1, muc: 1, aq: 1, lip: 1 }} /></div>
            <div style={abs(X + 40, 40)}><Mnem t={t} t0={a + 0.6} step={tw("Aqueous", ts("Here's the trick. Mucin")) - tw("Mucin", ts("Here's the trick. Mucin")) - 0.2} size={74} w={820} title="TEAR FILM · INSIDE → OUT" items={[["Mucin", "grips"], ["Aqueous", "fills"], ["Lipid", "locks"]]} /></div>
          </>
        )}
      </L>
      <L a="Tears aren't just" b="So second zero">
        {(t, a) => (
          <>
            <div style={abs(40, 60 + bob(t))}><Drop w={300} /></div>
            <div style={abs(460, 30, { width: 1300 })}><Big size={92}>Tears aren't just <Mk p={ramp(t, a + 0.4, a + 1.4)}>salty water</Mk></Big></div>
            <div style={abs(460, 220)}>
              <Chip t={t} t0={tw("lysozyme", a)} size={50} bg={C.banana}>Lysozyme · cuts bacterial walls</Chip><br />
              <Chip t={t} t0={tw("lactoferrin,", a)} size={50} bg={C.card}>Lactoferrin · grabs iron</Chip><br />
              <Chip t={t} t0={tw("antibodies,", a)} size={50} bg={C.banana}>Secretory IgA · antibodies</Chip>
            </div>
          </>
        )}
      </L>
      <L a="So second zero" b={chE(1) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(80, 50)}><DrainMap w={860} t={t} basal={1} /></div>
            <div style={abs(X + 20, 120 + bob(t), { width: 860 })}><Big size={104}>a working <Mk p={ramp(t, a + 0.4, a + 1.4)}>tap</Mk></Big></div>
            <div style={abs(X + 20, 360, pop(t, a + 1.6))}><Card bg={C.matcha} size={52}>quietly dripping</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 2. THE TRIGGER ===================== */
export const STrigger: React.FC = () => {
  const s = chS(2);
  return (
    <Stage a={s - 0.2} b={chE(2) - 0.1}>
      <L a="Now something happens." b="Let's take the onion">
        {(t, a) => {
          const types: [string, string, string, React.ReactNode, string][] = [
            ["Basal", "the steady drip", "Basal tears, the steady", <Drop w={150} />, C.card],
            ["Reflex", "an irritant: onion, smoke, dust", "Reflex tears, a response", <Speck w={150} />, C.banana],
            ["Emotional", "sadness, joy or pain", "And emotional tears", <Heart w={150} />, C.card],
          ];
          return (
            <>
              <div style={abs(40, 0, { width: 1700 })}><Big size={78}>3 kinds of tears, 3 triggers</Big></div>
              {types.map(([h, sub, cue, ic, bg], i) => {
                const t0 = ts(cue);
                const p = ramp(t, t0, t0 + 0.4);
                return (
                  <div key={h} style={abs(40 + i * 590, 170, { width: 540, opacity: p, transform: `translateY(${(1 - p) * 40}px)` })}>
                    <div style={{ background: bg, color: C.forest, border: `5px solid ${C.forest}`, borderRadius: 40, padding: "26px 28px 30px", fontFamily: FONT, fontWeight: 800, height: 470 }}>
                      <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>{ic}</div>
                      <div style={{ fontSize: 66, textAlign: "center" }}>{h}</div>
                      <div style={{ fontSize: 38, textAlign: "center", color: C.matchaDark, lineHeight: 1.15, marginTop: 6 }}>{sub}</div>
                    </div>
                  </div>
                );
              })}
            </>
          );
        }}
      </L>
      <L a="Let's take the onion" b="The cornea is packed">
        {(t, a) => (
          <>
            <div style={abs(40, 120)}><Onion w={560} cut={ramp(t, ts("Cutting an onion") - 0.3, ts("Cutting an onion") + 0.4)} t={t} /></div>
            <div style={abs(X - 20, 70, { width: 880 })}><Big size={104}>The <Mk p={ramp(t, a + 0.4, a + 1.4)}>onion</Mk> path</Big></div>
            <div style={abs(X - 20, 280, pop(t, a + 1.6))}><Card bg={C.matcha} size={50}>the textbook reflex</Card></div>
            <div style={abs(X - 20, 450, pop(t, ts("Cutting an onion")))}><Card bg={C.card} color={C.forest} size={48} style={{ border: `4px solid ${C.line}` }}>enzymes → a small irritating gas</Card></div>
          </>
        )}
      </L>
      <L a="The cornea is packed" b="The brainstem answers">
        {(t, a) => (
          <>
            <div style={abs(0, 0)}><Chain6 t={t} t0={a + 0.2} step={2.4} /></div>
          </>
        )}
      </L>
      <L a="The brainstem answers" b="Here's the trick. Trigeminal">
        {(t, a) => (
          <>
            <div style={abs(0, 0)}><Chain6 t={t} t0={a - 12} step={1} hot={t < ts("The cornea feels.") ? 2 : t < ts("The cornea feels.") + 2 ? 3 : -1} /></div>
            <div style={abs(40, 600, pop(t, ts("The cornea feels.") - 0.1))}><Card bg={C.matcha} size={48}>The cornea feels. <span style={{ color: C.banana }}>The gland answers.</span></Card></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Trigeminal" b="Emotional tears start">
        {(t, a) => (
          <>
            <div style={abs(40, 20)}><Mnem t={t} t0={a + 0.5} step={0.9} size={96} w={1100} title="REFLEX TEARS" items={[["Trigeminal", "feels  (V1, cornea)"], ["Facial", "fires  (VII, gland)"]]} /></div>
            <div style={abs(1230, 80 + bob(t))}><Speck w={260} /></div>
          </>
        )}
      </L>
      <L a="Emotional tears start" b="Same factory">
        {(t, a) => (
          <>
            <div style={abs(40, 70 + bob(t))}><Heart w={300} /></div>
            <div style={abs(420, 70, { width: 1300 })}><Big size={92}>Emotion areas of the brain</Big></div>
            <div style={abs(420, 230)}><Arrow2 p={ramp(t, a + 3, a + 4)} /></div>
            <div style={abs(420, 360, pop(t, a + 4))}><Card bg={C.matcha} size={62}>connect to the <span style={{ color: C.banana }}>same tear pathway</span></Card></div>
            <div style={abs(420, 560, pop(t, ts("Researchers are still") ))}><Card bg={C.card} color={C.forest} size={44} style={{ border: `4px solid ${C.line}` }}>no second gland · no second pipe</Card></div>
          </>
        )}
      </L>
      <L a="Same factory" b={chE(2) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(20, 60)}><Onion w={380} cut={1} t={t} /></div>
            <div style={abs(470, 150, { fontFamily: FONT, fontWeight: 800, fontSize: 130, color: C.forest })}>=</div>
            <div style={abs(620, 70 + bob(t))}><Heart w={380} /></div>
            <div style={abs(1080, 60, { width: 700 })}><Big size={92}>Same <Mk p={ramp(t, a + 0.5, a + 1.5)}>factory</Mk></Big></div>
            <div style={abs(1080, 250, { width: 700, ...pop(t, a + 1.5) })}><Card bg={C.red} size={62}>different trigger</Card></div>
            <div style={abs(1130, 450 + bob(t))}><Drop w={200} /></div>
          </>
        )}
      </L>
    </Stage>
  );
};
const Arrow2: React.FC<{ p: number }> = ({ p }) => (
  <svg width={600} height={110} viewBox="0 0 600 110"><line x1={20} y1={55} x2={20 + 520 * p} y2={55} stroke={C.red} strokeWidth={16} strokeLinecap="round" strokeDasharray="30 22" /><path d="M520 15 L580 55 L520 95" fill="none" stroke={C.red} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={p} /></svg>
);

/* ===================== 3. THE FACTORY ===================== */
export const SFactory: React.FC = () => {
  const s = chS(3);
  return (
    <Stage a={s - 0.2} b={chE(3) - 0.1}>
      <L a="Seconds two to five." b="It sits at the front">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} basal={1} gland={ramp(t, a + 1.2, a + 2)} glandHot={ramp(t, a + 2.5, a + 3.2)} lab={{ gland: ramp(t, a + 2.2, a + 2.8) }} /></div>
            <div style={abs(X + 40, 50, { width: 800 })}><Big size={104}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Seconds 2–5</Mk></Big></div>
            <div style={abs(X + 40, 260, pop(t, a + 1.6))}><Card bg={C.matcha} size={56}>the order reaches the <span style={{ color: C.banana }}>lacrimal gland</span></Card></div>
          </>
        )}
      </L>
      <L a="It sits at the front" b="The tendon of the levator">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} glandHot={ramp(t, a, a + 1)} lab={{ gland: 1, up: ramp(t, a + 5, a + 5.6) }} /></div>
            <div style={abs(X + 40, 40, pop(t, a + 0.6))}><Stat big="Upper outer" small="front corner of the eye socket" t={t} t0={a + 0.6} w={820} /></div>
            <div style={abs(X + 40, 330, pop(t, a + 3.4))}><Card bg={C.card} color={C.forest} size={50} style={{ border: `4px solid ${COL.glandDark}` }}>in the <span style={{ color: COL.glandDark }}>lacrimal fossa</span> of the frontal bone</Card></div>
          </>
        )}
      </L>
      <L a="The tendon of the levator" b="The orbital lobe is">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} lobes={ramp(t, a + 1, a + 2)} lab={{ lev: ramp(t, a + 2, a + 2.6) }} /></div>
            <div style={abs(X + 100, 60, { width: 760 })}><Big size={80}>Levator palpebrae superioris</Big></div>
            <div style={abs(X + 100, 280, pop(t, a + 1.4))}><Card bg={C.matcha} size={52}>the muscle that lifts your upper lid</Card></div>
            <div style={abs(X + 100, 470, pop(t, a + 5))}><Card bg={C.banana} color={C.forest} size={52}>its tendon splits the gland in two</Card></div>
          </>
        )}
      </L>
      <L a="The orbital lobe is" b="Here's the trick. Levator">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} lobes={1} lab={{ orb: ramp(t, a + 0.3, a + 0.9), pal: ramp(t, a + 3.2, a + 3.8), lev: 1 }} /></div>
            <div style={abs(X + 100, 70)}><Stat big="Orbital" small="the larger lobe" bg={COL.glandDark} t={t} t0={a + 0.3} w={760} /></div>
            <div style={abs(X + 100, 340)}><Stat big="Palpebral" small="smaller · close to the upper lid" bg={C.matchaDark} t={t} t0={a + 3.2} w={760} /></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Levator" b="Tiny ducts">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} lobes={1} lab={{ orb: 1, pal: 1 }} /></div>
            <div style={abs(X + 80, 60)}><Mnem t={t} t0={a + 0.5} step={0.9} size={72} w={800} title="LACRIMAL GLAND" items={[["Levator", "splits it"], ["Orbital", "big"], ["Palpebral", "small"]]} /></div>
          </>
        )}
      </L>
      <L a="Tiny ducts" b="The blood supply">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} lobes={0.4} basal={1} /></div>
            <div style={abs(X + 60, 60, { width: 820 })}><Big size={92}>Tiny <Mk p={ramp(t, a + 0.3, a + 1.3)}>ducts</Mk></Big></div>
            <div style={abs(X + 60, 270, pop(t, a + 1.3))}><Card bg={C.matcha} size={52}>empty into the <span style={{ color: C.banana }}>conjunctival fornix</span></Card></div>
            <div style={abs(X + 60, 470, pop(t, a + 4))}><Card bg={C.card} color={C.forest} size={46} style={{ border: `4px solid ${C.line}` }}>the pocket between upper lid and eyeball</Card></div>
          </>
        )}
      </L>
      <L a="The blood supply" b="A few tiny">
        {(t, a) => {
          const n = ["Internal carotid", "Ophthalmic artery", "Lacrimal artery", "Lacrimal gland"];
          return (
            <>
              <div style={abs(40, 20)}><Big size={70} color={C.red}>Arterial supply</Big></div>
              <svg width={1800} height={700} style={{ position: "absolute", left: 0, top: 0 }} viewBox="0 0 1800 700">
                {n.map((m, i) => {
                  const o = ramp(t, a + 0.6 + i * 1.6, a + 1 + i * 1.6);
                  return <NodeBox key={m} x={30 + i * 440} y={120} w={390} h={130} fs={36} n={{ id: m, title: m, kind: i === 3 ? "end" : "sens" }} o={o} />;
                })}
                {[0, 1, 2].map((i) => <Arrow key={i} x1={30 + i * 440 + 398} y1={185} x2={30 + (i + 1) * 440 - 8} y2={185} o={ramp(t, a + 1 + i * 1.6, a + 1.4 + i * 1.6)} />)}
                {["Lacrimal vein", "Superior ophthalmic vein"].map((m, i) => {
                  const t0 = ts("The blood supply") + 11 + i * 1.8;
                  return <NodeBox key={m} x={30 + (i + 1) * 660 - 330} y={420} w={500} h={130} fs={38} n={{ id: m, title: m, kind: "para" }} o={ramp(t, t0, t0 + 0.4)} />;
                })}
                <Arrow x1={540} y1={485} x2={632} y2={485} o={ramp(t, ts("The blood supply") + 12.4, ts("The blood supply") + 12.9)} />
                <text x={30} y={400} fontFamily={FONT} fontWeight={800} fontSize={60} fill={COL.waterDark} opacity={ramp(t, ts("The blood supply") + 10.6, ts("The blood supply") + 11)}>Venous drainage</text>
              </svg>
            </>
          );
        }}
      </L>
      <L a="A few tiny" b="So the factory sits">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} basal={1} lab={{ gland: 1 }} /></div>
            <div style={abs(X + 60, 80, { width: 800, ...pop(t, a + 0.5) })}><Card bg={C.card} color={C.forest} size={52} style={{ border: `4px solid ${C.line}` }}>a few tiny accessory glands add a little</Card></div>
            <div style={abs(X + 60, 330, pop(t, a + 3.4))}><Card bg={C.matcha} size={56}>the main gland does the <span style={{ color: C.banana }}>heavy lifting</span></Card></div>
          </>
        )}
      </L>
      <L a="So the factory sits" b={chE(3) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} drain={ramp(t, a + 3, a + 5)} lab={{ up: ramp(t, a + 0.6, a + 1.2), down: ramp(t, a + 4.2, a + 4.8) }} /></div>
            <div style={abs(X + 60, 80, { width: 800 })}><Big size={96}>Factory: <Mk p={ramp(t, a + 0.6, a + 1.6)}>up and out</Mk></Big></div>
            <div style={abs(X + 60, 330, { width: 800, ...pop(t, a + 4) })}><Big size={96} color={COL.waterDark}>Drain: down and in</Big></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 4. THE WIRE ===================== */
export const SWire: React.FC = () => {
  const s = chS(4);
  const cNuc = () => ts("The signal starts"), cPara = () => ts("These are parasympathetic"), cGen = () => ts("They travel with"), cGreat = () => ts("The greater petrosal nerve passes"),
    cTog = () => ts("Together they form"), cRelay = () => ts("That's the relay"), cFrom = () => ts("From the ganglion"), cLong = () => ts("That's a long chain"), cList = () => ts("Facial nucleus. Geniculate"), cSay = () => ts("Say it back. Few"), cRule = () => ts("One more rule");
  const letters: [string, string][] = [["Few", "Facial nucleus"], ["Gardeners", "Geniculate"], ["Grow", "Greater petrosal"], ["Pretty", "Pterygopalatine"], ["Zinnias", "Zygomatic"], ["Lately", "Lacrimal"]];
  const Strip: React.FC<{ t: number; t0: number; hot: number }> = ({ t, t0, hot }) => (
    <div style={abs(10, 230, { width: 1530, display: "flex", gap: 10, ...pop(t, t0) })}>
      {letters.map(([w, m], i) => (
        <div key={w} style={{ flex: 1, background: i === hot ? C.banana : C.forest, color: i === hot ? C.forest : C.paper, borderRadius: 28, padding: "12px 10px 14px", textAlign: "center", fontFamily: FONT, fontWeight: 800, boxShadow: "0 8px 0 rgba(31,42,20,0.2)", transform: i === hot ? "scale(1.06)" : "scale(1)" }}>
          <div style={{ fontSize: 38 }}><span style={{ color: i === hot ? C.red : C.banana, fontSize: 52 }}>{w[0]}</span>{w.slice(1)}</div>
          <div style={{ fontSize: 23, color: i === hot ? C.forest : C.matchaLight }}>{m}</div>
        </div>
      ))}
    </div>
  );
  return (
    <Stage a={s - 0.2} b={chE(4) - 0.1}>
      <L a="Now the wiring." b={cNuc()}>
        {(t, a) => (
          <>
            <div style={abs(40, 60, { width: 1700 })}><Big size={150}>The <Mk p={ramp(t, a + 0.3, a + 1.3)}>wiring</Mk></Big></div>
            <div style={abs(40, 340)}>
              <Chip t={t} t0={a + 1.8} size={56} bg={COL.para} color="#fff">parasympathetic = secrete</Chip>
              <Chip t={t} t0={a + 2.4} size={56} bg={COL.symp} color={C.forest}>sympathetic</Chip>
              <Chip t={t} t0={a + 3} size={56} bg={COL.sens} color="#fff">sensory</Chip>
            </div>
            <div style={abs(40, 520, pop(t, a + 3.2))}><Card bg={C.matcha} size={54}>the part exams love</Card></div>
          </>
        )}
      </L>
      <L a={cNuc()} b={cPara()}>
        {(t, a) => (<><Chain8 t={t} show={0.01 + ramp(t, a, a + 0.5)} hot={0} /><div style={abs(40, 262, pop(t, a + 0.8))}><Card bg={C.card} color={C.forest} size={52} style={{ border: `4px solid ${COL.para}` }}>small group of neurons in the <span style={{ color: COL.para }}>pons</span></Card></div></>)}
      </L>
      <L a={cPara()} b={cGen()}>
        {(t, a) => (<><Chain8 t={t} show={1} hot={0} /><div style={abs(40, 262, pop(t, a + 0.4))}><Card bg={COL.para} size={64}>parasympathetic = <span style={{ color: C.banana }}>secretion</span></Card></div></>)}
      </L>
      <L a={cGen()} b={cGreat()}>
        {(t, a) => (<><Chain8 t={t} show={1 + 2 * ramp(t, a + 0.3, a + 4)} hot={t > a + 3.5 ? 2 : 1} /><div style={abs(40, 262, pop(t, a + 0.4))}><Card bg={C.card} color={C.forest} size={52} style={{ border: `4px solid ${COL.para}` }}>with the facial nerve → leave as the <span style={{ color: COL.para }}>greater petrosal</span></Card></div></>)}
      </L>
      <L a={cGreat()} b={cTog()}>
        {(t, a) => (<><Chain8 t={t} show={3} hot={2} /><div style={abs(40, 262, pop(t, a + 0.5))}><Chip t={t} t0={a + 0.5} size={44} bg={C.card}>through the foramen lacerum</Chip></div><div style={abs(40, 610, pop(t, a + 3.5))}><Card bg={COL.symp} color={C.forest} size={46}>+ deep petrosal nerve: sympathetic fibers from the superior cervical ganglion</Card></div></>)}
      </L>
      <L a={cTog()} b={cRelay()}>
        {(t, a) => (<><Chain8 t={t} show={4 + ramp(t, a + 1.5, a + 2.5)} hot={t > a + 2 ? 4 : 3} /><div style={abs(40, 262, pop(t, a + 0.4))}><Card bg={C.matcha} size={50}>together: the <span style={{ color: C.banana }}>nerve of the pterygoid canal</span></Card></div></>)}
      </L>
      <L a={cRelay()} b={cFrom()}>
        {(t, a) => (<><Chain8 t={t} show={5} hot={4} /><div style={abs(40, 262)}><Chip t={t} t0={a + 0.9} size={46} bg={COL.para} color="#fff">parasympathetic: synapse here</Chip><Chip t={t} t0={a + 3.4} size={46} bg={COL.symp}>sympathetic: pass straight through</Chip></div></>)}
      </L>
      <L a={cFrom()} b={cLong()}>
        {(t, a) => (<><Chain8 t={t} show={5 + 3 * ramp(t, a + 0.5, a + 8)} hot={t < a + 4 ? 5 : t < a + 6.5 ? 6 : 7} /><div style={abs(40, 262, pop(t, a + 0.4))}><Card bg={C.card} color={C.forest} size={46} style={{ border: `4px solid ${COL.para}` }}>zygomatic (V2) → hops onto the lacrimal nerve (V1)</Card></div></>)}
      </L>
      <L a={cLong()} b={cList()}>
        {(t, a) => (<><Chain8 t={t} show={8} hot={-1} /><Strip t={t} t0={a + 0.9} hot={-1} /></>)}
      </L>
      <L a={cList()} b={cSay()}>
        {(t, a) => {
          const base = cList();
          const ks = ["Facial", "Geniculate.", "Greater", "Pterygopalatine.", "Zygomatic.", "Lacrimal."];
          let hot = -1;
          ks.forEach((k, i) => { try { if (t >= tw(k, base) - 0.05) hot = i; } catch (e) { /* */ } });
          const hotNode = [0, 1, 2, 4, 5, 6][Math.max(0, hot)];
          return (<><Chain8 t={t} show={8} hot={hotNode} /><Strip t={t} t0={a} hot={hot} /></>);
        }}
      </L>
      <L a={cSay()} b={cRule()}>
        {(t, a) => {
          const hot = Math.min(5, Math.floor(ramp(t, a + 0.3, a + 3.4) * 6));
          return (<><Chain8 t={t} show={8} hot={[0, 1, 2, 4, 5, 6][hot]} /><Strip t={t} t0={a - 3} hot={hot} /></>);
        }}
      </L>
      <L a={cRule()} b={chE(4) - 0.2}>
        {(t, a) => (
          <>
            <Chain8 t={t} show={8} hot={6} />
            <div style={abs(40, 262, pop(t, a + 0.3))}><Card bg={COL.sens} size={52}>Feeling in the gland: <span style={{ color: C.banana }}>lacrimal nerve, V1</span></Card></div>
            <div style={abs(40, 610, pop(t, a + 4.5))}><Card bg={C.red} size={52}>the nerve that feels the gland ≠ the nerve that drives it</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 5. THE DRAIN ===================== */
const FlowArrow: React.FC<{ p: number }> = ({ p }) => (
  <svg width={900} height={160} viewBox="0 0 900 160" style={{ overflow: "visible" }}>
    <line x1={20} y1={80} x2={20 + 800 * p} y2={80} stroke={COL.waterDark} strokeWidth={16} strokeLinecap="round" strokeDasharray="34 20" />
    <path d="M770 36 L850 80 L770 124" fill="none" stroke={COL.waterDark} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={p} />
  </svg>
);
export const SDrain: React.FC = () => {
  const s = chS(5);
  return (
    <Stage a={s - 0.2} b={chE(5) - 0.1}>
      <L a="Seconds five to twenty." b="Tears flow across">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} basal={1} spill={ramp(t, a + 2.5, a + 3.5) * 0.7} /></div>
            <div style={abs(X + 40, 50, { width: 800 })}><Big size={100}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Seconds 5–20</Mk></Big></div>
            <div style={abs(X + 40, 250, pop(t, a + 1.6))}><Card bg={C.matcha} size={54}>tears fill the film… and the extra needs <span style={{ color: C.banana }}>somewhere to go</span></Card></div>
          </>
        )}
      </L>
      <L a="Tears flow across" b="There, on the edge">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} basal={1} /></div>
            <div style={abs(120, 330, { width: 900, opacity: ramp(t, a + 0.4, a + 1), transform: "scale(0.62)", transformOrigin: "left top" })}><FlowArrow p={ramp(t, a + 0.4, a + 3)} /></div>
            <div style={abs(X + 40, 90, { width: 800 })}><Big size={92}>outer corner <span style={{ color: COL.waterDark }}>→</span> inner corner</Big></div>
            <div style={abs(X + 40, 330, pop(t, a + 2.4))}><Card size={52}>the one beside your nose</Card></div>
          </>
        )}
      </L>
      <L a="There, on the edge" b="Each punctum leads">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={0.35} drain={0.2 * ramp(t, a + 0.3, a + 1.2) + 0.0} lab={{ pu: ramp(t, a + 1.4, a + 2), pl: ramp(t, a + 3.2, a + 3.8) }} /></div>
            <div style={abs(X + 40, 40, { width: 820 })}><Big size={110}><Mk p={ramp(t, a + 0.6, a + 1.6)}>Punctum</Mk></Big></div>
            <div style={abs(X + 40, 230, pop(t, a + 1.2))}><Card bg={C.card} color={C.forest} size={52} style={{ border: `4px solid ${C.red}` }}>a tiny opening on each lid edge</Card></div>
            <div style={abs(X + 40, 440, pop(t, a + 6))}><Card bg={C.red} size={54}>2 openings = <span style={{ color: C.banana }}>puncta</span></Card></div>
          </>
        )}
      </L>
      <L a="Each punctum leads" b="From the sac">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={0.35} drain={0.2 + 0.45 * ramp(t, a, a + 4)} flow={ramp(t, a + 3, a + 4) * 0.8} lab={{ pu: 1, pl: 1, can: ramp(t, a + 1, a + 1.6), sac: ramp(t, a + 5, a + 5.6) }} /></div>
            <div style={abs(X + 40, 50, { width: 820 })}><Big size={92}>Canaliculi <span style={{ color: COL.waterDark }}>→</span> sac</Big></div>
            <div style={abs(X + 40, 250, pop(t, a + 0.8))}><Card bg={C.card} color={C.forest} size={50} style={{ border: `4px solid ${COL.waterDark}` }}>thin tubes (canaliculus = 1, canaliculi = many)</Card></div>
            <div style={abs(X + 40, 470, pop(t, a + 5.2))}><Card bg={COL.waterDark} size={52}>lacrimal sac: a small pouch beside the nose</Card></div>
          </>
        )}
      </L>
      <L a="From the sac" b="It opens into the nose">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={0.35} drain={0.65 + 0.35 * ramp(t, a, a + 2)} flow={1} lab={{ pu: 1, pl: 1, can: 1, sac: 1, duct: ramp(t, a + 2, a + 2.6) }} /></div>
            <div style={abs(X + 40, 40)}><Stat big="≈ 17 mm" small="nasolacrimal duct length" t={t} t0={a + 1.6} w={820} /></div>
            <div style={abs(X + 40, 330)}><Stat big="12 + 5" small="mm in a bony canal of the maxilla + in the nasal lining" bg={C.matcha} t={t} t0={ts("From the sac") + 5.6} w={820} /></div>
          </>
        )}
      </L>
      <L a="It opens into the nose" b="Here's the trick. Puncta">
        {(t, a) => (
          <>
            <div style={abs(10, 20)}><NoseSide w={760} t={t} p={1} flow={1} drops={ramp(t, a + 6, a + 7)} lab={{ sac: 1, duct: 1, conch: ramp(t, a + 1.6, a + 2.2), meat: ramp(t, a + 3.4, a + 4), valve: ramp(t, a + 7, a + 7.6), meatusGlow: ramp(t, a + 3.4, a + 4) }} /></div>
            <div style={abs(X + 100, 50, { width: 780 })}><Big size={84}>Opens in the <Mk p={ramp(t, a + 3.4, a + 4.4)}>inferior meatus</Mk></Big></div>
            <div style={abs(X + 100, 300, pop(t, a + 1.6))}><Card bg={C.card} color={C.forest} size={48} style={{ border: `4px solid ${COL.mucosaDark}` }}>below the inferior nasal concha</Card></div>
            <div style={abs(X + 100, 470, pop(t, a + 7))}><Card bg={C.red} size={48}>a small mucosal fold: the valve of Hasner</Card></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Puncta" b="Now you know why">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={0.3} drain={1} flow={1} lab={{ pu: 1, pl: 1, can: 1, sac: 1, duct: 1 }} /></div>
            <div style={abs(X + 40, 50)}><Mnem t={t} t0={a + 0.4} step={0.7} size={62} w={800} title="THE DRAIN · IN ORDER" items={[["Puncta", "= Please"], ["Canaliculi", "= Cry"], ["Sac", "= Silently"], ["Duct", "= Dear"]]} /></div>
          </>
        )}
      </L>
      <L a="Now you know why" b="Some of the extra">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} drain={1} flow={1} spill={ramp(t, a + 3, a + 4)} /></div>
            <div style={abs(X + 40, 50, pop(t, a + 0.3))}><Card bg={COL.glandDark} size={62}>gland makes tears <span style={{ color: C.banana }}>faster…</span></Card></div>
            <div style={abs(X + 40, 280, pop(t, a + 2.4))}><Card bg={COL.waterDark} size={62}>…than the drain can clear them</Card></div>
          </>
        )}
      </L>
      <L a="Some of the extra" b="It's the same reason">
        {(t, a) => (
          <>
            <div style={abs(0, 20)}><DrainMap w={760} t={t} gland={1} drain={1} flow={1} spill={1} /></div>
            <div style={abs(780, 0, { })}><NoseSide w={560} t={t} p={1} flow={1} drops={1} lab={{}} /></div>
            <div style={abs(1370, 70, { width: 430, ...pop(t, a + 0.5) })}><Card bg={C.card} color={C.forest} size={46} style={{ border: `4px solid ${C.line}` }}>over the lid = the tears people see</Card></div>
            <div style={abs(1370, 340, { width: 430, ...pop(t, a + 5) })}><Card bg={COL.waterDark} size={46}>the rest goes down the duct → your nose</Card></div>
          </>
        )}
      </L>
      <L a="It's the same reason" b="So crying isn't">
        {(t, a) => (
          <>
            <div style={abs(10, 20)}><NoseSide w={760} t={t} p={1} flow={1} drops={1} lab={{ meat: 1, valve: 1 }} /></div>
            <div style={abs(X + 100, 90, { width: 780 })}><Big size={96}>runny nose <span style={{ color: COL.waterDark }}>+</span> eye drops <span style={{ color: COL.waterDark }}>=</span> same duct</Big></div>
            <div style={abs(X + 100, 420, pop(t, a + 1.4))}><Card bg={C.matcha} size={52}>you can sometimes <span style={{ color: C.banana }}>taste eye drops</span></Card></div>
          </>
        )}
      </L>
      <L a="So crying isn't" b={chE(5) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(40, 90 + bob(t))}><Drop w={280} /></div>
            <div style={abs(420, 40, { width: 1350 })}><Big size={112}>Crying isn't a leak.</Big></div>
            <div style={abs(420, 220, pop(t, a + 1.8))}><Big size={112} color={COL.waterDark}>It's <Mk p={ramp(t, a + 2, a + 3)}>overflow</Mk></Big></div>
            <div style={abs(420, 440, pop(t, a + 3.6))}><Card bg={C.matcha} size={54}>from a drain with limited capacity</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 6. THE BODY JOINS IN ===================== */
export const SBody: React.FC = () => {
  const s = chS(6);
  return (
    <Stage a={s - 0.2} b={chE(6) - 0.1}>
      <L a="Now minutes pass" b="Sobbing has">
        {(t, a) => (
          <>
            <div style={abs(80, 80 + bob(t))}><Drop w={300} /></div>
            <div style={abs(480, 60, { width: 1300 })}><Big size={130}><Mk p={ramp(t, a + 0.4, a + 1.4)}>Minutes</Mk> later</Big></div>
            <div style={abs(480, 300, pop(t, a + 1.8))}><Card bg={C.matcha} size={58}>crying changes the <span style={{ color: C.banana }}>whole body</span></Card></div>
          </>
        )}
      </L>
      <L a="Sobbing has" b="Lab studies report">
        {(t, a) => (
          <>
            <div style={abs(30, 70)}><Sob w={1000} t={t} p={ramp(t, a + 0.3, a + 8)} /></div>
            <div style={abs(1080, 60)}>
              {["slow, erratic breaths in", "sometimes holding your breath", "muscle tremor"].map((m, i) => <div key={m} style={{ marginBottom: 6 }}><Chip t={t} t0={a + 2 + i * 2.2} size={42} bg={i % 2 ? C.card : C.banana}>{m}</Chip></div>)}
            </div>
            <div style={abs(40, 420, pop(t, a + 1))}><Card bg={C.card} color={C.forest} size={46} style={{ border: `4px solid ${C.line}` }}>a typical sobbing pattern</Card></div>
          </>
        )}
      </L>
      <L a="Lab studies report" b="Some studies also">
        {(t, a) => (
          <>
            <div style={abs(40, 40, { transform: `scale(${1 + 0.06 * Math.sin(t * 8)})` })}><Heart w={300} /></div>
            <div style={abs(420, 30, { width: 1300 })}><Big size={84}>Reported in lab studies</Big></div>
            <div style={abs(420, 200)}>
              <Chip t={t} t0={a + 0.8} size={64} bg={C.banana}>faster heart rate</Chip>
              <Chip t={t} t0={a + 2} size={64} bg={C.card}>sweating</Chip><br />
              <Chip t={t} t0={a + 5.5} size={64} bg={C.card}>breathing slows afterward</Chip>
            </div>
            <div style={abs(420, 450, pop(t, a + 8))}><Card bg={C.matcha} size={60}>calming effects can outlast the upset</Card></div>
          </>
        )}
      </L>
      <L a="Some studies also" b="Why we cry from">
        {(t, a) => (
          <>
            <div style={abs(40, 60, pop(t, a + 0.4))}><Card bg={C.card} color={C.forest} size={50} style={{ border: `4px solid ${C.line}`, width: 1600 }}>Some studies report emotional tears carry more of certain hormones and peptides than reflex tears</Card></div>
            <div style={abs(40, 330, pop(t, a + 5.5))}><Card bg={C.red} size={56} style={{ width: 1600 }}>“Tears flush out stress chemicals” = a <span style={{ color: C.banana }}>weak idea</span> — tears can’t remove much</Card></div>
          </>
        )}
      </L>
      <L a="Why we cry from" b="What is settled">
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}><Big size={140}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Why</Mk> do we cry?</Big></div>
            <div style={abs(40, 270)}>
              <Chip t={t} t0={a + 4.2} size={62} bg={C.card}>stress relief?</Chip>
              <Chip t={t} t0={a + 6.2} size={62} bg={C.banana}>calling for help?</Chip>
              <Chip t={t} t0={a + 8} size={62} bg={C.card}>more…</Chip>
            </div>
            <div style={abs(40, 520, pop(t, a + 10))}><Card bg={C.forest} size={64}>none of them is settled</Card></div>
          </>
        )}
      </L>
      <L a="What is settled" b={chE(6) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={900} t={t} gland={1} drain={1} flow={1} lab={{ gland: 1, duct: 1, sac: 1 }} /></div>
            <div style={abs(X + 40, 80, { width: 800 })}><Big size={104}>The <Mk p={ramp(t, a + 0.4, a + 1.4)}>anatomy</Mk> is settled</Big></div>
            <div style={abs(X + 40, 400, pop(t, a + 2.4))}><Card bg={C.red} size={56}>that's what your exam asks</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 7. EXAM MIX-UPS ===================== */
const Myth: React.FC<{ t: number; a: number; n: number; myth: string; fact: string; visual: React.ReactNode }> = ({ t, a, n, myth, fact, visual }) => (
  <>
    <div style={abs(10, 10)}>{visual}</div>
    <div style={abs(X + 60, 10, { width: 880 })}><Big size={70} color={C.red}>MIX-UP {n}</Big></div>
    <div style={abs(X + 60, 110, { width: 780, ...pop(t, a + 0.6) })}><Card bg={C.card} color={C.forest} size={44} style={{ border: `4px solid ${C.red}` }}>✗ {myth}</Card></div>
    <div style={abs(X + 60, 360, { width: 780, ...pop(t, a + 3.4) })}><Card bg={C.matcha} size={46}>✓ {fact}</Card></div>
  </>
);
export const SMix: React.FC = () => {
  const s = chS(7);
  return (
    <Stage a={s - 0.2} b={chE(7) - 0.1}>
      <L a="Now five exam" b="Mix-up one.">
        {(t, a) => (<><div style={abs(80, 50 + bob(t))}><Drop w={360} /></div><div style={abs(560, 140, { width: 1200 })}><Big size={150}><Mk p={ramp(t, a + 0.3, a + 1.3)}>5</Mk> exam mix-ups</Big></div></>)}
      </L>
      <L a="Mix-up one." b="Mix-up two.">
        {(t, a) => <Myth t={t} a={a} n={1} myth="The lacrimal gland makes the oily layer" fact="Oil = meibomian glands. The gland makes the watery layer" visual={<TearFilmX w={900} t={t} p={1} lab={{ lip: 1, aq: 1, muc: 1, cor: 1 }} />} />}
      </L>
      <L a="Mix-up two." b="Mix-up three.">
        {(t, a) => (
          <Myth t={t} a={a} n={2} myth="The trigeminal nerve drives the tears" fact="Trigeminal feels · facial fires" visual={
            <svg width={900} height={600} viewBox="0 0 900 600">
              <NodeBox x={40} y={60} w={820} h={150} fs={52} n={{ id: "a", title: "Trigeminal (V1)", sub: "FEELS the irritant", kind: "sens" }} o={1} hot />
              <Arrow x1={450} y1={225} x2={450} y2={330} o={1} />
              <NodeBox x={40} y={350} w={820} h={150} fs={52} n={{ id: "b", title: "Facial (VII)", sub: "FIRES the gland", kind: "para" }} o={ramp(t, a + 3, a + 3.6)} hot />
            </svg>
          } />
        )}
      </L>
      <L a="Mix-up three." b="Mix-up four.">
        {(t, a) => <Myth t={t} a={a} n={3} myth="Gland and drain sit in the same corner" fact="Gland: up and out · Puncta + sac: down and in" visual={<DrainMap w={900} t={t} gland={1} drain={ramp(t, a + 3, a + 5)} lab={{ up: 1, down: ramp(t, a + 4, a + 5) }} />} />}
      </L>
      <L a="Mix-up four." b="Mix-up five.">
        {(t, a) => <Myth t={t} a={a} n={4} myth="The duct opens high in the nose" fact="Inferior meatus, under the inferior concha" visual={<NoseSide w={760} t={t} p={1} flow={1} drops={ramp(t, a + 3, a + 4)} lab={{ meat: ramp(t, a + 3.2, a + 3.8), conch: ramp(t, a + 3.2, a + 3.8), meatusGlow: ramp(t, a + 3.2, a + 3.8), duct: 1 }} />} />}
      </L>
      <L a="Mix-up five." b="That's the whole system">
        {(t, a) => <Myth t={t} a={a} n={5} myth="The puncta are glands" fact="They're just openings. Glands = factory · puncta = drain" visual={<DrainMap w={900} t={t} gland={0.4} drain={0.3} lab={{ pu: 1, pl: ramp(t, a + 3.6, a + 4.2) }} />} />}
      </L>
      <L a="That's the whole system" b={chE(7) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><DrainMap w={880} t={t} gland={1} drain={1} flow={1} lab={{ gland: 1 }} /></div>
            <div style={abs(X + 20, 40, { width: 820, ...pop(t, a + 0.6) })}><Card bg={COL.glandDark} size={46}>FACTORY · upper outer corner</Card></div>
            <div style={abs(X + 20, 210, { width: 820, ...pop(t, a + 3.2) })}><Card bg={COL.para} size={46}>WIRE · facial nerve (VII)</Card></div>
            <div style={abs(X + 20, 380, { width: 820, ...pop(t, a + 6) })}><Card bg={COL.waterDark} size={46}>DRAIN · inner corner → nose</Card></div>
          </>
        )}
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
  const s = chS(8);
  return (
    <Stage a={s - 0.2} b={END}>
      <L a="Quick quiz." b="Question one.">
        {(t, a) => (<>
          <div style={abs(40, 40, { width: 1100 })}><Big size={150}>Quick <Mk p={ramp(t, a + 0.3, a + 1.3)}>quiz</Mk></Big></div>
          <div style={abs(40, 330, { width: 1000, ...pop(t, a + 0.6) })}><Card bg={C.matcha} size={60}>3 questions · 5 seconds each</Card></div>
          <div style={abs(1250, 80 + bob(t))}><Drop w={340} /></div>
        </>)}
      </L>
      <QuizQ n={1} q="Which layer of the tear film is made mostly by the meibomian glands?" ans="The lipid layer" a="Question one." b="Question two." cd={ts("Three. Two. One.", 1)} ansCue="The lipid layer." visual={(t) => { const c = ts("The lipid layer."); return <TearFilmX w={900} t={t} p={1} lab={{ cor: 1, muc: ramp(t, c, c + 0.6), aq: ramp(t, c, c + 0.6), lip: ramp(t, c, c + 0.6) }} />; }} />
      <QuizQ n={2} q="Which cranial nerve carries the parasympathetic signal to the lacrimal gland?" ans="Facial nerve, VII" a="Question two." b="Question three." cd={ts("Three. Two. One.", 2)} ansCue="The facial nerve," visual={(t) => { const c = ts("The facial nerve,"); return <DrainMap w={900} t={t} gland={1} glandHot={ramp(t, c, c + 0.8)} lab={{ gland: ramp(t, c, c + 0.6) }} />; }} />
      <QuizQ n={3} q="Where does the nasolacrimal duct open into the nose?" ans="Inferior meatus" a="Question three." b="If you got three" cd={ts("Three. Two. One.", 3)} ansCue="The inferior meatus." visual={(t) => { const c = ts("The inferior meatus."); return <NoseSide w={760} t={t} p={1} flow={1} drops={ramp(t, c, c + 1)} lab={{ meat: ramp(t, c, c + 0.6), meatusGlow: ramp(t, c, c + 0.6), conch: ramp(t, c, c + 0.6) }} />; }} />
      <L a="If you got three" b={END}>
        {(t) => (
          <>
            <div style={abs(80, 100 + bob(t))}><Drop w={360} /></div>
            <div style={abs(620, 20, pop(t, ts("For the printable")))}>
              <div style={{ background: C.forest, color: C.paper, borderRadius: 40, padding: "26px 36px", fontFamily: FONT, fontWeight: 800, width: 1000, boxShadow: "0 14px 0 rgba(31,42,20,0.2)" }}>
                <div style={{ fontSize: 40, color: C.banana, letterSpacing: 3 }}>FREE PDF</div>
                <div style={{ fontSize: 68, lineHeight: 1.05 }}>10 anatomy cheat sheets</div>
                <div style={{ fontSize: 40, color: C.matchaLight }}>link in the description</div>
              </div>
            </div>
            <div style={abs(620, 290, pop(t, ts("Next video, a quiz")))}><Card bg={C.red} size={50}>NEXT: Eye socket bones quiz (7 bones)</Card></div>
            <div style={abs(620, 440, { width: 1080, ...pop(t, ts("And tell me")) })}><Card bg={C.banana} color={C.forest} size={48}>Comment: which of the 5 mix-ups did you get wrong?</Card></div>
            <div style={abs(620, 630, pop(t, ts("And tell me") + 3))}><Card bg={C.matcha} size={46}>Follow Book Plume Anatomy</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

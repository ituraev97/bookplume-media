import React from "react";
import { C, FONT, ramp, useT } from "./kit";
import { Stage } from "./Chrome16";
import { CHAPTERS, END } from "./timeline";
import { ts, tw } from "./cues";
import { BrainSag, Bubbles, COL, Chest, Face, HR, Head, Ring, Sun, Thermo } from "./IllusYawn";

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
/** mnemonic card: words with highlighted initials, revealed in order */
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
/** 0→1→0 yawn loop */
const yl = (t: number, t0: number, per = 6) => {
  const c = (((t - t0) % per) + per) % per;
  return ramp(c, 0.5, 2.2) * (1 - ramp(c, per * 0.5, per * 0.5 + 1.8));
};
const lab = (o: Record<string, number>) => o;
const HW = 700;
const X = 840; // right column x

/* ===================== 0. INTRO ===================== */
export const SIntro: React.FC = () => (
  <Stage a={-1} b={chE(0) - 0.1}>
    <L a={-1} b="Here's what most">
      {(t) => (
        <>
          <div style={abs(20, 0)}><Head w={HW} open={yl(t, 0.4, 5.5)} air={0} t={t} /></div>
          <div style={abs(X, 60, { width: 960 })}><Big size={112}>What happens when you <Mk p={ramp(t, 0.4, 1.3)}>yawn?</Mk></Big></div>
          <div style={abs(X, 470, pop(t, 1.8))}><Card size={46}>Second by second, <span style={{ color: C.banana }}>inside your body</span></Card></div>
        </>
      )}
    </L>
    <L a="Here's what most" b="Researchers threw">
      {(t, a) => (
        <>
          <div style={abs(20, 0)}><Head w={HW} open={0} /></div>
          <div style={abs(X, 40, { width: 940 })}><Big size={80}>What we were <Mk p={ramp(t, a + 0.3, a + 1.2)}>taught</Mk></Big></div>
          <div style={abs(X, 260, pop(t, a + 1.3))}><Card bg={C.card} color={C.forest} size={58} style={{ border: `4px solid ${C.line}` }}>“You yawn because you’re short on <span style={{ color: C.red }}>oxygen</span>”</Card></div>
          <div style={abs(X, 560, pop(t, a + 3.4))}><Card bg={C.red} size={54}>O₂ ↓ → more yawns?</Card></div>
        </>
      )}
    </L>
    <L a="Researchers threw" b="So what is a yawn">
      {(t, a) => (
        <>
          <div style={abs(20, 40)}><Head w={HW} open={0.3} /></div>
          <div style={abs(X, 20)}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 150, color: C.red, textDecoration: "line-through", textDecorationThickness: 14 * ramp(t, a + 0.8, a + 1.2) }}>OXYGEN</div>
          </div>
          <div style={abs(X, 250, pop(t, a + 1.4))}><Card bg={C.matcha} size={54}>Lower the oxygen and people don’t yawn more</Card></div>
          <div style={abs(X, 500, pop(t, a + 3.6))}><Card bg={C.forest} size={50}>The idea was dropped</Card></div>
        </>
      )}
    </L>
    <L a="So what is a yawn" b="It lasts about">
      {(t, a) => (
        <>
          <div style={abs(20, 0)}><Head w={HW} open={yl(t, a, 4)} t={t} /></div>
          <div style={abs(X, 140, { width: 940 })}><Big size={130}>So what is it <Mk p={ramp(t, a + 0.3, a + 1.2)}>doing?</Mk></Big></div>
        </>
      )}
    </L>
    <L a="It lasts about" b="We'll follow">
      {(t, a) => {
        const o = yl(t, a + 0.2, 7);
        return (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={o} t={t} lab={lab({ mand: ramp(t, a + 3, a + 3.4), tongue: ramp(t, a + 3.6, a + 4), pharynx: ramp(t, a + 4.2, a + 4.6), ear: ramp(t, a + 4.8, a + 5.2), eye: ramp(t, a + 6.4, a + 6.8) })} /></div>
            <div style={abs(X + 170, 20)}><Stat t={t} t0={a + 0.4} big="4–7 s" small="one yawn, start to finish" w={700} /></div>
            <div style={abs(X + 170, 270, { width: 800 })}>
              {["jaw", "tongue", "throat", "ears", "lungs", "eyes"].map((m, i) => (
                <Chip key={m} t={t} t0={a + 3.0 + i * 0.7} bg={i % 2 ? C.card : C.banana}>{m}</Chip>
              ))}
            </div>
          </>
        );
      }}
    </L>
    <L a="We'll follow" b={chE(0) - 0.2}>
      {(t, a) => (
        <>
          <div style={abs(40, 40)}><Stat t={t} t0={a + 1.0} big="4" small="memory tricks for your exam" w={780} /></div>
          <div style={abs(900, 40)}><Stat t={t} t0={a + 5.6} big="3" small="question quiz at the end" bg={C.matcha} w={760} /></div>
          <div style={abs(40, 360, { width: 1100 })}>
            {["My Teeth Move Little", "Lateral Lowers", "Five Chews…", "I Open Pretty Easily", "Cool · Awake · Social"].map((m, i) => (
              <Chip key={m} t={t} t0={a + 2.2 + i * 0.5} bg={i % 2 ? C.card : C.banana} size={36}>{m}</Chip>
            ))}
          </div>
          <div style={abs(1000, 330)}><Head w={420} open={yl(t, a, 5)} /></div>
        </>
      )}
    </L>
  </Stage>
);

/* ===================== 1. THE TRIGGER ===================== */
export const STrigger: React.FC = () => {
  const s = chS(1);
  return (
    <Stage a={s - 0.2} b={chE(1) - 0.1}>
      <L a="Second zero." b="What we do know">
        {(t, a) => (
          <>
            <div style={abs(20, 20)}><BrainSag w={800} hl="" lab={lab({})} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={100}>Second <Mk p={ramp(t, a + 0.3, a + 1.2)}>zero</Mk></Big></div>
            <div style={abs(X + 60, 230, pop(t, a + 2.2))}><Card bg={C.forest} size={50}>Something has to fire the command</Card></div>
            <div style={abs(X + 60, 440, pop(t, a + 4.8))}><Card bg={C.red} size={54}>No single “yawn button” found</Card></div>
          </>
        )}
      </L>
      <L a="What we do know" b="Studies in rats">
        {(t, a) => (
          <>
            <div style={abs(20, 20)}><BrainSag w={800} hl="stem" lab={lab({ stem: ramp(t, a + 0.8, a + 1.3) })} pulse={ramp(t, a + 3.2, a + 6, -0.01, 1)} /></div>
            <div style={abs(X + 60, 60, { width: 900 })}><Big size={92}>A <Mk p={ramp(t, a + 0.3, a + 1.2)}>reflex</Mk></Big></div>
            <div style={abs(X + 60, 250, pop(t, a + 1.6))}><Card bg={C.matcha} size={52}>A set pattern the brainstem can run on its own</Card></div>
          </>
        )}
      </L>
      <L a="Studies in rats" b="The hypothalamus is">
        {(t, a) => (
          <>
            <div style={abs(20, 20)}><BrainSag w={800} hl="hyp" lab={lab({ hyp: ramp(t, a + 2.2, a + 2.7) })} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={72}>Rat studies point to the</Big></div>
            <div style={abs(X + 60, 150, pop(t, a + 1.2))}><Card bg={COL.hyp} color={C.forest} size={56}>paraventricular nucleus of the hypothalamus</Card></div>
            <div style={abs(X + 60, 420, pop(t, a + 5))}><Chip t={t} t0={a + 5} bg={C.card} size={40}>one place that can start it</Chip></div>
          </>
        )}
      </L>
      <L a="The hypothalamus is" b="The brainstem then">
        {(t, a) => (
          <>
            <div style={abs(20, 20)}><BrainSag w={800} hl="hyp" lab={lab({ hyp: 1, thal: ramp(t, a + 1.0, a + 1.5) })} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={84}>Your <Mk p={ramp(t, a + 0.3, a + 1.2)}>control center</Mk></Big></div>
            <div style={abs(X + 60, 260)}>
              {["temperature", "sleep", "hunger"].map((m, i) => (
                <Chip key={m} t={t} t0={a + 3.4 + i * 1.0} bg={[C.banana, C.card, C.matcha][i]} color={i === 2 ? "#fff" : C.forest} size={56}>{m}</Chip>
              ))}
            </div>
          </>
        )}
      </L>
      <L a="The brainstem then" b="The usual triggers">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.1} hl="stem" pulse={ramp(t, a + 0.8, a + 3.4, -0.01, 1)} nerves={ramp(t, a + 3.4, a + 4.2)} lab={lab({ stem: 1 })} /></div>
            <div style={abs(X + 60, 60, { width: 900 })}><Big size={90}>Order sent <Mk p={ramp(t, a + 0.5, a + 1.4)}>down</Mk></Big></div>
            <div style={abs(X + 60, 280, pop(t, a + 3.0))}><Card bg={C.forest} size={52}>…in a fixed sequence</Card></div>
          </>
        )}
      </L>
      <L a="The usual triggers" b="So a yawn">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={yl(t, a + 3, 6)} t={t} /></div>
            <div style={abs(X + 60, 20, { width: 900 })}><Big size={84}>Usual triggers</Big></div>
            <div style={abs(X + 60, 160, { width: 900 })}>
              {[["tired", C.banana], ["bored", C.card], ["waking ↔ sleep", C.matcha], ["before a race", C.red]].map(([m, bg], i) => (
                <Chip key={m} t={t} t0={a + 0.8 + i * 1.5} bg={bg} color={bg === C.matcha || bg === C.red ? "#fff" : C.forest} size={54}>{m}</Chip>
              ))}
            </div>
          </>
        )}
      </L>
      <L a="So a yawn" b={chE(1) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={yl(t, a, 5)} nerves={ramp(t, a + 5.4, a + 6.2)} t={t} /></div>
            <div style={abs(X + 60, 60, pop(t, a + 0.4))}><Card bg={C.matcha} size={64}>Not only a “sleepy” signal</Card></div>
            <div style={abs(X + 60, 240, pop(t, a + 2.2))}><Card bg={C.forest} size={64}>It looks like a <span style={{ color: C.banana }}>change of state</span></Card></div>
            <div style={abs(X + 60, 470, pop(t, a + 6.0))}><Card bg={C.banana} color={C.forest} size={52}>The command leaves through cranial nerves</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 2. THE JAW ===================== */
export const SJaw: React.FC = () => {
  const s = chS(2);
  return (
    <Stage a={s - 0.2} b={chE(2) - 0.1}>
      <L a="Seconds zero to two." b="Your lower jaw">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={ramp(t, a + 0.6, a + 2.4)} lab={lab({ mand: ramp(t, a + 1.8, a + 2.3) })} /></div>
            <div style={abs(X + 60, 60, { width: 900 })}><Big size={110}>The jaw <Mk p={ramp(t, a + 0.4, a + 1.3)}>drops</Mk></Big></div>
            <div style={abs(X + 60, 280, pop(t, a + 1.2))}><Card bg={C.forest} size={56}>0 – 2 s</Card></div>
            <div style={{ ...abs(X + 60, 440), width: 760 }}>
              <div style={{ height: 22, borderRadius: 11, background: C.line, overflow: "hidden" }}><div style={{ width: `${ramp(t, a + 0.6, a + 4) * 40}%`, height: "100%", background: C.matcha }} /></div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.matcha, marginTop: 8, display: "flex", justifyContent: "space-between" }}><span>0 s</span><span>5 s</span></div>
            </div>
          </>
        )}
      </L>
      <L a="Your lower jaw" b="To open wide">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.3} hl="tmj" lab={lab({ mand: ramp(t, a + 0.5, a + 1), tmj: ramp(t, a + 3.2, a + 3.7) })} /></div>
            <div style={abs(X + 60, 60, { width: 900 })}><Big size={84}>Mandible <span style={{ color: C.matcha }}>hangs from</span> the skull</Big></div>
            <div style={abs(X + 60, 330, pop(t, a + 3.2))}><Card bg={C.banana} color={C.forest} size={64}>TMJ = temporomandibular joint</Card></div>
            <div style={abs(X + 60, 540, pop(t, a + 5.2))}><Chip t={t} t0={a + 5.2} bg={C.card} size={44}>just in front of your ear</Chip></div>
          </>
        )}
      </L>
      <L a="To open wide" b="The muscle that drives">
        {(t, a) => {
          const o = ramp(t, a + 2.4, a + 4.4);
          return (
            <>
              <div style={abs(20, 0)}><Head w={HW} open={o} hl="condyle" lab={lab({ condyle: 1 })} /></div>
              <div style={abs(X + 60, 40, { width: 900 })}><Big size={74}>Not a simple <span style={{ color: C.red }}>door hinge</span></Big></div>
              <div style={abs(X + 60, 200, pop(t, a + 3.4))}><Card bg={C.forest} size={56}>The condyle also <span style={{ color: C.banana }}>slides forward</span></Card></div>
              <div style={abs(X + 60, 440, pop(t, a + 5.5))}><Card bg={C.matcha} size={50}>spin + slide</Card></div>
            </>
          );
        }}
      </L>
      <L a="The muscle that drives" b="Gravity helps">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={ramp(t, a, a + 1.5)} hl="lat" mus={{ lat: 1 }} lab={lab({ lat: ramp(t, a + 2.2, a + 2.7) })} /></div>
            <div style={abs(X + 60, 60, pop(t, a + 1.0))}><Card bg={C.red} size={74}>Lateral pterygoid</Card></div>
            <div style={abs(X + 60, 280, pop(t, a + 3))}><Card bg={C.forest} size={52}>pulls the condyle <span style={{ color: C.banana }}>forward</span></Card></div>
          </>
        )}
      </L>
      <L a="Gravity helps" b="Now the closing crew">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.9} lab={lab({ hyoid: ramp(t, a + 3.2, a + 3.7) })} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={84}>Helpers</Big></div>
            <div style={abs(X + 60, 200)}>
              <Chip t={t} t0={a + 0.4} bg={C.banana} size={58}>gravity</Chip><br />
              <Chip t={t} t0={a + 2.6} bg={C.matcha} color="#fff" size={58}>suprahyoid muscles</Chip>
            </div>
            <div style={abs(X + 60, 440, pop(t, a + 6.5))}><Card bg={C.forest} size={46}>mixed nerve supply — no single number</Card></div>
          </>
        )}
      </L>
      <L a="Now the closing crew" b="Here's the trick. My Teeth">
        {(t, a) => {
          const m = tw("masseter", ts("The masseter, the temporalis")), tm = tw("temporalis", m), md = tw("medial", tm), lt = tw("lateral", md);
          const v3 = ts("All four are supplied");
          return (
            <>
              <div style={abs(20, 0)}>
                <Head w={HW} open={0.1} mus={{ mas: ramp(t, m, m + 0.4), tem: ramp(t, tm, tm + 0.4), med: ramp(t, md, md + 0.4), lat: ramp(t, lt, lt + 0.4) }} lab={lab({ mas: ramp(t, m, m + 0.4) * (1 - ramp(t, tm, tm + 0.3)), tem: ramp(t, tm, tm + 0.4) * (1 - ramp(t, md, md + 0.3)), med: ramp(t, md, md + 0.4) * (1 - ramp(t, lt, lt + 0.3)), lat: ramp(t, lt, lt + 0.4) })} />
              </div>
              <div style={abs(X + 60, 20, { width: 900 })}><Big size={74}>Muscles of <Mk p={ramp(t, a + 0.3, a + 1.2)}>mastication</Mk></Big></div>
              <div style={abs(X + 60, 150, { width: 900 })}>
                {[["1 Masseter", m], ["2 Temporalis", tm], ["3 Medial pterygoid", md], ["4 Lateral pterygoid", lt]].map(([n, tt], i) => (
                  <Chip key={n as string} t={t} t0={tt as number} bg={[C.red, C.matcha, C.banana, C.card][i]} color={i === 0 || i === 1 ? "#fff" : C.forest} size={50}>{n}</Chip>
                ))}
              </div>
              <div style={abs(X + 60, 470, pop(t, v3))}><Stat t={t} t0={v3} big="V₃" small="mandibular nerve supplies all four" w={820} /></div>
            </>
          );
        }}
      </L>
      <L a="Here's the trick. My Teeth" b="And a second trick">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.1} mus={{ mas: 1, tem: 1, med: 1, lat: 1 }} /></div>
            <div style={abs(X + 60, 40)}><Mnem t={t} t0={a + 0.2} step={1.3} size={64} title="MNEMONIC 1" w={900} items={[["My", "Masseter"], ["Teeth", "Temporalis"], ["Move", "Medial pterygoid"], ["Little", "Lateral pterygoid"]]} /></div>
          </>
        )}
      </L>
      <L a="And a second trick" b="Say it back. My">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={ramp(t, a + 3.2, a + 5)} hl="lat" mus={{ lat: 1, mas: 0.35, tem: 0.35, med: 0.35 }} lab={lab({ lat: ramp(t, a + 3.2, a + 3.7) })} /></div>
            <div style={abs(X + 60, 40)}><Mnem t={t} t0={a + 0.2} step={1} size={74} title="MNEMONIC 2" w={900} items={[["Lateral", "Lowers"]]} /></div>
            <div style={abs(X + 60, 280, pop(t, a + 3.4))}><Card bg={C.red} size={52}>Lateral pterygoid <span style={{ color: C.banana }}>opens</span></Card></div>
            <div style={abs(X + 60, 440, pop(t, a + 5.4))}><Card bg={C.matcha} size={52}>The other three <span style={{ color: C.banana }}>close</span></Card></div>
          </>
        )}
      </L>
      <L a="Say it back. My" b="During a yawn">
        {(t, a) => (
          <>
            <div style={abs(40, 20, pop(t, a))}><Mnem t={t} t0={a} step={0.2} size={54} w={820} items={[["My", "Masseter"], ["Teeth", "Temporalis"], ["Move", "Medial pterygoid"], ["Little", "Lateral pterygoid"]]} /></div>
            <div style={abs(940, 100, pop(t, a + 0.6))}><Mnem t={t} t0={a + 0.6} step={0.2} size={70} w={820} items={[["Lateral", "Lowers"]]} /></div>
            <div style={abs(940, 330, pop(t, a + 1.6))}><Card bg={C.banana} color={C.forest} size={54}>Say them back!</Card></div>
          </>
        )}
      </L>
      <L a="During a yawn" b={chE(2) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={1} mus={{ mas: 1, tem: 1, med: 1 }} /></div>
            <div style={abs(X + 60, 60, { width: 900 })}><Big size={84}>Closing muscles <Mk p={ramp(t, a + 0.4, a + 1.3)}>stretched long</Mk></Big></div>
            <div style={abs(X + 60, 360, pop(t, a + 3))}><Card bg={C.matcha} size={54}>part of why a yawn feels so satisfying</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 3. THROAT, EARS, BREATH ===================== */
export const SThroat: React.FC = () => {
  const s = chS(3);
  return (
    <Stage a={s - 0.2} b={chE(3) - 0.1}>
      <L a="Seconds one to three." b="The soft palate lifts">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={ramp(t, a + 0.4, a + 3)} lab={lab({ tongue: ramp(t, a + 2.2, a + 2.7), larynx: ramp(t, a + 4.4, a + 4.9), hyoid: ramp(t, a + 4.4, a + 4.9) })} hl="tongue" /></div>
            <div style={abs(X + 60, 50, { width: 900 })}><Big size={84}>Throat and <Mk p={ramp(t, a + 0.3, a + 1.2)}>ears</Mk></Big></div>
            <div style={abs(X + 60, 250)}>
              <Chip t={t} t0={a + 2.2} bg={C.red} color="#fff" size={52}>tongue → back and down</Chip><br />
              <Chip t={t} t0={a + 4.4} bg={C.banana} size={52}>larynx + hyoid → down</Chip>
            </div>
          </>
        )}
      </L>
      <L a="The soft palate lifts" b="At the same time">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={1} hl="pharynx" lab={lab({ pharynx: ramp(t, a + 1, a + 1.5) })} /></div>
            <div style={abs(X + 60, 40, pop(t, a + 0.6))}><Card bg={C.forest} size={52}>Soft palate <span style={{ color: C.banana }}>lifts</span></Card></div>
            <div style={abs(X + 60, 200, pop(t, a + 1.6))}><Stat t={t} t0={a + 1.6} big="3–4×" small="pharynx width vs resting" bg={COL.blue} w={760} /></div>
            <div style={abs(X + 60, 470, pop(t, a + 5.4))}><Card bg={C.matcha} size={48}>a wide open tunnel behind the tongue</Card></div>
          </>
        )}
      </L>
      <L a="At the same time" b="Then there's the ear pop">
        {(t, a) => (
          <>
            <div style={abs(20, 20)}><Chest w={740} p={ramp(t, a + 1, a + 4)} lab={lab({ dia: ramp(t, a + 2.2, a + 2.7), rib: ramp(t, a + 3.2, a + 3.7), tra: ramp(t, a + 5.6, a + 6) })} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={76}>Slow, <Mk p={ramp(t, a + 0.4, a + 1.3)}>deep breath in</Mk></Big></div>
            <div style={abs(X + 60, 260)}>
              <Chip t={t} t0={a + 2.2} bg={COL.musc} color="#fff" size={50}>diaphragm contracts</Chip><br />
              <Chip t={t} t0={a + 3.2} bg={C.card} size={50}>rib muscles contract</Chip>
            </div>
            <div style={abs(X + 60, 500, pop(t, a + 6.2))}><Card bg={C.forest} size={46}>far bigger than a normal breath</Card></div>
          </>
        )}
      </L>
      <L a="Then there's the ear pop" b="Now let's tie it">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={1} hl="tube" tube={ramp(t, a + 7, a + 7.6)} t={t} lab={lab({ ear: ramp(t, a + 1.0, a + 1.5), tube: ramp(t, a + 2.2, a + 2.7) })} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={92}>The <Mk p={ramp(t, a + 0.4, a + 1.3)}>ear pop</Mk></Big></div>
            <div style={abs(X + 60, 230, pop(t, a + 2.2))}><Card bg={COL.blue} size={48}>Eustachian tube: middle ear ↔ throat, normally shut</Card></div>
            <div style={abs(X + 60, 480, pop(t, a + 6.2))}><Card bg={C.matcha} size={48}>opens → pressure evens out</Card></div>
          </>
        )}
      </L>
      <L a="Now let's tie it" b="Here's the trick. Five">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.8} nerves={ramp(t, a + 0.6, a + 1.2)} lab={lab({ n5: ramp(t, a + 1.0, a + 1.4), n7: ramp(t, a + 2.2, a + 2.6), n910: ramp(t, a + 3.4, a + 3.8), n12: ramp(t, a + 5.4, a + 5.8) })} /></div>
            <div style={abs(X + 60, 30, { width: 900 })}><Big size={64}>Cranial nerves in a yawn</Big></div>
            <div style={abs(X + 60, 140, { width: 900 })}>
              <Chip t={t} t0={a + 1.0} bg="#C98A1B" color="#fff" size={50}>V · jaw</Chip>
              <Chip t={t} t0={a + 2.2} bg="#9A7A10" color="#fff" size={50}>VII · face</Chip><br />
              <Chip t={t} t0={a + 3.4} bg="#2E8F52" color="#fff" size={50}>IX + X · throat, larynx</Chip><br />
              <Chip t={t} t0={a + 5.4} bg="#7C4DC4" color="#fff" size={50}>XII · tongue</Chip>
            </div>
          </>
        )}
      </L>
      <L a="Here's the trick. Five" b="Say it back. Five">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={0.8} nerves={1} /></div>
            <div style={abs(X + 60, 40)}><Mnem t={t} t0={a + 0.2} step={1.4} size={58} title="MNEMONIC 3" w={900} items={[["Five", "Chews"], ["Seven", "Faces"], ["Nine & Ten", "Swallow"], ["Twelve", "Licks"]]} /></div>
          </>
        )}
      </L>
      <L a="Say it back. Five" b="One yawn uses">
        {(t, a) => (
          <>
            <div style={abs(40, 60)}><Mnem t={t} t0={a} step={0.25} size={64} w={900} items={[["Five", "Chews"], ["Seven", "Faces"], ["Nine & Ten", "Swallow"], ["Twelve", "Licks"]]} /></div>
            <div style={abs(1020, 160, pop(t, a + 0.8))}><Head w={600} open={1} nerves={1} /></div>
          </>
        )}
      </L>
      <L a="One yawn uses" b={chE(3) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={yl(t, a, 5)} nerves={1} /></div>
            <div style={abs(X + 60, 120, pop(t, a + 0.3))}><Stat t={t} t0={a + 0.3} big="5" small="cranial nerves at once" bg={C.red} w={760} /></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 4. THE PEAK ===================== */
export const SPeak: React.FC = () => {
  const s = chS(4);
  return (
    <Stage a={s - 0.2} b={chE(4) - 0.1}>
      <L a="Seconds three to five." b="Your eyes squeeze">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={1} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={110}>The <Mk p={ramp(t, a + 0.4, a + 1.3)}>peak</Mk></Big></div>
            <div style={abs(X + 60, 270, pop(t, a + 1.4))}><Card bg={C.forest} size={56}>3 – 5 s</Card></div>
            <div style={abs(X + 60, 440, pop(t, a + 3.6))}><Card bg={C.red} size={52}>jaw + throat muscles stretch to their maximum</Card></div>
          </>
        )}
      </L>
      <L a="Your eyes squeeze" b="There's also a change">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={1} tears={ramp(t, a + 3, a + 4.5)} lab={lab({ eye: ramp(t, a + 0.6, a + 1.1) })} /></div>
            <div style={abs(X + 60, 40, pop(t, a + 1.4))}><Card bg={C.forest} size={52}>Muscles around the eyes tense</Card></div>
            <div style={abs(X + 60, 230, pop(t, a + 3.2))}><Card bg={COL.blue} size={52}>Tears: lacrimal gland (facial nerve helps control it)</Card></div>
            <div style={abs(X + 60, 500, pop(t, a + 6))}><Chip t={t} t0={a + 6} bg={C.banana} size={46}>arms and neck stretch too</Chip></div>
          </>
        )}
      </L>
      <L a="There's also a change" b="Then it ends">
        {(t, a) => (
          <>
            <div style={abs(40, 40)}><HR w={1000} p={ramp(t, a + 2.4, a + 8.6)} /></div>
            <div style={abs(1100, 30, pop(t, a + 0.6))}><Stat t={t} t0={a + 0.6} big="+ a few" small="beats per minute in one study" w={660} /></div>
            <div style={abs(1100, 280, pop(t, a + 8))}><Card bg={C.matcha} size={46}>back to baseline within ~10–15 s</Card></div>
            <div style={abs(40, 470, pop(t, a + 10))}><Card bg={C.forest} size={50}>A short alert signal — a nudge toward waking up</Card></div>
          </>
        )}
      </L>
      <L a="Then it ends" b="Five steps">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={1 - ramp(t, a + 0.6, a + 2.4)} air={ramp(t, a + 2, a + 2.8)} t={t} /></div>
            <div style={abs(X + 60, 60, { width: 900 })}><Big size={100}>Muscles <Mk p={ramp(t, a + 0.4, a + 1.3)}>let go</Mk></Big></div>
            <div style={abs(X + 60, 280, pop(t, a + 2.2))}><Card bg={C.matcha} size={58}>you breathe out</Card></div>
            <div style={abs(X + 60, 450, pop(t, a + 4.2))}><Card bg={C.banana} color={C.forest} size={50}>often with a sound — and it feels like a small reward</Card></div>
          </>
        )}
      </L>
      <L a="Five steps" b="Here's the trick. I Open">
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={yl(t, a, 6)} air={0.0} t={t} /></div>
            <div style={abs(X + 60, 20, { width: 900 })}><Big size={64}>One yawn, 5 steps</Big></div>
            <div style={abs(X + 60, 120, { width: 940 })}>
              {["1 Breathe in", "2 Open wide", "3 Peak stretch", "4 Let go", "5 Breathe out"].map((m, i) => (
                <Chip key={m} t={t} t0={a + 1.0 + i * 0.9} bg={[C.card, C.banana, C.red, C.matcha, COL.blue][i]} color={i >= 2 ? "#fff" : C.forest} size={50}>{m}</Chip>
              ))}
            </div>
          </>
        )}
      </L>
      <L a="Here's the trick. I Open" b={chE(4) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={yl(t, a + 1, 6)} t={t} /></div>
            <div style={abs(X + 60, 60)}><Mnem t={t} t0={a + 0.2} step={0.9} size={68} title="MNEMONIC 4" w={900} items={[["I", "Inhale"], ["Open", "wide"], ["Pretty", "Peak"], ["Easily", "Exhale"]]} /></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 5. WHY ===================== */
export const SWhy: React.FC = () => {
  const s = chS(5);
  return (
    <Stage a={s - 0.2} b={chE(5) - 0.1}>
      <L a="So why does your body" b="The gone one">
        {(t, a) => (
          <>
            <div style={abs(40, 20)}><Big size={170}><Mk p={ramp(t, a + 0.3, a + 1.3)}>Why?</Mk></Big></div>
            <div style={abs(700, 60, pop(t, a + 1.6))}><Card bg={C.forest} size={64}>Honestly, nobody knows for certain</Card></div>
            <div style={abs(40, 420)}>
              <Chip t={t} t0={a + 4.2} bg={C.banana} size={54}>idea 1</Chip><Chip t={t} t0={a + 4.8} bg={C.card} size={54}>idea 2</Chip><Chip t={t} t0={a + 5.4} bg={C.matcha} color="#fff" size={54}>idea 3</Chip>
              <Chip t={t} t0={a + 6.2} bg={C.red} color="#fff" size={54}>1 idea is gone</Chip>
            </div>
          </>
        )}
      </L>
      <L a="The gone one" b="The first idea">
        {(t, a) => (
          <>
            <div style={abs(20, 20)}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 210, color: C.red, textDecoration: "line-through", textDecorationThickness: 18 * ramp(t, a + 3.4, a + 3.8) }}>OXYGEN</div></div>
            <div style={abs(40, 300, pop(t, a + 1.0))}><Stat t={t} t0={a + 1.0} big="3–5% CO₂" small="breathed in, or exercise: no change in yawning" bg={COL.blue} w={1000} /></div>
            <div style={abs(40, 560, pop(t, a + 6.4))}><Card bg={C.forest} size={52}>If yawning fixed blood gases, it would have</Card></div>
          </>
        )}
      </L>
      <L a="The first idea" b="The second idea">
        {(t, a) => (
          <>
            <div style={abs(40, 20)}><Thermo w={420} p={ramp(t, a + 2.4, a + 4.4)} /></div>
            <div style={abs(500, 40, { width: 1200 })}><Big size={92}>Idea 1 · <Mk p={ramp(t, a + 0.3, a + 1.2)}>brain cooling</Mk></Big></div>
            <div style={abs(500, 220, pop(t, a + 1.4))}><Card bg={COL.blue} size={50}>A deep breath of cooler air + blood flow may lower brain temperature</Card></div>
            <div style={abs(500, 470, pop(t, a + 6.2))}><Card bg={C.matcha} size={46}>Yawns appear around heat stress · rat study measured temperature changes</Card></div>
          </>
        )}
      </L>
      <L a="The second idea" b="The third">
        {(t, a) => (
          <>
            <div style={abs(40, 20)}><Sun w={420} p={ramp(t, a, a + 2)} /></div>
            <div style={abs(500, 40, { width: 1200 })}><Big size={92}>Idea 2 · <Mk p={ramp(t, a + 0.3, a + 1.2)}>arousal</Mk></Big></div>
            <div style={abs(500, 250, pop(t, a + 1.4))}><Card bg={C.banana} color={C.forest} size={54}>A yawn wakes the brain up a little</Card></div>
            <div style={abs(500, 470, pop(t, a + 4))}><Card bg={C.red} size={46}>heart rate ↑ · facial muscles tense</Card></div>
          </>
        )}
      </L>
      <L a="The third" b="Here's the trick. Cool">
        {(t, a) => (
          <>
            <div style={abs(40, 20)}><Bubbles w={420} /></div>
            <div style={abs(500, 40, { width: 1200 })}><Big size={92}>Idea 3 · <Mk p={ramp(t, a + 0.3, a + 1.2)}>social</Mk></Big></div>
            <div style={abs(500, 250, pop(t, a + 1.4))}><Card bg={C.matcha} size={54}>May signal boredom or tiredness</Card></div>
            <div style={abs(500, 470, pop(t, a + 4))}><Card bg={C.forest} size={50}>…and sync up a group</Card></div>
          </>
        )}
      </L>
      <L a="Here's the trick. Cool" b="Say it back. Cool">
        {(t, a) => (
          <>
            <div style={abs(40, 40)}><Mnem t={t} t0={a + 0.2} step={1.2} size={80} title="MNEMONIC 5" w={1100} items={[["Cool", "brain cooling"], ["Awake", "arousal"], ["Social", "social signal"]]} /></div>
            <div style={abs(1200, 120)}><Thermo w={300} p={ramp(t, a + 0.8, a + 2)} /></div>
          </>
        )}
      </L>
      <L a="Say it back. Cool" b="Keep in mind">
        {(t, a) => (
          <>
            <div style={abs(40, 40)}><Mnem t={t} t0={a} step={0.2} size={80} w={1100} items={[["Cool", "brain cooling"], ["Awake", "arousal"], ["Social", "social signal"]]} /></div>
            <div style={abs(40, 420, pop(t, a + 0.8))}><Card bg={C.banana} color={C.forest} size={60}>Cool. Awake. Social.</Card></div>
          </>
        )}
      </L>
      <L a="Keep in mind" b={chE(5) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(40, 60)}><Card bg={C.forest} size={64}>All three can be <span style={{ color: C.banana }}>partly right</span></Card></div>
            <div style={abs(40, 300, pop(t, a + 2.4))}><Card bg={C.matcha} size={60}>The science is still being worked out</Card></div>
            <div style={abs(1100, 130)}><Thermo w={200} p={1} /></div><div style={abs(1300, 130)}><Sun w={200} p={1} /></div><div style={abs(1500, 130)}><Bubbles w={200} /></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 6. WHY IT SPREADS ===================== */
const FaceRow: React.FC<{ t: number; t0: number; n?: number; w?: number; per?: number }> = ({ t, t0, n = 6, w = 190, per = 0.9 }) => (
  <div style={{ display: "flex", gap: 20 }}>
    {Array.from({ length: n }, (_, i) => {
      const st = t0 + i * per;
      const y = ramp(t, st, st + 0.6) * (1 - ramp(t, st + 2.4, st + 3.2));
      return <Face key={i} w={w} yawn={y} ring={y > 0.5} tone={["#F2C79B", "#E8B084", "#D49A63", "#F6D3B0", "#C98A55", "#EDBE92"][i % 6]} />;
    })}
  </div>
);
export const SSpread: React.FC = () => {
  const s = chS(6);
  return (
    <Stage a={s - 0.2} b={chE(6) - 0.1}>
      <L a="Now, the strangest" b="Studies find">
        {(t, a) => (
          <>
            <div style={abs(40, 40, { width: 1700 })}><Big size={130}>Yawns <Mk p={ramp(t, a + 0.4, a + 1.4)}>spread</Mk></Big></div>
            <div style={abs(40, 300)}><FaceRow t={t} t0={a + 2.2} w={250} n={6} per={0.8} /></div>
            <div style={abs(40, 590, pop(t, a + 5))}><Card bg={C.forest} size={50}>Just seeing or hearing one can set it off</Card></div>
          </>
        )}
      </L>
      <L a="Studies find" b="In one set">
        {(t, a) => (
          <>
            <div style={abs(40, 40)}><Stat t={t} t0={a + 0.6} big="40–60%" small="of people are susceptible" w={900} bg={C.matcha} /></div>
            <div style={abs(40, 330)}><FaceRow t={t} t0={a + 2} w={200} n={5} per={1.1} /></div>
          </>
        )}
      </L>
      <L a="In one set" b="Researchers link">
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}><Big size={70}>Yawning videos vs. no-yawn videos</Big></div>
            <div style={abs(40, 150, { width: 1500 })}>
              {[["yawn videos", 41.5, C.red, a + 1.6], ["no-yawn videos", 9, C.matcha, a + 3.4]].map(([n, v, bg, t0]) => (
                <div key={n as string} style={{ marginBottom: 30 }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 46, color: C.forest }}>{n}</div>
                  <div style={{ height: 90, width: 1400 * ((v as number) / 50) * ramp(t, t0 as number, (t0 as number) + 1.2), background: bg as string, borderRadius: 24, display: "flex", alignItems: "center", paddingLeft: 24, fontFamily: FONT, fontWeight: 800, fontSize: 64, color: "#fff", minWidth: 150 }}>{ramp(t, t0 as number, (t0 as number) + 1.2) > 0.5 ? `${v}%` : ""}</div>
                </div>
              ))}
            </div>
            <div style={abs(40, 520, pop(t, a + 6))}><Card bg={C.forest} size={48}>share of the time viewers yawned</Card></div>
          </>
        )}
      </L>
      <L a="Researchers link" b="Yawning starts">
        {(t, a) => (
          <>
            <div style={abs(40, 40, { width: 1700 })}><Big size={92}>Linked to <Mk p={ramp(t, a + 0.4, a + 1.3)}>empathy</Mk></Big></div>
            <div style={abs(40, 250, pop(t, a + 2))}><Card bg={C.matcha} size={54}>Catch it more from friends and family than from strangers</Card></div>
            <div style={abs(40, 470, pop(t, a + 5.6))}><Card bg={C.red} size={54}>Still debated: a leading idea, not a proven fact</Card></div>
          </>
        )}
      </L>
      <L a="Yawning starts" b="Adults average">
        {(t, a) => (
          <>
            <div style={abs(40, 40)}><Stat t={t} t0={a + 1.0} big="~12 wks" small="after conception: a fetus starts yawning" w={900} bg={C.forest} /></div>
            <div style={abs(1000, 40)}><Stat t={t} t0={a + 4.6} big="~25 / day" small="possible fetal yawns" w={760} bg={C.matcha} /></div>
            <div style={abs(40, 360)}><Face w={240} yawn={ramp(t, a + 2, a + 3) * (1 - ramp(t, a + 5, a + 6))} tone="#F3C7C0" /></div>
          </>
        )}
      </L>
      <L a="Adults average" b={chE(6) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(40, 40)}><Stat t={t} t0={a + 0.2} big="~9 / day" small="average yawns per adult" w={800} bg={C.forest} /></div>
            <div style={abs(40, 330)}><FaceRow t={t} t0={a + 3.4} w={200} n={5} per={0.7} /></div>
            <div style={abs(40, 580, pop(t, a + 3.6))}><Card bg={C.banana} color={C.forest} size={50}>This video has probably cost you a couple already</Card></div>
          </>
        )}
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
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={yl(t, a, 5)} /></div>
            <div style={abs(X + 60, 120, { width: 900 })}><Big size={130}><Mk p={ramp(t, a + 0.3, a + 1.3)}>4</Mk> exam mix-ups</Big></div>
          </>
        )}
      </L>
      <L a="Mix-up one." b="Mix-up two.">
        {(t, a) => <Myth t={t} a={a} n={1} myth="A yawn means you need oxygen" fact="That theory was dropped" visual={<div style={{ width: HW, paddingTop: 60 }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 200, color: C.red, textDecoration: "line-through", textDecorationThickness: 16 }}>O₂</div></div>} />}
      </L>
      <L a="Mix-up two." b="Mix-up three.">
        {(t, a) => <Myth t={t} a={a} n={2} myth="Lateral pterygoid closes the jaw" fact="It opens it — Lateral Lowers" visual={<Head w={HW} open={ramp(t, a + 3, a + 5)} hl="lat" mus={{ lat: 1 }} />} />}
      </L>
      <L a="Mix-up three." b="Mix-up four.">
        {(t, a) => <Myth t={t} a={a} n={3} myth="Each chewing muscle has its own nerve" fact="All four share V₃, the mandibular nerve" visual={<Head w={HW} open={0.1} mus={{ mas: 1, tem: 1, med: 1, lat: 1 }} />} />}
      </L>
      <L a="Mix-up four." b="One more clinical">
        {(t, a) => <Myth t={t} a={a} n={4} myth="Yawning is only about sleep" fact="Tied to changes of state — no single proven cause" visual={<div style={{ paddingTop: 40 }}><BrainSag w={760} hl="hyp" lab={lab({ hyp: 1 })} /></div>} />}
      </L>
      <L a="One more clinical" b={chE(7) - 0.2}>
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Head w={HW} open={ramp(t, a + 1, a + 3)} slip={ramp(t, a + 4, a + 6)} hl="condyle" mus={{ lat: 1 }} lab={lab({ condyle: 1 })} /></div>
            <div style={abs(X + 60, 40, { width: 900 })}><Big size={78}>Clinical link</Big></div>
            <div style={abs(X + 60, 160, pop(t, a + 1.4))}><Card bg={C.forest} size={48}>Very wide opening: the condyle can slip too far forward</Card></div>
            <div style={abs(X + 60, 410, pop(t, a + 4.4))}><Card bg={C.red} size={56}>TMJ dislocation</Card></div>
            <div style={abs(X + 60, 540, pop(t, a + 7))}><Chip t={t} t0={a + 7} bg={C.banana} size={44}>same forward slide you just learned</Chip></div>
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
        {(t, a) => (
          <>
            <div style={abs(40, 40, { width: 1100 })}><Big size={150}>Quick <Mk p={ramp(t, a + 0.3, a + 1.3)}>quiz</Mk></Big></div>
            <div style={abs(40, 330, { width: 1000, ...pop(t, a + 0.6) })}><Card bg={C.matcha} size={60}>3 questions · 5 seconds each</Card></div>
            <div style={abs(1100, 80)}><Head w={620} open={yl(t, a, 4)} /></div>
          </>
        )}
      </L>
      <QuizQ n={1} q="Which muscle opens the jaw by pulling the condyle forward?" ans="Lateral pterygoid" a="Question one." b="Question two." cd={ts("Three. Two. One.", 1)} ansCue="The lateral pterygoid." visual={(t) => <Head w={HW} open={ramp(t, ts("The lateral pterygoid."), ts("The lateral pterygoid.") + 1.5)} hl="lat" mus={{ lat: ramp(t, ts("The lateral pterygoid.") - 0.1, ts("The lateral pterygoid.") + 0.3) }} />} />
      <QuizQ n={2} q="Which nerve supplies all four muscles of mastication?" ans="Mandibular nerve (V₃)" a="Question two." b="Question three." cd={ts("Three. Two. One.", 2)} ansCue="The mandibular nerve" visual={(t) => { const c = ts("The mandibular nerve"); return <Head w={HW} open={0.1} nerves={ramp(t, c, c + 0.6)} mus={{ mas: 1, tem: 1, med: 1, lat: 1 }} lab={lab({ n5: ramp(t, c, c + 0.6) })} />; }} />
      <QuizQ n={3} q="Which popular idea about why we yawn was thrown out?" ans="The oxygen theory" a="Question three." b="If you got three" cd={ts("Three. Two. One.", 3)} ansCue="The oxygen theory." visual={(t) => <div style={{ width: HW, paddingTop: 60 }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 200, color: C.red, textDecoration: "line-through", textDecorationThickness: 16 * ramp(t, ts("The oxygen theory."), ts("The oxygen theory.") + 0.4) }}>O₂</div></div>} />
      <L a="If you got three" b={END}>
        {(t, a) => (
          <>
            <div style={abs(20, 40)}><Head w={560} open={yl(t, a, 5)} /></div>
            <div style={abs(620, 20, pop(t, ts("For the printable")))}>
              <div style={{ background: C.forest, color: C.paper, borderRadius: 40, padding: "26px 36px", fontFamily: FONT, fontWeight: 800, width: 1000, boxShadow: "0 14px 0 rgba(31,42,20,0.2)" }}>
                <div style={{ fontSize: 40, color: C.banana, letterSpacing: 3 }}>FREE PDF</div>
                <div style={{ fontSize: 68, lineHeight: 1.05 }}>10 anatomy cheat sheets</div>
                <div style={{ fontSize: 40, color: C.matchaLight }}>link in the description</div>
              </div>
            </div>
            <div style={abs(620, 290, pop(t, ts("Next video, we quiz")))}><Card bg={C.red} size={50}>NEXT: Muscles of Mastication quiz</Card></div>
            <div style={abs(620, 440, { width: 1080, ...pop(t, ts("And tell me")) })}><Card bg={C.banana} color={C.forest} size={48}>Comment: which of the 4 mix-ups did you get wrong?</Card></div>
            <div style={abs(620, 630, pop(t, ts("And tell me") + 3))}><Card bg={C.matcha} size={46}>Follow Book Plume Anatomy</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

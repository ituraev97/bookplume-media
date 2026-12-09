import React from "react";
import { Img, staticFile } from "remotion";
import { C, FONT, ramp, useT } from "./kit";
import { Facts, Stage } from "./Chrome16";
import { Plate } from "./Plates";
import { CHAPTERS, END } from "./timeline";
import { ts, tw } from "./cues";
import { AirGraph, Countdown, DiaphragmBelow, DurationScale, LaughIcon, Larynx, NerveRoots, PillIcon, ReflexArc, RLNLoops, StomachIcon, Torso } from "./IllusHic";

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
const Chip: React.FC<{ t: number; t0: number; children: React.ReactNode; bg?: string; color?: string }> = ({ t, t0, children, bg = C.card, color = C.forest }) => (
  <div style={{ ...pop(t, t0), display: "inline-block", background: bg, color, border: `3px solid ${C.forest}`, borderRadius: 999, padding: "8px 24px 10px", fontFamily: FONT, fontWeight: 800, fontSize: 36, margin: "0 12px 14px 0" }}>{children}</div>
);
const Layer: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => {
  const t = useT();
  if (t < a - 0.05 || t > b + 0.3) return null;
  const o = ramp(t, a, a + 0.35) * (1 - ramp(t, b - 0.1, b + 0.25));
  return <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>;
};
const hic = (t: number, t0: number) => ramp(t, t0, t0 + 0.12) * (1 - ramp(t, t0 + 0.3, t0 + 0.8));
const lerpMap = (t: number, m: [number, number][]) => {
  if (t <= m[0][0]) return m[0][1];
  for (let i = 1; i < m.length; i++) {
    if (t <= m[i][0]) {
      const k = (t - m[i - 1][0]) / (m[i][0] - m[i - 1][0]);
      return m[i - 1][1] + (m[i][1] - m[i - 1][1]) * k;
    }
  }
  return m[m.length - 1][1];
};
const chS = (i: number) => CHAPTERS[i].s;
const chE = (i: number) => (i < CHAPTERS.length - 1 ? CHAPTERS[i + 1].s : END);

/* ===================== 0. INTRO ===================== */
export const SIntro: React.FC = () => {
  const t = useT();
  const a1 = ts("The hic is not"), a2 = ts("The sound is your vocal"), a3 = ts("A hiccup is two events"), a4 = ts("So what sets this off");
  const per = (t - 1.2) % 2.4;
  const d = t > 1.2 && t < a2 ? hic(per < 0 ? 9 : per, 0.2) : 0;
  const lc = ramp(t, a2 + 1.0, a2 + 1.15);
  return (
    <Stage a={-1} b={chE(0) - 0.1}>
      <Layer a={-1} b={a1}>
        <div style={abs(40, 70, { width: 1000 })}>
          <Big size={112}>
            What happens when you <Mk p={ramp(t, 0.5, 1.5)}>hiccup?</Mk>
          </Big>
        </div>
        <div style={abs(40, 470, pop(t, 3.6))}>
          <Card size={44}>
            The part <span style={{ color: C.banana }}>almost nobody</span> gets right
          </Card>
        </div>
        <div style={abs(1020, 10)}>
          <Torso w={520} d={d} nerve={1} stomach={0} />
        </div>
      </Layer>
      <Layer a={a1} b={a2}>
        <div style={abs(60, 10)}>
          <Torso w={540} d={hic(((t - a1) % 2.2), 0.2)} hot={1} nerve={0} showNerve={false} />
        </div>
        <div style={abs(700, 90, { width: 1000 })}>
          <Big size={92}>
            The <Mk p={ramp(t, a1, a1 + 1)}>hic</Mk> is not a sound your diaphragm makes
          </Big>
        </div>
        <div style={abs(700, 470, pop(t, ts("Your diaphragm is completely")))}>
          <Card bg={C.matcha}>The diaphragm is completely silent</Card>
        </div>
      </Layer>
      <Layer a={a2} b={a3}>
        <div style={abs(60, 70)}>
          <Larynx w={600} c={lc} flash={ramp(t, a2 + 1.0, a2 + 1.2) * (1 - ramp(t, a2 + 1.4, a2 + 2.2))} />
        </div>
        <div style={abs(760, 70, { width: 980 })}>
          <Big size={88}>
            The sound is your <Mk p={ramp(t, a2 + 0.5, a2 + 1.4)}>vocal cords slamming shut</Mk>
          </Big>
        </div>
        <div style={abs(760, 470, pop(t, a2 + 1.2))}>
          <Card bg={C.red} size={96} style={{ transform: `rotate(-3deg) scale(${0.6 + 0.4 * ramp(t, a2 + 1.2, a2 + 1.5)})` }}>HIC!</Card>
        </div>
      </Layer>
      <Layer a={a3} b={a4}>
        <div style={abs(40, 40, { width: 1720 })}>
          <Big size={78}>A hiccup = two events, a split second apart</Big>
        </div>
        <div style={abs(40, 250, { width: 820, ...pop(t, ts("First, a muscle under")) })}>
          <Card bg={C.matcha} size={50}>
            <div style={{ color: C.banana, fontSize: 90, lineHeight: 1 }}>1</div>A muscle under your lungs jerks downward
          </Card>
        </div>
        <div style={abs(940, 250, { width: 820, ...pop(t, ts("Then your voice box")) })}>
          <Card bg={C.red} size={50}>
            <div style={{ color: C.banana, fontSize: 90, lineHeight: 1 }}>2</div>Your voice box snaps shut on the air rushing in
          </Card>
        </div>
      </Layer>
      <Layer a={a4} b={chE(0) + 0.3}>
        <div style={abs(40, 40, { width: 1720 })}>
          <Big size={84}>Follow <Mk p={ramp(t, a4 + 0.5, a4 + 1.5)}>one hiccup</Mk> from first spark to last hic</Big>
        </div>
        <div style={abs(40, 270, { display: "flex", gap: 24, width: 1720 })}>
          {[
            { k: "Which muscle?", t0: tw("muscle", a4) },
            { k: "Which nerves?", t0: tw("nerves", a4) },
            { k: "Which brainstem loop?", t0: tw("loop", a4) },
          ].map((c) => (
            <div key={c.k} style={{ flex: 1, ...pop(t, c.t0) }}>
              <Card size={46} style={{ textAlign: "center" }}>{c.k}</Card>
            </div>
          ))}
        </div>
        <div style={abs(40, 520, { display: "flex", gap: 24, width: 1720 })}>
          <div style={{ flex: 1, ...pop(t, ts("Follow one hiccup")) }}>
            <Card bg={C.banana} color={C.forest} size={44} style={{ textAlign: "center" }}>3 exam mnemonics</Card>
          </div>
          <div style={{ flex: 1, ...pop(t, ts("There's a three question")) }}>
            <Card bg={C.matcha} size={44} style={{ textAlign: "center" }}>3-question quiz at the end</Card>
          </div>
        </div>
      </Layer>
    </Stage>
  );
};

/* ===================== 1. THE MUSCLE ===================== */
export const SMuscle: React.FC = () => {
  const t = useT();
  const s0 = chS(1);
  const bAtt = ts("It attaches all the way");
  const bCru = ts("Two pillars called crura");
  const bCen = ts("In the middle, the muscle");
  const bIns = ts("When you breathe in");
  const bNow = ts("Now, its wiring");
  const bSide = ts("There's one phrenic nerve");
  const bC3 = ts("Here's the classic memory");
  const bEnd = chE(1);
  const flat = ramp(t, bIns + 1.0, bIns + 3.0);
  return (
    <Stage a={s0 + 2.0} b={bEnd - 0.1}>
      <Layer a={s0 + 2.0} b={bAtt}>
        <div style={abs(60, 10)}>
          <Torso w={560} d={0} hot={ramp(t, s0 + 2.4, s0 + 3.2)} nerve={0} showNerve={false} />
        </div>
        <div style={abs(760, 90, { width: 980 })}>
          <Big size={96}>
            The <Mk p={ramp(t, s0 + 2.4, s0 + 3.4)}>diaphragm</Mk>
          </Big>
        </div>
        <div style={abs(760, 330, { width: 980, ...pop(t, ts("The diaphragm is a dome")) })}>
          <Card size={50}>A dome-shaped sheet of skeletal muscle between your chest and your abdomen</Card>
        </div>
      </Layer>
      <Layer a={bAtt} b={bIns}>
        <div style={abs(10, 20)}>
          <DiaphragmBelow w={900} t={t} a={9999} b={9999} c={9999} />
        </div>
        <div style={abs(950, 10, { width: 800, ...pop(t, bAtt) })}>
          <Big size={66}>Where it <Mk p={ramp(t, bAtt, bAtt + 1)}>attaches</Mk></Big>
        </div>
        <div style={abs(950, 100, { width: 800, display: "flex", flexDirection: "column", gap: 12 })}>
          {[
            { t0: tw("xiphoid", bAtt), k: "FRONT", v: "xiphoid process" },
            { t0: tw("lower", bAtt), k: "SIDES", v: "lower ribs + their cartilages" },
            { t0: tw("lumbar", bAtt), k: "BACK", v: "lumbar vertebrae" },
          ].map((r) => (
            <div key={r.k} style={pop(t, r.t0)}>
              <Card bg={C.card} color={C.forest} size={38} style={{ border: `3px solid ${C.line}`, padding: "10px 24px" }}>
                <div style={{ color: C.matcha, fontSize: 24, letterSpacing: 4 }}>{r.k}</div>
                {r.v}
              </Card>
            </div>
          ))}
          <div style={pop(t, bCru + 0.4)}>
            <Card bg={C.forest} size={34} style={{ padding: "10px 24px" }}>
              <span style={{ color: C.banana }}>Right crus</span> ← L1–L3
              <br />
              <span style={{ color: C.banana }}>Left crus</span> ← L1–L2
            </Card>
          </div>
          <div style={pop(t, bCen + 0.2)}>
            <Card bg={C.banana} color={C.forest} size={34} style={{ padding: "10px 24px" }}>
              Central tendon → fused to the sac around the heart
            </Card>
          </div>
        </div>
      </Layer>
      <Layer a={bIns} b={bNow}>
        <div style={abs(60, 10)}>
          <Torso w={560} d={flat} hot={1} nerve={0} showNerve={false} />
        </div>
        <div style={abs(760, 70, { width: 980 })}>
          <Big size={84}>
            Breathe in: it <Mk p={ramp(t, bIns + 1, bIns + 2)}>contracts and flattens</Mk>
          </Big>
        </div>
        <div style={abs(760, 400, { display: "flex", gap: 20 })}>
          <div style={pop(t, ts("That makes your chest"))}>
            <Card bg={C.matcha} size={44}>Chest gets taller</Card>
          </div>
          <div style={pop(t, ts("That makes your chest") + 1.6)}>
            <Card bg={C.forest} size={44}>Air flows in</Card>
          </div>
        </div>
        <div style={abs(760, 560, pop(t, ts("It's skeletal muscle")))}>
          <Card bg={C.card} color={C.forest} size={38} style={{ border: `3px solid ${C.line}` }}>Skeletal muscle, but on autopilot</Card>
        </div>
      </Layer>
      <Layer a={bNow} b={bSide}>
        <Plate
          src="plates/phrenic.png"
          aspect={1803 / 2216}
          x={40}
          y={0}
          w={600}
          a={bNow}
          b={bSide}
          credit=""
          zoomFrom={[1, 0.5, 0.35]}
          zoomTo={[1.45, 0.45, 0.7]}
          covers={[
            { x: 0.2, y: 0.215, w: 0.13, h: 0.045 },
            { x: 0.68, y: 0.145, w: 0.14, h: 0.04 },
            { x: 0.78, y: 0.316, w: 0.14, h: 0.034 },
          ]}
        />
        <div style={abs(720, 40, { width: 1040 })}>
          <Big size={92}>
            The <Mk p={ramp(t, bNow + 0.4, bNow + 1.4)}>phrenic nerve</Mk>
          </Big>
        </div>
        <Facts
          x={720}
          y={250}
          w={1040}
          items={[
            { t: ts("The diaphragm is supplied"), text: "supplies the diaphragm" },
            { t: ts("It forms in your neck"), text: "born in the neck: mainly C4, with C3 and C5", bg: C.forest },
            { t: ts("Then it travels"), text: "runs down through the chest, beside the heart", bg: C.matcha },
            { t: ts("On the way"), text: "also sends small branches to the lung lining and the sac around the heart" },
          ]}
        />
      </Layer>
      <Layer a={bSide} b={bC3}>
        <div style={abs(60, 10)}>
          <Torso w={560} d={0} hot={0} nerve={ramp(t, bSide, bSide + 2)} />
        </div>
        <div style={abs(760, 80, { width: 980 })}>
          <Big size={90}>
            <Mk p={ramp(t, bSide + 0.3, bSide + 1.4)}>One phrenic nerve</Mk> for each side
          </Big>
        </div>
        <div style={abs(760, 400, pop(t, bSide + 2.4))}>
          <Card bg={C.forest} size={46}>
            Each half of the diaphragm has <span style={{ color: C.banana }}>its own wire</span>
          </Card>
        </div>
      </Layer>
      <Layer a={bC3} b={bEnd + 0.3}>
        <div style={abs(20, 10)}>
          <NerveRoots w={780} p={ramp(t, bC3 + 0.4, bC3 + 3.4)} />
        </div>
        <div style={abs(840, 50, pop(t, bC3 + 0.5))}>
          <Card bg={C.banana} color={C.forest} size={78} style={{ width: 880 }}>
            <div style={{ fontSize: 30, letterSpacing: 6, color: C.matchaDark }}>MNEMONIC 1</div>
            C 3, 4, 5 keeps the diaphragm alive
          </Card>
        </div>
        <div style={abs(840, 440, pop(t, ts("Keep that one in your pocket")))}>
          <Card bg={C.forest} size={42} style={{ width: 880 }}>
            Phrenic nerve = the <span style={{ color: C.banana }}>last wire</span> in a hiccup
          </Card>
        </div>
      </Layer>
    </Stage>
  );
};

/* ===================== 2. THE TRIGGER ===================== */
export const STrigger: React.FC = () => {
  const t = useT();
  const s0 = chS(2);
  const fam1 = ts("The biggest family");
  const fam2 = ts("The second family");
  const fam3 = ts("The third family");
  const nt = ts("Now notice what");
  const refl = ts("That's why a hiccup");
  const bEnd = chE(2);
  const col = (x: number, show: number, icon: React.ReactNode, title: string, chips: [string, number][]) => (
    <div style={abs(x, 40, { width: 560, ...pop(t, show) })}>
      <Card bg={C.card} color={C.forest} style={{ border: `3px solid ${C.line}`, padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "center", height: 190 }}>{icon}</div>
        <div style={{ fontSize: 46, textAlign: "center", margin: "6px 0 14px" }}>{title}</div>
        <div style={{ minHeight: 250 }}>
          {chips.map(([c, t0]) => (
            <Chip key={c} t={t} t0={t0}>
              {c}
            </Chip>
          ))}
        </div>
      </Card>
    </div>
  );
  return (
    <Stage a={s0 + 2.0} b={bEnd - 0.1}>
      <Layer a={s0 + 2.0} b={nt}>
        <div style={abs(40, 0, { width: 1700 })}>
          <div style={{ display: "none" }} />
        </div>
        {col(10, fam1 - 0.4, <StomachIcon size={190} stretch={ramp(t, fam1 + 1, fam1 + 4) * (0.5 + 0.5 * Math.sin(t * 3))} />, "Your stomach", [
          ["large meal", tw("large", fam1)],
          ["swallowed air", tw("swallowed", fam1)],
          ["fizzy drink", tw("fizzy", fam1)],
          ["spicy food", tw("spicy", fam1)],
          ["alcohol", tw("Alcohol", fam1)],
          ["very hot drink", tw("hot", fam1)],
        ])}
        {col(620, fam2 - 0.2, <LaughIcon size={190} />, "Excitement", [
          ["laughing fit", tw("laughing", fam2)],
          ["anxiety", tw("anxiety,", fam2)],
          ["gulped air", tw("gulp", fam2)],
        ])}
        {col(1230, fam3 - 0.2, <PillIcon size={190} />, "Medical", [
          ["some medicines", tw("medicines,", fam3)],
          ["sedation", tw("sedation", fam3)],
        ])}
        <div style={abs(40, 0, { opacity: 0 })} />
      </Layer>
      <Layer a={nt} b={refl}>
        <div style={abs(40, 60, { width: 1720 })}>
          <Big size={90}>
            What do they have <Mk p={ramp(t, nt + 0.3, nt + 1.2)}>in common?</Mk>
          </Big>
        </div>
        <div style={abs(40, 300, pop(t, ts("None of them touches")))}>
          <Card bg={C.red} size={64}>None of them touches the diaphragm</Card>
        </div>
        <div style={abs(40, 500, pop(t, ts("They all irritate")))}>
          <Card bg={C.forest} size={50} style={{ width: 1500 }}>
            They irritate something <span style={{ color: C.banana }}>nearby</span>, and a nerve carries the message up
          </Card>
        </div>
      </Layer>
      <Layer a={refl} b={bEnd + 0.3}>
        <div style={abs(40, 40, { width: 1720 })}>
          <Big size={96}>
            A hiccup is a <Mk p={ramp(t, refl + 0.3, refl + 1.2)}>reflex</Mk>
          </Big>
        </div>
        <div style={abs(60, 330, { display: "flex", alignItems: "center", gap: 36 })}>
          <div style={pop(t, ts("Something comes in"))}>
            <Card bg={C.matcha} size={60}>something comes IN</Card>
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 90, color: C.forest, opacity: ramp(t, ts("Something comes in") + 1.2, ts("Something comes in") + 1.6) }}>→</div>
          <div style={{ opacity: ramp(t, ts("Something comes in") + 1.2, ts("Something comes in") + 1.6) }}>
            <Card bg={C.red} size={60}>something goes OUT</Card>
          </div>
        </div>
        <div style={abs(60, 560, pop(t, ts("Something comes in") + 2.6))}>
          <Card bg={C.banana} color={C.forest} size={50}>…and you never decided anything</Card>
        </div>
      </Layer>
    </Stage>
  );
};

/* ===================== 3. REFLEX ARC ===================== */
export const SArc: React.FC = () => {
  const t = useT();
  const s0 = chS(3);
  const wayIn = ts("The way in is called");
  const proc = ts("The processing center");
  const out = ts("Then comes the way out");
  const glot = ts("The glottis is the gap");
  const fire = ts("While you breathe");
  const both = ts("So one arc controls");
  const bEnd = chE(3);
  const a = ramp(t, wayIn - 0.2, wayIn + 7.5);
  const core = ramp(t, proc, proc + 0.6);
  const e = ramp(t, out + 0.3, out + 6);
  const closeC = ramp(t, tw("fires,", fire), tw("fires,", fire) + 0.3) * 1;
  const half = ts("Every reflex has three");
  return (
    <Stage a={s0 + 2.0} b={bEnd - 0.1}>
      <Layer a={s0 + 2.0} b={glot}>
        <div style={abs(40, 20)}>
          <ReflexArc a={a} core={core} e={e} t={t} />
        </div>
        <div style={abs(40, 640, { display: "flex", gap: 14, width: 1700 })}>
          <div style={{ ...pop(t, tw("vagus", wayIn)), }}><Card bg={C.banana} color={C.forest} size={30} style={{ padding: "10px 20px" }}>vagus nerve</Card></div>
          <div style={{ ...pop(t, tw("phrenic", wayIn)) }}><Card bg={C.matchaLight} color={C.forest} size={30} style={{ padding: "10px 20px" }}>phrenic nerve</Card></div>
          <div style={{ ...pop(t, tw("sympathetic", wayIn)) }}><Card bg={C.redLight} color={C.forest} size={30} style={{ padding: "10px 20px" }}>sympathetic fibers</Card></div>
        </div>
        <div style={abs(1000, 640, pop(t, out + 3.6))}>
          <Card bg={C.forest} size={30} style={{ padding: "10px 20px" }}>one branch → muscle jerk · one branch → voice-box close</Card>
        </div>
        <div style={abs(0, 0, { opacity: 0 })}>{half}</div>
      </Layer>
      <Layer a={glot} b={bEnd + 0.3}>
        <div style={abs(40, 40)}>
          <Larynx w={640} c={closeC} flash={ramp(t, tw("fires,", fire), tw("fires,", fire) + 0.2) * (1 - ramp(t, tw("fires,", fire) + 0.5, tw("fires,", fire) + 1.3))} />
        </div>
        <div style={abs(780, 60, { width: 980 })}>
          <Big size={80}>
            The <Mk p={ramp(t, glot + 0.3, glot + 1.2)}>glottis</Mk> = the gap between the vocal cords
          </Big>
        </div>
        <div style={abs(780, 330, pop(t, tw("open.", glot) - 1.2))}>
          <Card bg={C.matcha} size={46}>While you breathe: open</Card>
        </div>
        <div style={abs(780, 450, pop(t, tw("fires,", fire) - 0.2))}>
          <Card bg={C.red} size={46}>Recurrent laryngeal nerve fires → cords snap together</Card>
        </div>
        <div style={abs(780, 600, pop(t, both))}>
          <Card bg={C.banana} color={C.forest} size={44}>One arc, both halves: muscle, then voice box</Card>
        </div>
      </Layer>
    </Stage>
  );
};

/* ===================== 4. ONE HICCUP, STEP BY STEP ===================== */
export const SSteps: React.FC = () => {
  const t = useT();
  const s0 = chS(4);
  const st1 = ts("Step one");
  const st2 = ts("Step two");
  const st3 = ts("Step three");
  const st4 = ts("Step four");
  const slam = ts("Your vocal cords slam");
  const hicT = ts("And that abrupt stop");
  const door = ts("So a hiccup is basically");
  const st5 = ts("Step five");
  const prim = ts("One hiccup is over");
  const bEnd = chE(4);
  const steps = [
    { t0: st1, k: "1", v: "Irritation signal reaches the brainstem" },
    { t0: st2, k: "2", v: "Phrenic nerve fires: diaphragm jerks" },
    { t0: st3, k: "3", v: "Chest expands, air rushes in" },
    { t0: st4, k: "4", v: "Recurrent laryngeal nerve fires: glottis slams shut" },
    { t0: st5, k: "5", v: "Muscle relaxes, cords open, reset" },
  ];
  const cur = steps.reduce((acc, s, i) => (t >= s.t0 - 0.1 ? i : acc), -1);
  const d = ramp(t, st2 + 1.4, st2 + 1.8) * (1 - ramp(t, st5, st5 + 1.2));
  const c = ramp(t, slam, slam + 0.15) * (1 - ramp(t, st5 + 0.5, st5 + 1.4));
  const p = lerpMap(t, [[st3 - 0.5, 0.0], [st3 + 0.3, 0.14], [slam, 0.37], [door, 0.5], [st5, 0.7], [prim + 1, 1]]);
  const L1 = ts("Now let's follow");
  return (
    <Stage a={s0 + 2.0} b={bEnd - 0.1}>
      <Layer a={s0 + 2.0} b={st3}>
        <div style={abs(40, 10)}>
          <Torso w={500} d={d} hot={ramp(t, st2, st2 + 1)} nerve={ramp(t, st2 - 0.3, st2 + 1.2)} stomach={ramp(t, st1, st1 + 1)} />
        </div>
        <div style={abs(620, 20, { width: 1140, display: "flex", flexDirection: "column", gap: 14 })}>
          {steps.slice(0, 3).map((s, i) => (
            <div key={i} style={pop(t, s.t0)}>
              <Card bg={i === cur ? C.forest : C.card} color={i === cur ? C.paper : C.forest} size={44} style={{ border: `3px solid ${C.line}`, padding: "16px 26px" }}>
                <span style={{ color: i === cur ? C.banana : C.matcha, marginRight: 16 }}>{s.k}</span>
                {s.v}
              </Card>
            </div>
          ))}
        </div>
        <div style={abs(620, 460, pop(t, ts("Often only one side")))}>
          <Card bg={C.banana} color={C.forest} size={44}>Often only one side: more often the LEFT</Card>
        </div>
        <div style={abs(620, 590, pop(t, ts("The muscles between")))}>
          <Card bg={C.matcha} size={40}>Rib muscles jerk along with it</Card>
        </div>
        <div style={abs(0, 0, { opacity: 0 })}>{L1}</div>
      </Layer>
      <Layer a={st3} b={bEnd + 0.3}>
        <div style={abs(20, 40)}>
          <Larynx w={560} c={c} flash={ramp(t, hicT - 0.1, hicT + 0.1) * (1 - ramp(t, hicT + 0.5, hicT + 1.3))} />
        </div>
        <div style={abs(640, 0)}>
          <AirGraph p={p} w={1180} />
        </div>
        <div style={abs(640, 460, { width: 1150, display: "flex", flexDirection: "column", gap: 12 })}>
          {steps.slice(2).map((s, i) => (
            <div key={i} style={pop(t, s.t0)}>
              <Card bg={i + 2 === cur ? C.forest : C.card} color={i + 2 === cur ? C.paper : C.forest} size={36} style={{ border: `3px solid ${C.line}`, padding: "10px 22px" }}>
                <span style={{ color: i + 2 === cur ? C.banana : C.matcha, marginRight: 14 }}>{s.k}</span>
                {s.v}
              </Card>
            </div>
          ))}
        </div>
        <div style={abs(40, 600, pop(t, door))}>
          <Card bg={C.red} size={34} style={{ width: 540, textAlign: "center", padding: "14px 18px" }}>an inhale, stopped by a slammed door</Card>
        </div>
      </Layer>
    </Stage>
  );
};

/* ===================== 5. WHY IT REPEATS ===================== */
export const SRepeats: React.FC = () => {
  const t = useT();
  const s0 = chS(5);
  const again = ts("Usually because");
  const rate = ts("Hiccups come in cycles");
  const acute = ts("Most spells are short");
  const pers = ts("Longer than two days");
  const intr = ts("If it lasts more than");
  const doc = ts("Spells that long");
  const fetal = ts("Here's a strange fact");
  const fet8 = ts("Fetal hiccup spells");
  const what = ts("So what are hiccups for");
  const co2 = ts("One last piece");
  const bEnd = chE(5);
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <Stage a={s0 + 2.0} b={bEnd - 0.1}>
      <Layer a={s0 + 2.0} b={acute}>
        <div style={abs(30, 30)}>
          <Torso w={480} d={hic((t - 1) % 1.8, 0.2)} stomach={1} showNerve={false} hot={0.5 * pulse} />
        </div>
        <div style={abs(560, 50, { width: 1200 })}>
          <Big size={86}>
            The trigger is <Mk p={ramp(t, again, again + 1.2)}>still there</Mk>
          </Big>
        </div>
        <div style={abs(560, 290, pop(t, ts("Your stomach is still")))}>
          <Card bg={C.forest} size={46} style={{ width: 1100 }}>
            Stretched stomach → irritation keeps <span style={{ color: C.banana }}>feeding the loop</span>
          </Card>
        </div>
        <div style={abs(560, 480, pop(t, rate))}>
          <Card bg={C.banana} color={C.forest} size={58}>
            <span style={{ fontSize: 120, lineHeight: 0.9 }}>4–60</span> hiccups per minute
          </Card>
        </div>
      </Layer>
      <Layer a={acute} b={fetal}>
        <div style={abs(40, 20, { width: 1700 })}>
          <Big size={72}>How long does a spell last?</Big>
        </div>
        <div style={abs(40, 130)}>
          <DurationScale t={t} a={acute + 1.0} b={pers} c={intr} />
        </div>
        <div style={abs(40, 540, pop(t, doc))}>
          <Card bg={C.forest} size={42}>Spells that long are a question for a doctor, not a study video</Card>
        </div>
      </Layer>
      <Layer a={fetal} b={what}>
        <div style={abs(40, 60, { width: 900 })}>
          <Big size={84}>
            Hiccups start <Mk p={ramp(t, fetal + 0.6, fetal + 1.6)}>before birth</Mk>
          </Big>
        </div>
        <div style={abs(40, 360, pop(t, fet8))}>
          <Card bg={C.matcha} size={50}>
            <div style={{ fontSize: 150, lineHeight: 0.95, color: C.banana }}>≈ 8 min</div>
            average fetal hiccup spell
          </Card>
        </div>
        <div style={abs(1000, 60, { width: 760, ...pop(t, fet8 - 0.3) })}>
          <div style={{ transform: `rotate(${Math.sin(t * 2) * 3}deg)`, transformOrigin: "50% 50%" }}>
            <svg width={700} height={600} viewBox="0 0 700 600">
              <circle cx={350} cy={300} r={270} fill="#FBE7DD" stroke={C.forest} strokeWidth={8} />
              <path d="M240 400 C200 300 260 200 350 200 C440 200 470 280 430 350 C400 400 330 450 260 430" fill="#F2C9B0" stroke={C.forest} strokeWidth={8} />
              <circle cx={400} cy={250} r={52} fill="#F2C9B0" stroke={C.forest} strokeWidth={8} />
              <path d="M262 436 C300 500 380 520 430 470" fill="none" stroke={C.forest} strokeWidth={8} />
              <g opacity={ramp(Math.sin(t * 6), 0.5, 1)}>
                <text x={500} y={170} fontFamily={FONT} fontWeight={800} fontSize={60} fill={C.red}>hic</text>
              </g>
            </svg>
          </div>
        </div>
      </Layer>
      <Layer a={what} b={co2}>
        <div style={abs(40, 40, { width: 1700 })}>
          <Big size={80}>
            What are hiccups <Mk p={ramp(t, what + 0.4, what + 1.4)}>for?</Mk> Nobody knows for sure.
          </Big>
        </div>
        <div style={abs(40, 250, { display: "flex", flexDirection: "column", gap: 20, width: 1700 })}>
          <div style={pop(t, ts("One idea is that"))}>
            <Card bg={C.matcha} size={46}>Idea 1: they train the breathing muscles before birth</Card>
          </div>
          <div style={pop(t, ts("Another is that"))}>
            <Card bg={C.forest} size={46}>Idea 2: a leftover from primitive breathing reflexes</Card>
          </div>
          <div style={pop(t, ts("Textbooks say no benefit"))}>
            <Card bg={C.card} color={C.forest} size={46} style={{ border: `3px solid ${C.line}` }}>
              Adults: <span style={{ color: C.red }}>no benefit found</span>
            </Card>
          </div>
        </div>
      </Layer>
      <Layer a={co2} b={bEnd + 0.3}>
        <div style={abs(40, 60, { width: 1700 })}>
          <Big size={86}>
            High CO<span style={{ fontSize: 50 }}>2</span> in the blood: <Mk p={ramp(t, co2 + 0.6, co2 + 1.8)}>hypercapnia</Mk>
          </Big>
        </div>
        <div style={abs(40, 300, pop(t, ts("Papers describe")))}>
          <Card bg={C.forest} size={50} style={{ width: 1500 }}>
            One way the reflex can be <span style={{ color: C.banana }}>interrupted in the lab</span>
          </Card>
        </div>
        <div style={abs(40, 520, pop(t, ts("That's physiology")))}>
          <Card bg={C.banana} color={C.forest} size={50}>Physiology, not advice</Card>
        </div>
      </Layer>
    </Stage>
  );
};

/* ===================== 6. EXAM CHEAT SHEET ===================== */
export const SCheat: React.FC = () => {
  const t = useT();
  const s0 = chS(6);
  const m1 = ts("Mnemonic one");
  const m2 = ts("Mnemonic two");
  const i8 = ts("I eight.");
  const e10 = ts("Ten eggs.");
  const at12 = ts("At twelve.");
  const m3 = ts("Mnemonic three");
  const trap = ts("One more exam trap");
  const blood = ts("And one last fact");
  const bEnd = chE(6);
  return (
    <Stage a={s0 + 2.0} b={bEnd - 0.1}>
      <Layer a={s0 + 2.0} b={m2}>
        <div style={abs(20, 10)}>
          <NerveRoots w={760} p={ramp(t, m1 + 0.2, m1 + 3)} />
        </div>
        <div style={abs(820, 60, pop(t, m1 + 0.2))}>
          <Card bg={C.banana} color={C.forest} size={84} style={{ width: 920 }}>
            <div style={{ fontSize: 30, letterSpacing: 6, color: C.matchaDark }}>MNEMONIC 1</div>
            C 3, 4, 5 keeps the diaphragm alive
          </Card>
        </div>
        <div style={abs(820, 440, pop(t, ts("Those are the roots")))}>
          <Card bg={C.forest} size={46} style={{ width: 920 }}>= the roots of the <span style={{ color: C.banana }}>phrenic nerve</span></Card>
        </div>
      </Layer>
      <Layer a={m2} b={m3}>
        <div style={abs(0, 20)}>
          <DiaphragmBelow w={860} t={t} a={i8} b={e10} c={at12} />
        </div>
        <div style={abs(900, 0, { width: 880 })}>
          <Card bg={C.banana} color={C.forest} size={62} style={{ padding: "14px 26px", ...pop(t, m2 + 0.2) }}>
            <span style={{ fontSize: 26, letterSpacing: 6, color: C.matchaDark }}>MNEMONIC 2 · </span>I 8, 10 Eggs, At 12
          </Card>
        </div>
        <div style={abs(900, 150, { width: 880, display: "flex", flexDirection: "column", gap: 14 })}>
          <div style={pop(t, i8)}>
            <Card bg="#4F74B8" size={40} style={{ padding: "14px 24px" }}>
              <b>I 8</b> · IVC at T8 + right phrenic branches
            </Card>
          </div>
          <div style={pop(t, e10)}>
            <Card bg={C.matcha} size={40} style={{ padding: "14px 24px" }}>
              <b>10 Eggs</b> · esophagus at T10 + both vagus nerves
            </Card>
          </div>
          <div style={pop(t, at12)}>
            <Card bg={C.red} size={40} style={{ padding: "14px 24px" }}>
              <b>At 12</b> · aorta at T12 + thoracic duct + azygos vein
            </Card>
          </div>
        </div>
      </Layer>
      <Layer a={m3} b={trap}>
        <div style={abs(40, 20, { width: 1700 })}>
          <Card bg={C.banana} color={C.forest} size={58} style={{ width: 1300, padding: "14px 30px", ...pop(t, m3 + 0.2) }}>
            <span style={{ fontSize: 26, letterSpacing: 6, color: C.matchaDark }}>MNEMONIC 3 · </span>PULL and ROADBLOCK
          </Card>
        </div>
        <div style={abs(40, 215)}>
          <Torso w={420} d={ramp(t, ts("Two nerves go out") + 1, ts("Two nerves go out") + 2)} hot={1} nerve={1} />
        </div>
        <div style={abs(560, 230, { width: 640, ...pop(t, ts("Two nerves go out") + 0.6) })}>
          <Card bg={C.matcha} size={50}>
            <div style={{ color: C.banana, fontSize: 70 }}>PULL</div>
            Phrenic nerve pulls the diaphragm down
          </Card>
        </div>
        <div style={abs(1250, 150)}>
          <Larynx w={470} c={ramp(t, tw("roadblock", ts("Two nerves go out")), tw("roadblock", ts("Two nerves go out")) + 0.3)} />
        </div>
        <div style={abs(1130, 610, { width: 640, ...pop(t, tw("recurrent", ts("Two nerves go out"))) })}>
          <Card bg={C.red} size={34} style={{ padding: "12px 20px" }}>
            ROADBLOCK: recurrent laryngeal nerve shuts the glottis
          </Card>
        </div>
      </Layer>
      <Layer a={trap} b={blood}>
        <div style={abs(20, 10)}>
          <RLNLoops w={760} p={ramp(t, trap + 1.5, trap + 8.5)} />
        </div>
        <div style={abs(820, 30, pop(t, trap + 0.2))}>
          <Card bg={C.banana} color={C.forest} size={54} style={{ width: 920 }}>
            Exam trap: the two recurrent laryngeal nerves take different routes
          </Card>
        </div>
        <div style={abs(820, 300, pop(t, ts("The right one hooks")))}>
          <Card bg={C.forest} size={44} style={{ width: 920 }}>
            RIGHT hooks under the <span style={{ color: C.banana }}>right subclavian artery</span>
          </Card>
        </div>
        <div style={abs(820, 450, pop(t, tw("left", ts("The right one hooks")))) }>
          <Card bg={C.red} size={44} style={{ width: 920 }}>
            LEFT hooks under the <span style={{ color: C.banana }}>arch of the aorta</span>
          </Card>
        </div>
        <div style={abs(820, 600, pop(t, tw("Both", ts("The right one hooks"))))}>
          <Card bg={C.matcha} size={36} style={{ width: 920, padding: "12px 24px" }}>Both climb back up to the larynx</Card>
        </div>
      </Layer>
      <Layer a={blood} b={bEnd + 0.3}>
        <div style={abs(40, 60, { width: 1700 })}>
          <Big size={86}>
            The diaphragm's <Mk p={ramp(t, blood + 0.5, blood + 1.5)}>blood supply</Mk>
          </Big>
        </div>
        <div style={abs(40, 300, pop(t, blood + 1.0))}>
          <Card bg={C.red} size={56}>Inferior phrenic arteries</Card>
        </div>
        <div style={abs(40, 470, pop(t, blood + 2.6))}>
          <Card bg={C.forest} size={50}>come straight off the <span style={{ color: C.banana }}>abdominal aorta</span></Card>
        </div>
      </Layer>
    </Stage>
  );
};

/* ===================== 7. QUIZ + OUTRO ===================== */
type Q = { head: string; q: string; opts: string[]; ok: number; key: string; ans: string };
export const SQuiz: React.FC = () => {
  const t = useT();
  const s0 = chS(7);
  const qs: Q[] = [
    { head: "Question 1", q: "Which structure makes the hic sound?", opts: ["Diaphragm", "Glottis", "Lungs"], ok: 1, key: "Question one", ans: "The glottis." },
    { head: "Question 2", q: "Which nerve carries the signal down to the diaphragm?", opts: ["Phrenic", "Recurrent laryngeal", "Hypoglossal"], ok: 0, key: "Question two", ans: "The phrenic nerve." },
    { head: "Question 3", q: "At which level does the esophagus pass through the diaphragm?", opts: ["T8", "T10", "T12"], ok: 1, key: "Question three", ans: "T ten." },
  ];
  const outro = ts("Got three out of three");
  const nextT = ts("Next time");
  const pdfT = ts("Want the cheat sheets");
  const bEnd = chE(7);
  const slots = qs.map((q, i) => {
    const a = ts(q.key);
    const cd = tw("Five", a);
    const cw = ["Five", "Four", "Three", "Two", "One"].map((w) => tw(w, cd));
    const ansT = ts(q.ans);
    const b = i < 2 ? ts(qs[i + 1].key) : outro;
    return { a, cd, ansT, b, cw };
  });
  return (
    <Stage a={s0 + 2.0} b={bEnd - 0.1}>
      {qs.map((q, i) => {
        const s = slots[i];
        const n = 5 - Math.max(0, s.cw.filter((x) => t >= x - 0.05).length - 1);
        const pr = ramp(t, s.cd, s.cw[4] + 0.7);
        const rev = t >= s.ansT - 0.05;
        return (
          <Layer key={i} a={i === 0 ? s0 + 2.0 : s.a} b={s.b}>
            <div style={abs(40, 20, { width: 1300 })}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: 8, color: C.matcha }}>{q.head.toUpperCase()} / 3</div>
              <Big size={72}>{q.q}</Big>
            </div>
            <div style={abs(1420, 20, { opacity: rev ? 0 : ramp(t, s.cd - 0.2, s.cd + 0.2) })}>
              <Countdown n={n} p={pr} size={300} />
            </div>
            <div style={abs(40, 330, { display: "flex", flexDirection: "column", gap: 20, width: 1300 })}>
              {q.opts.map((o, j) => {
                const good = rev && j === q.ok;
                return (
                  <div key={j} style={pop(t, s.a + 0.6 + j * 0.25)}>
                    <Card bg={good ? C.matcha : C.card} color={good ? C.paper : C.forest} size={58} style={{ border: `4px solid ${good ? C.matchaDark : C.line}`, opacity: rev && !good ? 0.4 : 1 }}>
                      <span style={{ color: good ? C.banana : C.matcha, marginRight: 22 }}>{"ABC"[j]}</span>
                      {o}
                      {good && <span style={{ float: "right", color: C.banana }}>✓</span>}
                    </Card>
                  </div>
                );
              })}
            </div>
          </Layer>
        );
      })}
      <Layer a={outro} b={nextT}>
        <div style={abs(40, 60, { width: 1700 })}>
          <Big size={92}>
            3 out of 3? <Mk p={ramp(t, outro + 0.4, outro + 1.4)}>Comment 3</Mk>
          </Big>
        </div>
        <div style={abs(40, 300, pop(t, outro + 1.8))}>
          <Card bg={C.forest} size={50}>Missed one? Comment which one</Card>
        </div>
        <div style={abs(40, 470, pop(t, ts("And what's the longest"))) }>
          <Card bg={C.banana} color={C.forest} size={54}>Longest hiccup spell you've ever had?</Card>
        </div>
      </Layer>
      <Layer a={nextT} b={bEnd + 0.3}>
        <div style={abs(40, 30, pop(t, nextT))}>
          <Card bg={C.card} color={C.forest} size={64} style={{ border: `3px solid ${C.line}` }}>
            <div style={{ fontSize: 34, letterSpacing: 6, color: C.matcha }}>NEXT VIDEO</div>
            What happens when you <span style={{ background: C.banana, padding: "0 10px", borderRadius: 10 }}>swallow</span>
          </Card>
        </div>
        <div style={abs(40, 290, pop(t, pdfT))}>
          <Card bg={C.matcha} size={70} style={{ width: 1700 }}>
            <div style={{ color: C.banana, fontSize: 40, letterSpacing: 6 }}>FREE PDF</div>
            10 anatomy cheat sheets
            <div style={{ fontSize: 44, marginTop: 10 }}>link in the description</div>
          </Card>
        </div>
        <div style={abs(40, 620, { opacity: ramp(t, pdfT + 1.4, pdfT + 1.9) })}>
          <Card bg={C.forest} size={40}>Subscribe for a new anatomy video every few days</Card>
        </div>
      </Layer>
    </Stage>
  );
};

export const _keep = { Img, staticFile };

import React from "react";
import { C, FONT, ramp, useT } from "./kit";
import { Stage } from "./Chrome16";
import { CHAPTERS, END } from "./timeline";
import { ts, tw } from "./cues";
import { BodyPath, Bridge, COL, Cat, EpiLayers, FurAir, HairCycle, Outflow, Ring, SkinPatch, SkinSection } from "./IllusGoose";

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
const cyc = (t: number, t0: number, per: number) => (((t - t0) % per) + per) % per;
/** goosebump loop 0→1→0 */
const loop = (t: number, t0: number, per = 5) => {
  const c = cyc(t, t0, per);
  return ramp(c, 0.4, 1.4) * (1 - ramp(c, per * 0.62, per * 0.62 + 1.2));
};
const lab = (o: Record<string, number>) => o;

/* ===================== 0. INTRO ===================== */
export const SIntro: React.FC = () => (
  <Stage a={-1} b={chE(0) - 0.1}>
    <L a={-1} b="Because inside every bump">
      {(t) => (
        <>
          <div style={abs(20, 40)}><SkinPatch w={700} erect={loop(t, 0.5, 4.5)} cold={ramp(t, 0.3, 0.8)} /></div>
          <div style={abs(780, 70, { width: 1000 })}>
            <Big size={118}>What happens when you get <Mk p={ramp(t, 0.4, 1.4)}>goosebumps?</Mk></Big>
          </div>
          <div style={abs(780, 520, pop(t, 1.8))}>
            <Card size={46}>Inside your skin, <span style={{ color: C.banana }}>step by step</span></Card>
          </div>
        </>
      )}
    </L>
    <L a="Because inside every bump" b="Every hair on your body">
      {(t, a) => (
        <>
          <div style={abs(20, 20)}><SkinSection w={1000} erect={loop(t, a, 5)} nerve={0} showNerve={false} lab={lab({ muscle: ramp(t, a + 1.2, a + 1.8) })} /></div>
          <div style={abs(1060, 60, { width: 700 })}><Big size={92}>A tiny <Mk p={ramp(t, a + 0.4, a + 1.3)}>muscle</Mk></Big></div>
          <div style={abs(1060, 330, pop(t, a + 3.6))}><Card bg={C.matcha} size={46}>built for a fur coat you no longer have</Card></div>
        </>
      )}
    </L>
    <L a="Every hair on your body" b="And here's the twist">
      {(t, a) => (
        <>
          <div style={abs(20, 20)}><SkinSection w={1000} erect={loop(t, a, 6)} nerve={ramp(t, a + 3, a + 4)} pulse={ramp(t, a + 4.4, a + 6.4)} hl="muscle" lab={lab({ muscle: 1, nerve: ramp(t, a + 3, a + 4) })} /></div>
          <div style={abs(1060, 70)}><Chip t={t} t0={a + 0.4} bg={C.red} color="#fff">every hair</Chip><Chip t={t} t0={a + 1.8} bg={C.forest} color={C.paper}>smooth muscle</Chip></div>
          <div style={abs(1060, 220)}><Chip t={t} t0={a + 3.0} bg={C.matcha} color="#fff">involuntary</Chip></div>
          <div style={abs(1060, 330, pop(t, a + 5))}><Card bg={C.banana} color={C.forest} size={52}>Your sympathetic nerves pull the trigger</Card></div>
        </>
      )}
    </L>
    <L a="And here's the twist" b="Follow one chill">
      {(t, a) => (
        <>
          <div style={abs(10, 70)}><Bridge w={1100} p={ramp(t, a + 1.0, a + 6.4, 0, 3.2)} /></div>
          <div style={abs(1150, 40, { width: 640 })}><Big size={72}>Harvard, <span style={{ color: C.red }}>2020</span></Big></div>
          <div style={abs(1150, 150, pop(t, a + 1.4))}><Card bg={C.forest} size={42}>In mice, the same muscle links a nerve to the cells that grow new hair</Card></div>
        </>
      )}
    </L>
    <L a="Follow one chill" b={chE(0) - 0.2}>
      {(t, a) => (
        <>
          <div style={abs(40, 60)}><Stat t={t} t0={a + 1.2} big="5" small="memory tricks that show up on exams" w={780} /></div>
          <div style={abs(900, 60)}><Stat t={t} t0={a + 5.8} big="3" small="question quiz at the end" bg={C.matcha} w={760} /></div>
          <div style={abs(40, 360, { width: 1000 })}>
            {["skin layers", "the 3 S's", "thoracolumbar", "hair cycle", "Come, Let's Get…"].map((m, i) => (
              <Chip key={m} t={t} t0={a + 2.6 + i * 0.5} bg={i % 2 ? C.card : C.banana}>{m}</Chip>
            ))}
          </div>
          <div style={abs(1000, 300)}><SkinPatch w={420} erect={loop(t, a, 4)} /></div>
        </>
      )}
    </L>
  </Stage>
);

/* ===================== 1. YOUR SKIN ===================== */
export const SSkin: React.FC = () => {
  const s = chS(1);
  return (
    <Stage a={s - 0.2} b={chE(1) - 0.1}>
      <L a="Goosebumps happen" b="The epidermis is the thin">
        {(t, a) => {
          const ep = tw("epidermis", ts("The epidermis on top"));
          const de = tw("dermis", ep + 0.2);
          const hy = tw("hypodermis", de + 0.2);
          return (
            <>
              <div style={abs(20, 30)}>
                <SkinSection w={1000} showNerve={false} muscleOn={0.0} lab={lab({ epi: ramp(t, ep, ep + 0.3), derm: ramp(t, de, de + 0.3), hypo: ramp(t, hy, hy + 0.3) })} hl={t > hy ? "hypo" : t > de ? "derm" : t > ep ? "epi" : ""} />
              </div>
              <div style={abs(1080, 60)}><Big size={90}>3 layers</Big></div>
              <div style={abs(1080, 230)}>
                <Chip t={t} t0={ep} bg={C.red} color="#fff" size={52}>E · epidermis</Chip><br />
                <Chip t={t} t0={de} bg={C.matcha} color="#fff" size={52}>D · dermis</Chip><br />
                <Chip t={t} t0={hy} bg={C.bananaDark} color={C.forest} size={52}>H · hypodermis</Chip>
              </div>
              <div style={abs(1080, 560, pop(t, ts("Epidermis, dermis, hypodermis."))) }><Card bg={C.forest} size={44}>Top to bottom: <span style={{ color: C.banana }}>E, D, H</span></Card></div>
            </>
          );
        }}
      </L>
      <L a="The epidermis is the thin" b="Under the epidermis sits">
        {(t, a) => {
          const mn0 = tw("Come", ts("Here's the classic")), mn1 = tw("Burned", mn0);
          return (
            <>
              <div style={abs(20, 40)}><EpiLayers w={1000} p={ramp(t, a + 0.3, a + 3, 0, 5.2)} mn={ramp(t, mn0, mn1 + 0.3, 0, 5.6)} /></div>
              <div style={abs(1080, 50, { width: 680 })}><Big size={70}>Epidermis: <span style={{ color: C.matcha }}>no blood vessels</span></Big></div>
              <div style={abs(1080, 270, pop(t, ts("In thick skin")))}><Card bg={C.matcha} size={44}>Thick skin (palms, soles): <span style={{ color: C.banana }}>5 layers</span></Card></div>
              <div style={abs(1080, 440, pop(t, ts("Here's the classic")))}><Card bg={C.forest} size={50}>Come, Let's Get <span style={{ color: C.banana }}>Sun Burned</span></Card></div>
              <div style={abs(1080, 620, pop(t, ts("Thin skin skips")))}><Card bg={C.red} size={40}>Thin skin: no lucidum → 4 layers</Card></div>
            </>
          );
        }}
      </L>
      <L a="Under the epidermis sits" b="A hair follicle is a tunnel">
        {(t, a) => {
          const pap = ts("The papillary layer");
          const ret = tw("reticular", pap);
          return (
            <>
              <div style={abs(20, 30)}><SkinSection w={1000} showNerve={false} muscleOn={0} layersDim="derm" hl={t > ret ? "reticular" : t > pap ? "papillary" : "derm"} lab={lab({ derm: 1 })} /></div>
              <div style={abs(1080, 50, { width: 680 })}><Big size={80}>The <Mk p={ramp(t, a + 0.3, a + 1.2)}>dermis</Mk></Big></div>
              <div style={abs(1080, 210)}>
                {["blood vessels", "nerves", "sweat glands", "hair follicles"].map((m, i) => (
                  <Chip key={m} t={t} t0={ts("It's packed with") + 0.7 + i * 0.65} bg={C.card}>{m}</Chip>
                ))}
              </div>
              <div style={abs(1080, 430, pop(t, ts("The dermis has two layers")))}>
                <Card bg={C.matcha} size={40}>Papillary: thin, loose<br />Reticular: thick, dense</Card>
              </div>
            </>
          );
        }}
      </L>
      <L a="A hair follicle is a tunnel" b="Keep this picture">
        {(t, a) => {
          const bulb = tw("bulb", ts("At the bottom"));
          const pap = tw("papilla", ts("The bulb wraps"));
          const seb = tw("sebaceous", ts("Most follicles also"));
          return (
            <>
              <div style={abs(20, 30)}>
                <SkinSection w={1000} showNerve={false} muscleOn={0} lab={lab({ follicle: ramp(t, a + 0.4, a + 0.9) * (1 - ramp(t, bulb, bulb + 0.2)), bulb: ramp(t, bulb, bulb + 0.3), papilla: ramp(t, pap, pap + 0.3), sebaceous: ramp(t, seb, seb + 0.3) })} hl={t > seb ? "sebaceous" : t > pap ? "bulb" : t > bulb ? "bulb" : "follicle"} />
              </div>
              <div style={abs(1080, 50, { width: 680 })}><Big size={72}>Hair follicle = a <Mk p={ramp(t, a + 0.3, a + 1.2)}>tunnel</Mk></Big></div>
              <div style={abs(1080, 260, pop(t, ts("Cells in the hair matrix")))}><Stat t={t} t0={ts("Cells in the hair matrix")} big="0.3 mm" small="a day in the growth phase" w={640} /></div>
              <div style={abs(1080, 520, pop(t, seb))}><Card bg={C.bananaDark} color={C.forest} size={42}>Sebaceous gland = a little oil gland that opens into the follicle</Card></div>
            </>
          );
        }}
      </L>
      <L a="Keep this picture" b={chE(1) - 0.1}>
        {(t, a) => (
          <>
            <div style={abs(120, 20)}><SkinSection w={1000} showNerve={false} muscleOn={0} /></div>
            <div style={abs(1120, 140, { width: 640, ...pop(t, a + 0.3) })}><Big size={86}>A tunnel with a <Mk p={ramp(t, a + 0.8, a + 1.8)}>hair</Mk> in it</Big></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 2. THE TINY MUSCLE ===================== */
export const SMuscle: React.FC = () => {
  const s = chS(2);
  return (
    <Stage a={s - 0.2} b={chE(2) - 0.1}>
      <L a="Now, the star" b="One end attaches">
        {(t, a) => (
          <>
            <div style={abs(20, 30)}><SkinSection w={1000} showNerve={false} hl="muscle" lab={lab({ muscle: ramp(t, ts("Each hair root"), ts("Each hair root") + 0.4) })} /></div>
            <div style={abs(1080, 40, pop(t, ts("Each hair root")))}><Big size={84}>arrector <span style={{ color: C.red }}>pili</span></Big></div>
            <div style={abs(1080, 190, pop(t, ts("Arrector means")))}><Card bg={C.card} color={C.forest} size={44} style={{ border: `3px solid ${C.forest}` }}><span style={{ color: C.red }}>arrector</span> = the one that raises</Card></div>
            <div style={abs(1080, 330, pop(t, tw("Pili", ts("Arrector means")) ))}><Card bg={C.card} color={C.forest} size={44} style={{ border: `3px solid ${C.forest}` }}><span style={{ color: C.red }}>pili</span> = hairs</Card></div>
            <div style={abs(1080, 480, pop(t, ts("Each hair root") + 0.6))}><Card bg={C.forest} size={42}>smooth muscle, attached to every hair root</Card></div>
          </>
        )}
      </L>
      <L a="One end attaches" b="Three facts">
        {(t, a) => (
          <>
            <div style={abs(20, 30)}><SkinSection w={1000} showNerve={false} hl="bulge" stem={ramp(t, ts("And that bulge"), ts("And that bulge") + 0.6)} lab={lab({ bulge: ramp(t, a + 0.2, a + 0.7), muscle: ramp(t, ts("The other end"), ts("The other end") + 0.3), stem: ramp(t, ts("And that bulge") + 0.5, ts("And that bulge") + 1.1) })} /></div>
            <div style={abs(1080, 60, { width: 680 })}><Big size={70}>Anchor 1: <Mk p={ramp(t, a + 0.5, a + 1.5)}>the bulge</Mk></Big></div>
            <div style={abs(1080, 210, pop(t, ts("The other end")))}><Card bg={C.matcha} size={44}>Anchor 2: the upper dermis</Card></div>
            <div style={abs(1080, 370, pop(t, ts("And that bulge")))}><Card bg={"#3FAE5B"} size={44}>The bulge holds <span style={{ color: C.banana }}>stem cells</span> that rebuild the lower follicle</Card></div>
          </>
        )}
      </L>
      <L a="Three facts" b="Because the muscle sits">
        {(t, a) => {
          const s3 = ts("Here's the memory trick");
          return (
            <>
              <div style={abs(60, 40, { width: 1000 })}><Big size={92}>3 facts to <Mk p={ramp(t, a + 0.3, a + 1.2)}>lock in</Mk></Big></div>
              <div style={abs(60, 210, pop(t, ts("It's smooth muscle")))}><Card bg={C.red} size={62}>1 · Smooth muscle, not skeletal</Card></div>
              <div style={abs(60, 360, pop(t, ts("It's involuntary")))}><Card bg={C.matcha} size={62}>2 · Involuntary: no choice</Card></div>
              <div style={abs(60, 510, pop(t, ts("And it's controlled")))}><Card bg={"#B58B00"} size={62}>3 · Sympathetic nervous system</Card></div>
              <div style={abs(1100, 120, pop(t, s3))}>
                <div style={{ background: C.forest, borderRadius: 40, padding: "30px 36px", width: 640, fontFamily: FONT, fontWeight: 800, color: C.paper, boxShadow: "0 14px 0 rgba(31,42,20,0.2)" }}>
                  <div style={{ fontSize: 34, letterSpacing: 4, color: C.banana }}>MEMORY TRICK</div>
                  <div style={{ fontSize: 92, lineHeight: 1.05, color: C.banana }}>S · S · S</div>
                  <div style={{ fontSize: 50, lineHeight: 1.2 }}><span style={{ color: C.banana }}>S</span>mooth<br /><span style={{ color: C.banana }}>S</span>elf-running<br /><span style={{ color: C.banana }}>S</span>ympathetic</div>
                </div>
              </div>
            </>
          );
        }}
      </L>
      <L a="Because the muscle sits" b="That's called piloerection">
        {(t, a, b) => {
          const e = ramp(t, a + 2.2, b - 0.2);
          return (
            <>
              <div style={abs(20, 30)}><SkinSection w={1000} erect={e} showNerve nerve={ramp(t, a + 1, a + 2.2) * (1 - e * 0.4)} pulse={ramp(t, a + 1.2, a + 2.6)} hl="muscle" lab={lab({ muscle: 1 })} /></div>
              <div style={abs(1080, 60, { width: 680 })}><Big size={74}>It <Mk p={ramp(t, a + 0.3, a + 1.1)}>shortens</Mk></Big></div>
              <div style={abs(1080, 200, pop(t, a + 1.0))}><Card bg={C.red} size={46}>The muscle sits at an angle</Card></div>
              <div style={abs(1080, 340, pop(t, ts("The hair stands on end")))}><Card bg={C.forest} size={50}>→ it pulls the follicle <span style={{ color: C.banana }}>upright</span></Card></div>
              <div style={abs(1080, 520, pop(t, ts("The hair stands on end")))}><Card bg={C.matcha} size={50}>The hair stands on end</Card></div>
            </>
          );
        }}
      </L>
      <L a="That's called piloerection" b={chE(2) - 0.1}>
        {(t, a) => (
          <>
            <div style={abs(30, 30)}><SkinPatch w={700} erect={ramp(t, a, a + 1.2)} ring={ramp(t, ts("A plucked goose"), ts("A plucked goose") + 0.4)} /></div>
            <div style={abs(790, 50, { ...pop(t, a + 0.2), width: 960 })}><Card bg={C.forest} size={70}>piloerection</Card></div>
            <div style={abs(790, 200, pop(t, ts("The medical name")))}><Card bg={C.red} size={70}>horripilation</Card></div>
            <div style={abs(790, 350, pop(t, tw("cutis", ts("The medical name"))))}><Card bg={C.banana} color={C.forest} size={70}>cutis anserina</Card></div>
            <div style={abs(790, 500, pop(t, tw("goose", tw("cutis", ts("The medical name")) + 0.5)))}><Card bg={C.card} color={C.forest} size={60} style={{ border: `3px solid ${C.forest}` }}>= <span style={{ color: C.red }}>goose skin</span> (Latin)</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 3. ONE CHILL, STEP BY STEP ===================== */
export const SSteps: React.FC = () => {
  const s = chS(3);
  const trig = ["Cold air", "Fear", "Strong emotion", "A tickle"];
  return (
    <Stage a={s - 0.2} b={chE(3) - 0.1}>
      <L a="So what actually happens" b="Step two.">
        {(t, a) => (
          <>
            <div style={abs(20, 30)}><SkinPatch w={700} erect={ramp(t, a + 3.5, a + 6)} cold={ramp(t, ts("Cold air"), ts("Cold air") + 0.3)} /></div>
            <div style={abs(790, 40, pop(t, ts("Step one.")))}><Big size={100}><span style={{ color: C.red }}>Step 1</span> · a trigger</Big></div>
            <div style={abs(790, 230)}>
              {trig.map((m, i) => (
                <Chip key={m} t={t} t0={[ts("Cold air"), tw("Fear", ts("Fear")), tw("emotion", ts("Fear")), tw("tickle", ts("Fear"))][i]} bg={i === 0 ? COL.sky : C.card} color={i === 0 ? "#fff" : C.forest} size={52}>{m}</Chip>
              ))}
            </div>
          </>
        )}
      </L>
      <L a="Step two." b="Step four.">
        {(t, a) => {
          const st3 = ts("Step three.");
          const u = ramp(t, a + 0.3, st3 + 2, 0, 0.5);
          return (
            <>
              <div style={abs(10, 20)}><BodyPath w={1000} step={t > st3 ? 3 : 1} s={u} /></div>
              <div style={abs(1060, 50)}><Big size={74}><span style={{ color: C.red }}>Step 2</span> · skin sensors</Big></div>
              <div style={abs(1060, 180, pop(t, a + 0.6))}><Card bg={COL.sky} size={42}>sensory nerves send the news up</Card></div>
              <div style={abs(1060, 330, pop(t, st3))}><Big size={74}><span style={{ color: C.red }}>Step 3</span> · brain decides</Big></div>
              <div style={abs(1060, 460, pop(t, ts("The hypothalamus")))}><Card bg={C.forest} size={44}>Hypothalamus = your body's <span style={{ color: C.banana }}>thermostat</span></Card></div>
            </>
          );
        }}
      </L>
      <L a="Step four." b="Step six.">
        {(t, a) => {
          const st5 = ts("Step five.");
          const u = ramp(t, a + 0.2, st5 + 3, 0.5, 0.85);
          return (
            <>
              <div style={abs(10, 20)}><BodyPath w={1000} step={t > st5 ? 5 : 4} s={u} /></div>
              <div style={abs(1060, 40)}><Big size={70}><span style={{ color: C.red }}>Step 4</span> · down the cord</Big></div>
              <div style={abs(1060, 140, pop(t, ts("The sympathetic system is called")))}><Card bg={C.red} size={40}>1st neurons: thoracic + upper lumbar cord</Card></div>
              <div style={abs(1060, 270, pop(t, ts("They live in")))}><Card bg={C.forest} size={42}>region: <span style={{ color: C.banana }}>lateral horn</span></Card></div>
              <div style={abs(1060, 385)}><Big size={70}><span style={{ color: C.red }}>Step 5</span> · the chain</Big></div>
              <div style={abs(1060, 505, pop(t, ts("That's the sympathetic chain")))}><Card bg={"#B58B00"} size={40}>sympathetic chain = <span style={{ color: "#fff" }}>paravertebral ganglia</span></Card></div>
            </>
          );
        }}
      </L>
      <L a="Step six." b="Here's the pathway mnemonic">
        {(t, a) => {
          const st7 = ts("Step seven.");
          const e = ramp(t, st7 + 0.3, st7 + 3.8);
          return (
            <>
              <div style={abs(20, 20)}><SkinSection w={1000} erect={e} nerve={ramp(t, a + 0.5, a + 1.3)} pulse={ramp(t, a + 1.4, a + 4.4)} hl="muscle" lab={lab({ nerve: ramp(t, a + 0.5, a + 1), muscle: ramp(t, ts("It releases"), ts("It releases") + 0.3) })} /></div>
              <div style={abs(1080, 40)}><Big size={70}><span style={{ color: C.red }}>Step 6</span> · to the skin</Big></div>
              <div style={abs(1080, 160, pop(t, a + 1))}><Card bg={"#B58B00"} size={40}>postganglionic fiber</Card></div>
              <div style={abs(1080, 270, pop(t, ts("It releases")))}><Card bg={C.forest} size={40}>norepinephrine → <span style={{ color: C.banana }}>α1 receptors</span></Card></div>
              <div style={abs(1080, 410, pop(t, st7)) }><Big size={70}><span style={{ color: C.red }}>Step 7</span> · bump!</Big></div>
              <div style={abs(1080, 530, pop(t, st7 + 1))}><Card bg={C.matcha} size={40}>muscle shortens → hair up → skin tugged into a bump</Card></div>
            </>
          );
        }}
      </L>
      <L a="Here's the pathway mnemonic" b={chE(3) - 0.1}>
        {(t, a) => {
          const sy = ramp(t, ts("Sympathetic is thoracolumbar"), ts("Sympathetic is thoracolumbar") + 0.8);
          const pa = ramp(t, tw("Parasympathetic", ts("Sympathetic is thoracolumbar")), tw("Parasympathetic", ts("Sympathetic is thoracolumbar")) + 0.8);
          return (
            <>
              <div style={abs(40, 0)}><Outflow w={640} sym={sy} para={pa} /></div>
              <div style={abs(1000, 60, pop(t, a))}><Card bg={C.banana} color={C.forest} size={52}>PATHWAY MNEMONIC</Card></div>
              <div style={abs(1000, 230, pop(t, ts("Thoracolumbar for")))}><Card bg={C.red} size={52}>Thoracolumbar = <span style={{ color: C.banana }}>fight or flight</span></Card></div>
              <div style={abs(1000, 410, pop(t, tw("Craniosacral", ts("Thoracolumbar for"))))}><Card bg={C.matcha} size={52}>Craniosacral = <span style={{ color: C.banana }}>rest and digest</span></Card></div>
            </>
          );
        }}
      </L>
    </Stage>
  );
};

/* ===================== 4. WHY DO WE HAVE THIS? ===================== */
export const SWhy: React.FC = () => {
  const s = chS(4);
  return (
    <Stage a={s - 0.2} b={chE(4) - 0.1}>
      <L a="So why do we even" b="Fur has a second job">
        {(t, a) => (
          <>
            <div style={abs(20, 40)}><FurAir w={1000} erect={ramp(t, ts("In animals with thick fur") + 0.6, ts("That layer works") + 0.5)} /></div>
            <div style={abs(1080, 60, { width: 680 })}><Big size={84}>Job 1: <Mk p={ramp(t, ts("That layer works"), ts("That layer works") + 1)}>insulation</Mk></Big></div>
            <div style={abs(1080, 250, pop(t, ts("In animals with thick fur")))}><Card bg={COL.sky} size={42}>standing hairs trap a layer of air</Card></div>
            <div style={abs(1080, 400, pop(t, ts("That layer works")))}><Card bg={C.red} size={42}>less body heat escapes</Card></div>
          </>
        )}
      </L>
      <L a="Fur has a second job" b="Your hair is far">
        {(t, a) => (
          <>
            <div style={abs(30, 30)}><Cat w={900} puff={ramp(t, ts("Raised hair makes"), ts("A porcupine") + 2)} /></div>
            <div style={abs(1080, 60, { width: 680 })}><Big size={84}>Job 2: <Mk p={ramp(t, ts("Raised hair makes"), ts("Raised hair makes") + 1)}>look bigger</Mk></Big></div>
            <div style={abs(1080, 280)}>
              <Chip t={t} t0={tw("porcupine", ts("A porcupine"))} bg={C.card} size={50}>porcupine → quills</Chip><br />
              <Chip t={t} t0={tw("cat", ts("A porcupine"))} bg={C.card} size={50}>frightened cat → puffed coat</Chip>
            </div>
          </>
        )}
      </L>
      <L a="Your hair is far" b="And the same sympathetic">
        {(t, a) => (
          <>
            <div style={abs(30, 30)}><SkinPatch w={640} erect={1} /></div>
            <div style={abs(720, 50, pop(t, a + 0.2))}><Card bg={C.card} color={C.forest} size={60} style={{ border: `3px solid ${C.forest}` }}>Your hair is <span style={{ color: C.red }}>too thin</span> for either job</Card></div>
            <div style={abs(720, 270, pop(t, ts("Your anatomy textbook")))}><Card bg={C.forest} size={42}>Textbook: much more obvious in animals with a heavier coat</Card></div>
            <div style={abs(720, 470, pop(t, ts("That's why some scientists")))}><Stat t={t} t0={ts("That's why some scientists")} big="vestigial?" small="some scientists call it a vestigial reflex" w={960} /></div>
            <div style={abs(1260, 280, pop(t, ts("The wiring still works")))}></div>
          </>
        )}
      </L>
      <L a="And the same sympathetic" b={chE(4) - 0.1}>
        {(t, a) => (
          <>
            <div style={abs(20, 0)}><Outflow w={600} sym={1} para={0} /></div>
            <div style={abs(760, 60)}>
              {["Cold", "Fear", "Strong emotion"].map((m, i) => <Chip key={m} t={t} t0={a + 0.8 + i * 0.6} bg={C.card} size={50}>{m}</Chip>)}
            </div>
            <div style={abs(760, 220, pop(t, ts("It's the fight or flight"))) }><Card bg={C.red} size={56}>Same sympathetic switch = fight or flight</Card></div>
            <div style={abs(760, 410, pop(t, ts("The sympathetic system causes")))}><Card bg={C.forest} size={44}>many effects at once when you face a threat</Card></div>
            <div style={abs(760, 560, pop(t, ts("Your arm hairs")))}><Card bg={C.banana} color={C.forest} size={50}>Your arm hairs are the part you can see</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 5. THE HIDDEN LINK ===================== */
export const SHidden: React.FC = () => {
  const s = chS(5);
  return (
    <Stage a={s - 0.2} b={chE(5) - 0.1}>
      <L a="Now the hidden part" b="The sympathetic nerve doesn't only">
        {(t, a) => (
          <>
            <div style={abs(20, 30)}><SkinSection w={1000} showNerve={false} stem={ramp(t, a + 2, a + 3)} lab={lab({ stem: ramp(t, a + 2.2, a + 3), bulge: ramp(t, a + 2.2, a + 3) })} /></div>
            <div style={abs(1080, 60, { width: 680 })}><Big size={88}><Mk p={ramp(t, a + 0.3, a + 1.2)}>Harvard</Mk> · 2020</Big></div>
            <div style={abs(1080, 240, pop(t, ts("In twenty twenty")))}><Card bg={C.forest} size={50}>mouse study, unexpected result</Card></div>
            <div style={abs(1080, 400, pop(t, ts("In twenty twenty") + 2))}><Card bg={C.red} size={80}>MICE</Card></div>
          </>
        )}
      </L>
      <L a="The sympathetic nerve doesn't only" b="When the team removed">
        {(t, a) => (
          <>
            <div style={abs(10, 60)}><Bridge w={1100} p={ramp(t, a + 0.3, ts("It also connects") + 3, 0, 3.4)} /></div>
            <div style={abs(1150, 40, { width: 640 })}><Big size={68}>The muscle is the <Mk p={ramp(t, ts("It also connects") + 1.5, ts("It also connects") + 2.5)}>bridge</Mk></Big></div>
            <div style={abs(40, 430, pop(t, ts("Remember the bulge")))}><Card bg={"#3FAE5B"} size={50}>The bulge: where the stem cells sit, and where the muscle attaches</Card></div>
          </>
        )}
      </L>
      <L a="When the team removed" b="In the cold, that nerve">
        {(t, a) => (
          <>
            <div style={abs(10, 60)}><Bridge w={1100} p={3.4} cut={ramp(t, a + 0.4, a + 1.4)} /></div>
            <div style={abs(30, 440, pop(t, a + 1.6))}><Card bg={C.red} size={52}>No muscle → the nerve lost its link to the stem cells</Card></div>
          </>
        )}
      </L>
      <L a="In the cold, that nerve" b="So in mice">
        {(t, a) => (
          <>
            <div style={abs(10, 30)}><Bridge w={1100} p={3.4} cold={ramp(t, a, a + 0.5)} out={ramp(t, ts("Right away"), ts("Right away") + 0.4)} /></div>
            <div style={abs(10, 460)}>{null}</div>
            <div style={abs(1180, 60, pop(t, a + 0.3))}><Big size={72}>cold <span style={{ color: COL.sky }}>→</span> nerve fires</Big></div>
          </>
        )}
      </L>
      <L a="So in mice" b={chE(5) - 0.1}>
        {(t, a) => (
          <>
            <div style={abs(40, 20)}><SkinSection w={900} showNerve stem={1} link={ramp(t, a + 0.5, a + 1.5)} nerve={0.5} lab={lab({ stem: 1, muscle: 1 })} /></div>
            <div style={abs(1000, 70, pop(t, a + 0.3))}><Card bg={C.matcha} size={50}>In mice, goosebumps are part of how the body adapts to cold</Card></div>
            <div style={abs(1000, 340, pop(t, ts("To be clear")))}><Card bg={C.red} size={60}>Shown in MICE, not in people</Card></div>
            <div style={abs(1000, 500, pop(t, ts("But it explains")))}><Card bg={C.forest} size={42}>May explain why the reflex stuck around after the coat was gone</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 6. EXAM CHEAT SHEET ===================== */
export const SCheat: React.FC = () => {
  const s = chS(6);
  const items = [
    ["One. The arrector", "1", "Smooth muscle, not skeletal"],
    ["Two. It's supplied", "2", "Sympathetic division"],
    ["Three. It attaches", "3", "Attaches near the bulge (stem cells)"],
    ["Four. When it contracts", "4", "Pulls hair upright, can squeeze sebum out"],
    ["Five. Sympathetic is", "5", "Sympathetic = thoracolumbar · Para = craniosacral"],
    ["Six. The reflex has", "6", "3 names: piloerection · horripilation · cutis anserina"],
  ];
  return (
    <Stage a={s - 0.2} b={chE(6) - 0.1}>
      <L a="Here's your exam cheat sheet" b="One more mnemonic">
        {(t, a) => {
          const hlk = t > ts("Six.") ? "" : t > ts("Five.") ? "" : t > ts("Four.") ? "muscle" : t > ts("Three.") ? "bulge" : t > ts("Two.") ? "nerve" : t > ts("One.") ? "muscle" : "";
          return (
            <>
              <div style={abs(30, 10, { width: 1130 })}>
                {items.map(([p, n, txt]) => (
                  <div key={n} style={{ ...pop(t, ts(p)), marginBottom: 12, display: "flex", alignItems: "center", gap: 20, background: C.card, border: `3px solid ${C.forest}`, borderRadius: 28, padding: "6px 24px", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.forest }}>
                    <div style={{ width: 70, height: 70, borderRadius: 35, background: C.red, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, flex: "none" }}>{n}</div>
                    <div>{txt}</div>
                  </div>
                ))}
              </div>
              <div style={abs(1160, 120)}><SkinSection w={640} showNerve hl={hlk} stem={t > ts("Three.") ? 1 : 0} nerve={0.3} lab={lab({})} /></div>
            </>
          );
        }}
      </L>
      <L a="One more mnemonic" b="And four mix-ups">
        {(t, a) => {
          const ph = [tw("Anagen", ts("Anagen")), tw("Catagen", ts("Catagen")), tw("Telogen", ts("Telogen")), tw("Exogen", ts("Exogen"))];
          const act = t >= ph[3] ? 3 : t >= ph[2] ? 2 : t >= ph[1] ? 1 : t >= ph[0] ? 0 : -1;
          return (
            <>
              <div style={abs(60, 20)}><HairCycle w={720} p={ramp(t, a + 0.2, a + 2.2, 0, 4.4)} nm={ramp(t, ph[0] - 0.2, ph[3] + 0.5, 0, 4.4)} active={act} /></div>
              <div style={abs(900, 60, pop(t, a + 0.1))}><Card bg={C.banana} color={C.forest} size={50}>HAIR GROWTH CYCLE</Card></div>
              <div style={abs(900, 220, pop(t, ts("A Cat Takes")))}>
                <div style={{ background: C.forest, borderRadius: 40, padding: "28px 36px", fontFamily: FONT, fontWeight: 800, color: C.paper, fontSize: 66, lineHeight: 1.1 }}>
                  <span style={{ color: C.banana }}>A</span> <span style={{ color: C.banana }}>C</span>at <span style={{ color: C.banana }}>T</span>akes an <span style={{ color: C.banana }}>E</span>xit
                </div>
              </div>
              <div style={abs(900, 440)}>
                {["growth", "regression", "rest", "shedding"].map((m, i) => <Chip key={m} t={t} t0={ph[i]} bg={[C.matcha, C.bananaDark, COL.sky, C.red][i]} color={i === 1 ? C.forest : "#fff"} size={42}>{["A", "C", "T", "E"][i]} = {m}</Chip>)}
              </div>
            </>
          );
        }}
      </L>
      <L a="And four mix-ups" b={chE(6) - 0.1}>
        {(t, a) => {
          const rows = [
            ["It isn't skeletal", "Skeletal muscle"],
            ["It isn't voluntary", "Voluntary control"],
            ["It isn't only about cold", "Only cold"],
            ["And in humans", "Keeps you warm"],
          ];
          return (
            <>
              <div style={abs(60, 20)}><Big size={90}>4 mix-ups <span style={{ color: C.red }}>to avoid</span></Big></div>
              {rows.map(([p, wrong], i) => (
                <div key={p} style={{ ...abs(60, 170 + i * 135, { width: 1500 }), ...pop(t, ts(p)), display: "flex", alignItems: "center", gap: 26, background: C.card, border: `3px solid ${C.forest}`, borderRadius: 30, padding: "16px 30px", fontFamily: FONT, fontWeight: 800, fontSize: 54, color: C.forest }}>
                  <div style={{ width: 82, height: 82, borderRadius: 41, background: C.red, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, flex: "none" }}>✕</div>
                  <div style={{ textDecoration: "line-through", textDecorationColor: C.red, textDecorationThickness: 6, color: "#6b6b55" }}>{wrong}</div>
                  <div style={{ color: C.matchaDark }}>{["smooth muscle", "involuntary reflex", "emotion triggers it too", "does little for warmth"][i]}</div>
                </div>
              ))}
            </>
          );
        }}
      </L>
    </Stage>
  );
};

/* ===================== 7. QUIZ + OUTRO ===================== */
const QuizQ: React.FC<{ q: string; n: number; ans: string; a: Cue; b: Cue; cd: Cue; ansCue: Cue; visual: (t: number) => React.ReactNode }> = ({ q, n, ans, a, b, cd, ansCue, visual }) => (
  <L a={a} b={b}>
    {(t, A) => {
      const c0 = cv(cd), c1 = cv(ansCue);
      const k = t < c0 ? 3 : t < c0 + 0.75 ? 3 : t < c0 + 1.4 ? 2 : t < c0 + 2.0 ? 1 : 0;
      const showAns = t >= c1 - 0.05;
      return (
        <>
          <div style={abs(40, 20)}>{visual(t)}</div>
          <div style={abs(1020, 30)}><Big size={64} color={C.red}>QUESTION {n}</Big></div>
          <div style={abs(1020, 130, { width: 740, ...pop(t, A + 0.1) })}><Card bg={C.forest} size={50}>{q}</Card></div>
          {!showAns && t >= c0 - 0.1 && <div style={abs(1180, 400)}><Ring size={280} p={ramp(t, c0, c0 + 2.2, 1, 0)} label={String(Math.max(1, k))} /></div>}
          {showAns && <div style={abs(1020, 420, pop(t, c1))}><Card bg={C.matcha} size={64}>✓ {ans}</Card></div>}
        </>
      );
    }}
  </L>
);
export const SQuiz: React.FC = () => {
  const s = chS(7);
  return (
    <Stage a={s - 0.2} b={END}>
      <L a="Time for a three question" b="Question one.">
        {(t, a) => (
          <>
            <div style={abs(40, 40, { width: 1100 })}><Big size={150}>Quick <Mk p={ramp(t, a + 0.3, a + 1.3)}>quiz</Mk></Big></div>
            <div style={abs(40, 330, { width: 900, ...pop(t, a + 0.6) })}><Card bg={C.matcha} size={60}>3 questions · pause if you need to</Card></div>
            <div style={abs(1180, 100)}><SkinPatch w={560} erect={loop(t, a, 4)} /></div>
          </>
        )}
      </L>
      <QuizQ n={1} q="What kind of muscle is the arrector pili?" ans="Smooth muscle" a="Question one." b="Question two." cd={ts("Three. Two. One.", 1)} ansCue="Smooth muscle." visual={(t) => <SkinSection w={940} showNerve={false} hl="muscle" lab={lab({ muscle: 1 })} />} />
      <QuizQ n={2} q="Which division of the autonomic nervous system controls it?" ans="The sympathetic division" a="Question two." b="Question three." cd={ts("Three. Two. One.", 2)} ansCue="The sympathetic division." visual={(t) => <Outflow w={620} sym={ramp(t, ts("The sympathetic division."), ts("The sympathetic division.") + 0.5)} para={0} />} />
      <QuizQ n={3} q="In the Harvard mouse study, the muscle linked the sympathetic nerve to what?" ans="Hair follicle stem cells" a="Question three." b="That's one goosebump" cd={ts("Three. Two. One.", 3)} ansCue="Hair follicle stem cells." visual={(t) => <Bridge w={940} p={3.4} cut={0} />} />
      <L a="That's one goosebump" b={END}>
        {(t, a) => (
          <>
            <div style={abs(40, 20)}><SkinPatch w={540} erect={loop(t, a, 5)} /></div>
            <div style={abs(640, 30, pop(t, ts("If you want these facts")))}>
              <div style={{ background: C.forest, color: C.paper, borderRadius: 40, padding: "26px 36px", fontFamily: FONT, fontWeight: 800, width: 1000, boxShadow: "0 14px 0 rgba(31,42,20,0.2)" }}>
                <div style={{ fontSize: 40, color: C.banana, letterSpacing: 3 }}>FREE PDF</div>
                <div style={{ fontSize: 68, lineHeight: 1.05 }}>10 anatomy cheat sheets</div>
                <div style={{ fontSize: 40, color: C.matchaLight }}>link in the description</div>
              </div>
            </div>
            <div style={abs(640, 290, pop(t, ts("Next time")))}><Card bg={C.red} size={52}>NEXT: what happens when you shiver</Card></div>
            <div style={abs(640, 440, { width: 1080, ...pop(t, ts("Comment below")) })}><Card bg={C.banana} color={C.forest} size={50}>Comment: cold or music — which gives you goosebumps first?</Card></div>
            <div style={abs(640, 640, pop(t, ts("Follow Book Plume")))}><Card bg={C.matcha} size={48}>Follow Book Plume Anatomy</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

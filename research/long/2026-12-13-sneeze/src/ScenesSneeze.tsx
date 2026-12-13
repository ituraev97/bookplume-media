import React from "react";
import { C, FONT, ramp, useT } from "./kit";
import { Facts, Stage } from "./Chrome16";
import { CHAPTERS, END } from "./timeline";
import { ts, tw } from "./cues";
import { AirGraph, ArcChain, Brainstem, Droplets, Epithelium, EyeMuscles, Head, NeuronChain, NoseZoom, SpeedDial, Torso, TrigFace } from "./IllusSneeze";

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
const cyc = (t: number, t0: number, per: number) => ((t - t0) % per + per) % per;
/** one animated sneeze: returns the Head props for a loop of `per` seconds */
const sneeze = (t: number, t0: number, per = 4.2) => {
  const c = cyc(t, t0, per);
  return {
    inh: ramp(c, 0.1, 0.3) * (1 - ramp(c, 1.0, 1.2)),
    palate: ramp(c, 1.1, 1.5) * (1 - ramp(c, 2.5, 3.0)),
    blast: ramp(c, 1.6, 2.6) * (1 - ramp(c, 2.6, 3.2)),
    aff: 0,
  };
};
const Stat: React.FC<{ big: string; small: string; bg?: string; t: number; t0: number; w?: number }> = ({ big, small, bg = C.forest, t, t0, w }) => (
  <div style={{ ...pop(t, t0), width: w, background: bg, color: C.paper, borderRadius: 30, padding: "18px 30px 22px", fontFamily: FONT, fontWeight: 800, boxShadow: "0 12px 30px rgba(31,42,20,0.14)" }}>
    <div style={{ fontSize: 88, lineHeight: 1, color: C.banana }}>{big}</div>
    <div style={{ fontSize: 38, lineHeight: 1.15 }}>{small}</div>
  </div>
);

/* ===================== 0. INTRO ===================== */
export const SIntro: React.FC = () => {
  const c = { push: ts("A sneeze can push"), sixty: ts("That's about sixty"), nodec: ts("Because no decision"), patch: ts("A small patch"), fires: ts("It fires your breathing"), yes: ts("And yes, we'll"), eyes: ts("Can your eyes pop out"), follow: ts("Follow one sneeze"), quiz: ts("There's a three question") };
  return (
    <Stage a={-1} b={chE(0) - 0.1}>
      <L a={-1} b={c.push}>
        {(t) => {
          const s = sneeze(t, 0.6, 3.6);
          return (
            <>
              <div style={abs(40, 60, { width: 1050 })}>
                <Big size={124}>
                  What happens when you <Mk p={ramp(t, 0.4, 1.4)}>sneeze?</Mk>
                </Big>
              </div>
              <div style={abs(40, 520, pop(t, 1.6))}>
                <Card size={46}>Second by second, <span style={{ color: C.banana }}>inside your head</span></Card>
              </div>
              <div style={abs(1000, 0)}><Head w={640} {...s} /></div>
            </>
          );
        }}
      </L>
      <L a={c.push} b={c.nodec}>
        {(t, a) => {
          const s = sneeze(t, a + 0.5, 3.8);
          return (
            <>
              <div style={abs(30, 60)}><SpeedDial w={760} v={ramp(t, a + 0.3, a + 3.2)} /></div>
              <div style={abs(60, 470, pop(t, a + 3.2))}>
                <Card bg={C.red} size={60}>≈ 62 mph</Card>
              </div>
              <div style={abs(400, 470, pop(t, c.sixty))}>
                <Card bg={C.matcha} size={48}>from a reflex you didn't plan</Card>
              </div>
              <div style={abs(1000, 0)}><Head w={640} {...s} /></div>
            </>
          );
        }}
      </L>
      <L a={c.nodec} b={c.fires}>
        {(t, a) => {
          const m = ramp(t, c.patch - 0.3, c.patch + 0.6);
          return (
            <>
              <div style={abs(40, 60, { width: 1000 })}>
                <Big size={104}>
                  <Mk p={ramp(t, a + 0.3, a + 1.2)}>No decision</Mk> starts a sneeze
                </Big>
              </div>
              <div style={abs(40, 460, pop(t, c.patch))}>
                <Card bg={C.matcha} size={54}>A small patch of your <span style={{ color: C.banana }}>brainstem</span> does</Card>
              </div>
              <div style={abs(1020, 0)}><Head w={640} cns={m} lab={{ medulla: m }} glow="medulla" /></div>
            </>
          );
        }}
      </L>
      <L a={c.fires} b={c.yes}>
        {(t, a) => {
          const e = ramp(t, a + 0.2, a + 1.6);
          return (
            <>
              <div style={abs(40, 40, { width: 1000 })}>
                <Big size={84}>One command, <Mk p={ramp(t, a + 0.4, a + 1.4)}>three targets</Mk></Big>
              </div>
              <div style={abs(40, 250, { width: 900 })}>
                <Chip t={t} t0={tw("breathing", a)} bg={C.matcha} color={C.paper} size={50}>Breathing muscles</Chip>
                <br />
                <Chip t={t} t0={tw("soft", a)} bg={C.red} color={C.paper} size={50}>Soft palate</Chip>
                <br />
                <Chip t={t} t0={tw("eyelids", a)} bg={C.forest} color={C.paper} size={50}>Eyelids</Chip>
              </div>
              <div style={abs(1000, 0)}><Head w={640} cns={1} eff={e} eyeShow eye={ramp(t, tw("eyelids", a), tw("eyelids", a) + 0.6)} /></div>
            </>
          );
        }}
      </L>
      <L a={c.yes} b={c.follow}>
        {(t, a) => (
          <>
            <div style={abs(40, 60, { width: 1000 })}>
              <Big size={110}>Do your eyes <Mk p={ramp(t, a + 0.5, a + 1.5)}>pop out</Mk> if you keep them open?</Big>
            </div>
            <div style={abs(40, 520, pop(t, c.eyes))}>
              <Card bg={C.red} size={52}>We'll settle it with anatomy</Card>
            </div>
            <div style={abs(1000, 20)}><EyeMuscles w={700} q /></div>
          </>
        )}
      </L>
      <L a={c.follow} b={chE(0) + 0.3}>
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}>
              <Big size={84}>Follow <Mk p={ramp(t, a + 0.4, a + 1.4)}>one sneeze</Mk> from first tickle to last spray</Big>
            </div>
            <div style={abs(40, 270, { width: 1700, lineHeight: 1.5 })}>
              {[
                ["1", "Inside the nose", "nose"],
                ["2", "The trigger", "trigger"],
                ["3", "The brainstem reflex", "reflex"],
                ["4", "3 phases", "phases"],
                ["5", "Eyes: pop out?", "eyes"],
              ].map(([n, txt], i) => (
                <Chip key={n} t={t} t0={a + 1.0 + i * 0.55} bg={i % 2 ? C.matcha : C.forest} color={C.paper} size={60}>
                  {n} · {txt}
                </Chip>
              ))}
              <br />
              <Chip t={t} t0={tw("mnemonics", a)} bg={C.banana} size={64}>3 mnemonics for your exam</Chip>
              <Chip t={t} t0={c.quiz} bg={C.red} color={C.paper} size={64}>+ 3-question quiz</Chip>
            </div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 1. INSIDE THE NOSE ===================== */
export const SNose: React.FC = () => {
  const c = {
    outer: ts("On the outer wall"), sup: ts("Superior, middle, and inferior"), eth: ts("The superior and middle"), under: ts("Under each shelf"), tog: ts("Together, the shelves"),
    most: ts("Most of the cavity"), gob: ts("Goblet cells make"), cil: ts("Then the cilia beat"), cold: ts("Cold air slows"), roof: ts("Way up at the roof"), fib: ts("Their fibers pass"),
    smell: ts("But smell isn't"), feel: ts("That feeling travels"), two: ts("Two of its branches"), naso: ts("The nasociliary"), palat: ts("The nasopalatine"), clas: ts("Here's the classic"),
    sS: ts("S, the superior"), rR: ts("R, the foramen rotundum"), oO: ts("O, the foramen ovale"), sro: ts("Standing, Room, Only."), our: ts("Our sneeze uses"),
  };
  return (
    <Stage a={chS(1)} b={chE(1) - 0.1}>
      <L a={chS(1)} b={c.outer}>
        {(t, a) => (
          <>
            <div style={abs(30, 20)}><Head w={640} lab={{ nasal: ramp(t, a + 0.8, a + 1.4), conchae: ramp(t, ts("Your nasal cavity") + 2.5, ts("Your nasal cavity") + 3) }} glow="nasal" irr={ramp(t, a, a + 3)} /></div>
            <div style={abs(720, 60, { width: 1000 })}><Big size={104}>It starts in <Mk p={ramp(t, a + 0.4, a + 1.3)}>your nose</Mk></Big></div>
            <div style={abs(720, 400, pop(t, ts("Your nasal cavity")))}>
              <Card bg={C.matcha} size={48}>The <span style={{ color: C.banana }}>nasal septum</span> splits it into left + right</Card>
            </div>
          </>
        )}
      </L>
      <L a={c.outer} b={c.under}>
        {(t, a) => {
          const w0 = tw("superior", c.sup), w1 = tw("middle", c.sup), w2 = tw("inferior", c.sup);
          const hi = t < w0 ? -1 : t < w1 ? 0 : t < w2 ? 1 : t < c.eth ? 2 : -1;
          const e = ramp(t, c.eth, c.eth + 0.5);
          return (
            <>
              <div style={abs(300, 30)}>
                <NoseZoom w={700} hiC={hi} ethmoid={e} k={{ c0: ramp(t, w0, w0 + 0.3), c1: ramp(t, w1, w1 + 0.3), c2: ramp(t, w2, w2 + 0.3), sep: ramp(t, c.outer, c.outer + 0.5) * (1 - ramp(t, w0, w0 + 0.2)), eth: e, own: ramp(t, tw("inferior", c.eth), tw("inferior", c.eth) + 0.4) }} />
              </div>
              <Facts x={1200} y={40} w={560} items={[
                { t: c.outer + 0.6, text: "conchae per side", big: "3", bg: C.forest },
                { t: c.eth, text: "Superior + middle = part of the ethmoid bone", bg: C.matcha },
                { t: tw("inferior", c.eth), text: "Inferior = a bone of its own", bg: C.red },
              ]} />
            </>
          );
        }}
      </L>
      <L a={c.under} b={c.most}>
        {(t, a) => {
          const hi = Math.floor(cyc(t, a + 1.2, 6) / 2);
          return (
            <>
              <div style={abs(300, 30)}><NoseZoom w={700} hiM={hi} k={{ m: ramp(t, a, a + 0.5) }} /></div>
              <Facts x={1200} y={40} w={560} items={[
                { t: a + 0.2, text: "A meatus = the channel under each shelf", bg: C.forest },
                { t: c.tog, text: "Shelves + channels = a long, wet path for air", bg: C.matcha },
                { t: tw("water", c.tog), text: "They help trap water when you breathe out", bg: C.red },
              ]} />
            </>
          );
        }}
      </L>
      <L a={c.most} b={c.roof}>
        {(t, a) => (
          <>
            <div style={abs(30, 40)}>
              <Epithelium w={1020} slow={ramp(t, c.cold, c.cold + 1.5)} k={{ cilia: ramp(t, c.cil, c.cil + 0.4), mucus: ramp(t, c.gob + 1.5, c.gob + 2), goblet: ramp(t, c.gob, c.gob + 0.4) }} />
            </div>
            <Facts x={1100} y={30} w={640} items={[
              { t: a + 0.2, text: "Ciliated pseudostratified epithelium", bg: C.forest },
              { t: c.gob, text: "Goblet cells make mucus → traps dust", bg: C.matcha },
              { t: c.cil, text: "Cilia sweep it toward the throat → swallowed", bg: C.red },
              { t: c.cold, text: "Cold air slows the cilia", bg: "#1B6BFF" },
            ]} />
          </>
        )}
      </L>
      <L a={c.roof} b={c.smell}>
        {(t, a) => (
          <>
            <div style={abs(30, 20)}><Head w={640} glow="nasal" lab={{ olf: ramp(t, a + 0.4, a + 1) }} /></div>
            <div style={abs(720, 60, { width: 1000 })}><Big size={92}>Smell: <Mk p={ramp(t, a + 0.4, a + 1.3)}>olfactory cells</Mk> at the roof</Big></div>
            <div style={abs(720, 360, pop(t, c.fib))}>
              <Card bg={C.matcha} size={48}>Fibers pass up through the <span style={{ color: C.banana }}>cribriform plate</span> of the ethmoid bone</Card>
            </div>
          </>
        )}
      </L>
      <L a={c.smell} b={c.clas}>
        {(t, a) => {
          const hi = t < c.naso ? -1 : t < c.palat ? 0 : 1;
          return (
            <>
              <div style={abs(80, 30)}><TrigFace w={560} hi={hi} nasal={ramp(t, c.feel, c.feel + 0.5)} /></div>
              <div style={abs(900, 40, { width: 860 })}><Big size={70}>Touch + irritation travel on the <Mk p={ramp(t, c.feel, c.feel + 1)}>trigeminal nerve (CN&nbsp;V)</Mk></Big></div>
              <div style={abs(900, 390, { width: 860 })}>
                <div style={{ ...pop(t, c.naso) }}><Card bg={C.matcha} size={46} style={{ marginBottom: 18 }}><span style={{ color: C.banana }}>V1</span> → nasociliary nerve</Card></div>
                <div style={{ ...pop(t, c.palat) }}><Card bg={C.red} size={46}><span style={{ color: C.banana }}>V2</span> → nasopalatine nerve</Card></div>
              </div>
            </>
          );
        }}
      </L>
      <L a={c.clas} b={chE(1) + 0.3}>
        {(t, a) => {
          const rows = [
            { t0: c.sS, L: "S", w: "Standing", f: "Superior orbital fissure", v: "V1", bg: "#F2D14E" },
            { t0: c.rR, L: "R", w: "Room", f: "Foramen rotundum", v: "V2", bg: "#8FA86A" },
            { t0: c.oO, L: "O", w: "Only", f: "Foramen ovale", v: "V3", bg: "#E8796B" },
          ];
          const hi = t < c.sS ? -1 : t < c.rR ? 0 : t < c.oO ? 1 : t < c.sro ? 2 : -1;
          return (
            <>
              <div style={abs(40, 10, { width: 1250 })}><Big size={68}>Trigeminal exits: <Mk p={ramp(t, a + 0.3, a + 1.3)}>Standing Room Only</Mk></Big></div>
              <div style={abs(40, 200, { width: 1250 })}>
                {rows.map((r) => (
                  <div key={r.L} style={{ ...pop(t, r.t0 - 0.6), display: "flex", alignItems: "center", gap: 24, marginBottom: 22 }}>
                    <div style={{ width: 130, height: 130, borderRadius: 34, background: r.bg, color: C.forest, fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: "130px", textAlign: "center", border: `5px solid ${C.forest}` }}>{r.L}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 56, color: C.forest, width: 270 }}>{r.w}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.matchaDark, width: 460 }}>{r.f}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 76, color: C.forest }}>{r.v}</div>
                  </div>
                ))}
              </div>
              <div style={abs(1330, 40)}><TrigFace w={400} hi={hi} pills={false} /></div>
              <div style={abs(40, 640, pop(t, c.our))}>
                <Card bg={C.banana} color={C.forest} size={42}>Our sneeze uses <b>V1 + V2</b>. V3 heads to the jaw.</Card>
              </div>
            </>
          );
        }}
      </L>
    </Stage>
  );
};

/* ===================== 2. THE TRIGGER ===================== */
export const STrigger: React.FC = () => {
  const c = {
    any: ts("Anything that irritates"), dust: ts("Dust. Allergens"), rev: ts("A recent review"), when: ts("When these neurons"), mess: ts("That messenger"), tickle: ts("That's how a tickle"),
    not: ts("Not every trigger"), some: ts("Some people sneeze"), photic: ts("That's the photic"), says: ts("The review says"), how: ts("How it works"), honest: ts("So on this one"), miss: ts("Notice what's missing"), noth: ts("Nothing here needs you"),
  };
  return (
    <Stage a={chS(2)} b={chE(2) - 0.1}>
      <L a={chS(2)} b={c.dust}>
        {(t, a) => (
          <>
            <div style={abs(30, 20)}><Head w={640} irr={ramp(t, a + 0.3, a + 4)} /></div>
            <div style={abs(720, 60, { width: 1000 })}><Big size={110}>What <Mk p={ramp(t, a + 0.4, a + 1.2)}>sets it off?</Mk></Big></div>
            <div style={abs(720, 400, pop(t, c.any))}><Card bg={C.matcha} size={50}>Anything that <span style={{ color: C.banana }}>irritates</span> the lining of your nose</Card></div>
          </>
        )}
      </L>
      <L a={c.dust} b={c.rev}>
        {(t, a) => (
          <>
            <div style={abs(30, 20)}><Head w={640} irr={1} glow="nasal" /></div>
            <div style={abs(760, 40, { width: 980 })}>
              <Chip t={t} t0={tw("dust", a)} bg={"#8B5A2B"} color={C.paper} size={56}>Dust</Chip>
              <Chip t={t} t0={tw("allergens", a)} bg={"#6B8E23"} color={C.paper} size={56}>Allergens</Chip>
              <br />
              <Chip t={t} t0={tw("histamine", a)} bg={C.matcha} color={C.paper} size={56}>Histamine</Chip>
              <span style={{ ...pop(t, tw("histamine", a) + 0.3), fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.matchaDark }}>from an allergic reaction</span>
              <br />
              <Chip t={t} t0={tw("capsaicin", a)} bg={C.red} color={C.paper} size={56}>Capsaicin</Chip>
              <span style={{ ...pop(t, tw("capsaicin", a) + 0.3), fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.matchaDark }}>the burn in chili peppers</span>
              <br />
              <Chip t={t} t0={tw("viruses", a)} bg={C.forest} color={C.paper} size={56}>Some viruses</Chip>
            </div>
          </>
        )}
      </L>
      <L a={c.rev} b={c.not}>
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}><Big size={84}>Nasal <Mk p={ramp(t, a + 0.4, a + 1.4)}>"sneeze neurons"</Mk> → brainstem</Big></div>
            <div style={abs(130, 190)}>
              <NeuronChain w={1560} fire={ramp(t, c.when, c.when + 1.6)} nmb={ramp(t, tw("release", c.when), tw("release", c.when) + 2)} lit={ramp(t, c.mess + 1.5, c.mess + 2.2)} />
            </div>
            <div style={abs(130, 640, pop(t, c.tickle))}>
              <Card bg={C.matcha} size={46}>A tickle in your nose becomes a <span style={{ color: C.banana }}>command in your medulla</span></Card>
            </div>
          </>
        )}
      </L>
      <L a={c.not} b={c.miss}>
        {(t, a) => (
          <>
            <div style={abs(60, 40)}>
              <svg width={520} height={520} viewBox="0 0 520 520">
                {Array.from({ length: 12 }, (_, i) => {
                  const an = (i / 12) * Math.PI * 2 + t * 0.4;
                  return <line key={i} x1={260 + Math.cos(an) * 150} y1={260 + Math.sin(an) * 150} x2={260 + Math.cos(an) * (210 + 14 * Math.sin(t * 4 + i))} y2={260 + Math.sin(an) * (210 + 14 * Math.sin(t * 4 + i))} stroke={C.bananaDark} strokeWidth={14} strokeLinecap="round" />;
                })}
                <circle cx={260} cy={260} r={130} fill={C.banana} stroke={C.forest} strokeWidth={8} />
              </svg>
            </div>
            <div style={abs(620, 40, { width: 1100 })}><Big size={104}><Mk p={ramp(t, c.photic, c.photic + 1)}>Photic sneeze</Mk>: bright light</Big></div>
            <Facts x={620} y={250} w={1100} items={[
              { t: c.some, text: "Some people sneeze when they step into bright light", bg: C.forest },
              { t: c.says, text: "Inherited — autosomal dominant", bg: C.matcha },
              { t: tw("relatively", c.says), text: "Relatively common", bg: C.red },
              { t: c.how, text: "Mechanism: still incompletely understood", bg: "#1B6BFF" },
            ]} />
          </>
        )}
      </L>
      <L a={c.miss} b={chE(2) + 0.3}>
        {(t, a) => (
          <>
            <div style={abs(40, 60, { width: 1700 })}><Big size={96}>Look at the trigger list. What's <Mk p={ramp(t, a + 0.5, a + 1.5)}>missing?</Mk></Big></div>
            <div style={abs(40, 330, { width: 1700 })}>
              {["Dust", "Allergens", "Histamine", "Capsaicin", "Viruses", "Bright light"].map((x, i) => (
                <Chip key={x} t={t} t0={a + 1 + i * 0.25} bg={C.card} size={44}>{x}</Chip>
              ))}
              <Chip t={t} t0={a + 3.0} bg={C.red} color={C.paper} size={52}>A decision ✗</Chip>
            </div>
            <div style={abs(40, 540, pop(t, c.noth))}><Card bg={C.forest} size={86}>Nothing here <span style={{ color: C.banana }}>needs you</span></Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 3. THE BRAINSTEM REFLEX ===================== */
export const SReflex: React.FC = () => {
  const c = {
    five: ts("A receptor. A sensory"), recv: ts("In a sneeze, the receptors"), sens: ts("The sensory neuron is"), exam: ts("Exam trick for"), aff: ts("Afferent means"), sig: ts("The signal reaches"), first: ts("The first is the sneeze"), second: ts("The second is the caudal"),
    glu: ts("A chemical transmitter"), then: ts("Then the sneeze evoking"), grp: ts("That group drives"), cmd: ts("So the command center"), prog: ts("It runs a ready made"),
  };
  return (
    <Stage a={chS(3)} b={chE(3) - 0.1}>
      <L a={chS(3)} b={c.recv}>
        {(t, a) => {
          const n = (w: string) => ramp(t, tw(w, c.five), tw(w, c.five) + 0.01) + 0;
          const cnt = [tw("receptor", c.five), tw("sensory", c.five), tw("control", c.five), tw("motor", c.five), tw("effector", c.five)].filter((x) => t >= x - 0.05).length;
          return (
            <>
              <div style={abs(40, 30, { width: 1700 })}><Big size={92}>Every reflex = <Mk p={ramp(t, a + 0.4, a + 1.3)}>the same 5 parts</Mk></Big></div>
              <div style={abs(30, 260)}>
                <ArcChain names={["Receptor", "Sensory|neuron", "Control|center", "Motor|neuron", "Effector"]} subs={["detects", "carries in", "decides", "carries out", "responds"]} n={cnt} pulse={cnt >= 5 ? ramp(t, tw("effector", c.five) + 0.5, tw("effector", c.five) + 3) : -1} />
              </div>
              <div style={abs(40, 640, pop(t, tw("effector", c.five)))}><Card bg={C.matcha} size={42}>Effector = the muscle or gland that responds</Card></div>
            </>
          );
        }}
      </L>
      <L a={c.recv} b={c.exam}>
        {(t, a) => {
          const hot = t < c.sens ? 0 : t < c.exam - 1 ? 1 : -1;
          return (
            <>
              <div style={abs(40, 30, { width: 1700 })}><Big size={92}>The same 5 parts, <Mk p={ramp(t, a + 0.4, a + 1.3)}>in a sneeze</Mk></Big></div>
              <div style={abs(30, 260)}>
                <ArcChain names={["Nasal nerve|endings", "Trigeminal|nerve (V)", "Medulla", "Motor|neurons", "Muscles|+ soft palate"]} subs={["detects", "carries in", "decides", "carries out", "responds"]} n={5} hot={hot} pulse={ramp(t, c.sens + 1.5, c.exam - 0.2)} />
              </div>
            </>
          );
        }}
      </L>
      <L a={c.exam} b={c.sig}>
        {(t, a) => {
          const k1 = ramp(t, a + 0.3, a + 1), k2 = ramp(t, c.aff, c.aff + 0.5);
          const q = (t * 1.2) % 1;
          return (
            <>
              <div style={abs(40, 30, { width: 1700 })}><Big size={92}>Direction trick: <Mk p={ramp(t, a + 0.4, a + 1.3)}>A arrives, E exits</Mk></Big></div>
              <svg width={1700} height={560} viewBox="0 0 1700 560" style={abs(40, 190)}>
                <circle cx={850} cy={280} r={130} fill={C.forest} />
                <text x={850} y={266} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.paper}>Control</text>
                <text x={850} y={316} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.paper}>center</text>
                <path d="M 90 280 L 700 280 m -34 -26 l 34 26 l -34 26" fill="none" stroke={C.matcha} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={k1} />
                <circle cx={90 + q * 610} cy={280} r={16} fill={C.banana} stroke={C.forest} strokeWidth={4} opacity={k1} />
                <text x={400} y={220} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill={C.matcha} opacity={k1}>AFFERENT ARRIVES</text>
                <path d="M 1000 280 L 1610 280 m -34 -26 l 34 26 l -34 26" fill="none" stroke={C.red} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={k2} />
                <circle cx={1000 + q * 610} cy={280} r={16} fill={C.banana} stroke={C.forest} strokeWidth={4} opacity={k2} />
                <text x={1300} y={220} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill={C.red} opacity={k2}>EFFERENT EXITS</text>
                <text x={400} y={380} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.matchaDark} opacity={k1}>toward the center</text>
                <text x={1300} y={380} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.redDark} opacity={k2}>away from it</text>
                <text x={400} y={470} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.forest} opacity={k1}>Trigeminal nerve</text>
              </svg>
            </>
          );
        }}
      </L>
      <L a={c.sig} b={c.glu}>
        {(t, a) => (
          <>
            <div style={abs(300, 10)}>
              <Brainstem w={640} flow={ramp(t, a, a + 2) * 0.5} k={{ med: ramp(t, a + 0.1, a + 0.5), in: ramp(t, a + 0.2, a + 0.7), sez: ramp(t, c.first, c.first + 0.5), cvrg: ramp(t, c.second, c.second + 0.5) }} sez={ramp(t, c.first, c.first + 0.5)} cvrg={ramp(t, c.second, c.second + 0.5)} />
            </div>
            <div style={abs(1180, 40, { width: 590 })}><Big size={62}>The medulla has <Mk p={ramp(t, a + 0.4, a + 1.4)}>two key spots</Mk></Big></div>
            <Facts x={1180} y={250} w={590} items={[
              { t: c.first, text: "Sneeze-evoking zone — dorsal (back) side", bg: C.matcha },
              { t: c.second, text: "Caudal ventral respiratory group — ventral (front) side", bg: C.red },
            ]} />
          </>
        )}
      </L>
      <L a={c.glu} b={c.grp}>
        {(t, a) => (
          <>
            <div style={abs(300, 10)}>
              <Brainstem w={640} flow={ramp(t, a, a + 4)} sez={1} cvrg={ramp(t, c.then, c.then + 1)} k={{ sez: 1, cvrg: 1 }} />
            </div>
            <div style={abs(1180, 40, { width: 590 })}><Big size={62}><Mk p={ramp(t, a + 0.4, a + 1.4)}>Glutamate</Mk> relays the signal</Big></div>
            <Facts x={1180} y={250} w={590} items={[
              { t: a + 0.3, text: "Inside the trigeminal nucleus", bg: C.forest },
              { t: c.then, text: "Sneeze-evoking zone → caudal ventral respiratory group", bg: C.matcha },
            ]} />
          </>
        )}
      </L>
      <L a={c.grp} b={chE(3) + 0.3}>
        {(t, a) => (
          <>
            <div style={abs(300, 10)}>
              <Brainstem w={640} flow={1} sez={1} cvrg={1} out={ramp(t, a + 0.5, a + 2)} />
            </div>
            <div style={abs(1180, 40, { width: 590 })}><Big size={58}>cVRG drives the <Mk p={ramp(t, a + 0.4, a + 1.4)}>breathing muscles</Mk> + soft palate</Big></div>
            <div style={abs(1180, 400, pop(t, c.cmd))}><Card bg={C.matcha} size={46}>Command center: <span style={{ color: C.banana }}>medulla</span></Card></div>
            <div style={abs(1180, 530, pop(t, c.prog))}><Card bg={C.red} size={46}>A ready-made program. A tickle is the key.</Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 4. ONE SNEEZE, STEP BY STEP ===================== */
export const SSteps: React.FC = () => {
  const c = {
    p1: ts("Phase one is"), dia: ts("Your diaphragm and"), flat: ts("The diaphragm flattens"), p2: ts("Phase two is"), soft: ts("Your soft palate contracts"), what: ts("The soft palate is a muscular"), load: ts("Everything is loaded"),
    p3: ts("Phase three is"), glo: ts("The glottis opens"), def: ts("The glottis is your vocal"), air: ts("Air is expelled"), cite: ts("The same review cites"), trav: ts("They can travel"), why: ts("That's why covering"), one: ts("So one sneeze is"), three: ts("Three phases, run"),
  };
  const gp = (t: number) => (t < c.p1 ? 0 : t < c.p2 ? 0.33 * ramp(t, c.p1, c.p2 - 0.5) : t < c.p3 ? 0.33 + 0.22 * ramp(t, c.p2, c.p3 - 0.5) : 0.55 + 0.45 * ramp(t, c.p3 + 0.5, c.air + 4.5));
  return (
    <Stage a={chS(4)} b={chE(4) - 0.1}>
      <L a={chS(4)} b={c.p1}>
        {(t, a) => (
          <>
            <div style={abs(40, 30, { width: 1700 })}><Big size={110}>One sneeze, <Mk p={ramp(t, a + 0.4, a + 1.3)}>3 phases</Mk></Big></div>
            <div style={abs(40, 320)}>
              <Chip t={t} t0={a + 1.0} bg={"#1B6BFF"} color={C.paper} size={64}>1 · Inhale</Chip>
              <Chip t={t} t0={a + 1.6} bg={"#F2A81D"} color={C.forest} size={64}>2 · Compress</Chip>
              <Chip t={t} t0={a + 2.2} bg={C.red} color={C.paper} size={64}>3 · Explode</Chip>
            </div>
          </>
        )}
      </L>
      <L a={c.p1} b={c.p2}>
        {(t, a) => {
          const br = ramp(t, c.dia, c.dia + 2.5);
          return (
            <>
              <div style={abs(300, 20)}><Torso w={520} br={br} nerve={ramp(t, c.flat, c.flat + 1.5)} k={{ ic: ramp(t, c.dia, c.dia + 0.3), dia: ramp(t, c.dia + 0.5, c.dia + 1), ph: ramp(t, c.flat, c.flat + 0.5) }} /></div>
              <div style={abs(860, 30)}><AirGraph w={900} p={gp(t)} /></div>
              <div style={abs(860, 470, pop(t, a + 0.3))}><Card bg={"#1B6BFF"} size={46}>Phase 1 · diaphragm + intercostals contract</Card></div>
            </>
          );
        }}
      </L>
      <L a={c.p2} b={c.p3}>
        {(t, a) => (
          <>
            <div style={abs(10, 10)}><Head w={620} palate={ramp(t, c.soft, c.soft + 1.2)} glow="palate" lab={{ palate: ramp(t, c.soft, c.soft + 0.5), uvula: ramp(t, c.soft + 0.8, c.soft + 1.3), nasopharynx: ramp(t, tw("nasopharynx", c.soft), tw("nasopharynx", c.soft) + 0.5) }} /></div>
            <div style={abs(700, 30)}><AirGraph w={1040} p={gp(t)} /></div>
            <div style={abs(700, 520, pop(t, a + 0.3))}><Card bg={"#F2A81D"} color={C.forest} size={46}>Phase 2 · palate rises, uvula drops, nasopharynx sealed</Card></div>
          </>
        )}
      </L>
      <L a={c.p3} b={c.air}>
        {(t, a) => (
          <>
            <div style={abs(10, 10)}><Head w={620} palate={1} glot={ramp(t, c.glo, c.glo + 0.4)} glow="larynx" lab={{ glottis: ramp(t, c.glo, c.glo + 0.5), larynx: ramp(t, c.def, c.def + 0.5) * 0 }} /></div>
            <div style={abs(700, 30)}><AirGraph w={1040} p={gp(t)} /></div>
            <div style={abs(700, 520, pop(t, a + 0.3))}><Card bg={C.red} size={46}>Phase 3 · the glottis opens</Card></div>
            <div style={abs(700, 630, pop(t, c.def))}><Card bg={C.matcha} size={36}>Glottis = vocal folds + the gap between them (same one as in a hiccup)</Card></div>
          </>
        )}
      </L>
      <L a={c.air} b={c.cite}>
        {(t, a) => {
          const s = cyc(t, a + 0.3, 3.2);
          return (
            <>
              <div style={abs(10, 10)}><Head w={620} palate={1} blast={ramp(s, 0, 1.4) * (1 - ramp(s, 1.4, 2.6))} /></div>
              <div style={abs(700, 30)}><AirGraph w={1040} p={gp(t)} /></div>
              <div style={abs(720, 520)}><SpeedDial w={480} v={ramp(t, a + 0.3, a + 3.2)} /></div>
              <div style={abs(1250, 560, pop(t, a + 3.2))}><Card bg={C.red} size={46}>≈ 62 mph out of your nose</Card></div>
            </>
          );
        }}
      </L>
      <L a={c.cite} b={c.one}>
        {(t, a) => (
          <>
            <div style={abs(40, 20, { width: 1700 })}><Big size={80}>One sneeze from an <Mk p={ramp(t, a + 0.4, a + 1.4)}>infected</Mk> person</Big></div>
            <div style={abs(120, 110)}><Droplets w={1300} p={ramp(t, c.trav, c.trav + 3.5)} /></div>
            <div style={abs(80, 530, { display: "flex", gap: 24 })}>
              <Stat t={t} t0={a + 0.5} big="40,000" small="virus-laden droplets (up to)" w={520} />
              <Stat t={t} t0={c.trav} big="7–8 m" small="how far they can travel" bg={C.matcha} w={430} />
              <Stat t={t} t0={tw("ten", c.trav)} big="10 min" small="can hang in the air (up to)" bg={C.red} w={470} />
            </div>
            <div style={abs(80, 690, pop(t, c.why))}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.forest }}>That's why covering a sneeze is a public health habit, not just manners</div></div>
          </>
        )}
      </L>
      <L a={c.one} b={chE(4) + 0.3}>
        {(t, a) => (
          <>
            <div style={abs(40, 40, { width: 1700 })}><Big size={92}>A breath in, <Mk p={ramp(t, a + 0.4, a + 1.4)}>a seal</Mk>, a blast out</Big></div>
            <div style={abs(40, 250, { display: "flex", gap: 30 })}>
              <Stat t={t} t0={a + 0.5} big="1" small="Inhale · diaphragm + intercostals" bg={"#1B6BFF"} w={540} />
              <Stat t={t} t0={a + 1.2} big="2" small="Compress · soft palate seals nasopharynx" bg={"#B07A12"} w={560} />
              <Stat t={t} t0={a + 1.9} big="3" small="Explode · glottis opens, air out" bg={C.red} w={560} />
            </div>
            <div style={abs(40, 560, pop(t, c.three))}><Card bg={C.forest} size={64}>Three phases, run by <span style={{ color: C.banana }}>one patch of medulla</span></Card></div>
          </>
        )}
      </L>
    </Stage>
  );
};

/* ===================== 5. DO YOUR EYES POP OUT? ===================== */
export const SEyes: React.FC = () => {
  const c = {
    q: ts("Now, the question"), keep: ts("If you keep your eyes"), no: ts("No."), six: ts("Six muscles hold"), four: ts("Four are rectus"), press: ts("Pressure seems"), why: ts("So why do they close"), invol: ts("Because closing"), part: ts("It's part of the sneeze"), orb: ts("The muscle that shuts"),
    mn: ts("Now the mnemonic"), lat: ts("The lateral rectus"), sup: ts("The superior oblique"), all: ts("All the others"), rec: ts("L R six. S O four"),
  };
  return (
    <Stage a={chS(5)} b={chE(5) - 0.1}>
      <L a={chS(5)} b={c.no}>
        {(t, a) => (
          <>
            <div style={abs(40, 40)}><EyeMuscles w={720} q /></div>
            <div style={abs(820, 60, { width: 900 })}><Big size={104}>Eyes open = <Mk p={ramp(t, a + 0.4, a + 1.3)}>eyes pop out?</Mk></Big></div>
            <div style={abs(820, 430, pop(t, c.keep))}><Card bg={C.red} size={56}>The question everybody asks</Card></div>
          </>
        )}
      </L>
      <L a={c.no} b={c.press}>
        {(t, a) => (
          <>
            <div style={abs(40, 30)}>
              <EyeMuscles w={760} show={["sr", "ir", "mr", "lr"]} k={{ sr: ramp(t, tw("superior", c.four), tw("superior", c.four) + 0.3), ir: ramp(t, tw("inferior", c.four), tw("inferior", c.four) + 0.3), mr: ramp(t, tw("medial", c.four), tw("medial", c.four) + 0.3), lr: ramp(t, tw("lateral", c.four), tw("lateral", c.four) + 0.3), so: ramp(t, tw("oblique", c.four) + 0.0, tw("oblique", c.four) + 0.3), io: ramp(t, tw("inferior", tw("oblique", c.four) + 0.3), tw("inferior", tw("oblique", c.four) + 0.3) + 0.3) }} />
            </div>
            <div style={abs(860, 60, { width: 880 })}><Big size={150}>NO.</Big></div>
            <Facts x={860} y={260} w={880} items={[
              { t: c.six, text: "muscles hold each eyeball in its socket", big: "6", bg: C.forest },
              { t: c.six + 2.2, text: "Eye popping out = almost impossible", bg: C.matcha },
              { t: c.four, text: "4 rectus (superior, inferior, medial, lateral) + 2 oblique (superior, inferior)", bg: C.red },
            ]} />
          </>
        )}
      </L>
      <L a={c.press} b={c.why}>
        {(t, a) => {
          const f = ramp(t, a + 0.5, a + 2.5);
          return (
            <>
              <div style={abs(40, 30, { width: 1700 })}><Big size={88}>Pressure builds in the face — <Mk p={ramp(t, a + 0.4, a + 1.4)}>not in the eyes</Mk></Big></div>
              <svg width={1700} height={520} viewBox="0 0 1700 520" style={abs(40, 190)}>
                <text x={420} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={C.forest}>Pressure in the face</text>
                <rect x={220} y={100} width={400} height={340} rx={30} fill={C.card} stroke={C.forest} strokeWidth={5} />
                <rect x={240} y={440 - 300 * f} width={360} height={300 * f} rx={18} fill={C.red} />
                <text x={420} y={490} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.red}>↑ feels like it builds</text>
                <text x={1240} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={C.forest}>Pressure in the eyes</text>
                <rect x={1040} y={100} width={400} height={340} rx={30} fill={C.card} stroke={C.forest} strokeWidth={5} />
                <rect x={1060} y={440 - 30} width={360} height={30} rx={14} fill={C.matcha} />
                <text x={1240} y={490} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.matcha}>not increased</text>
                <text x={830} y={290} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={C.forest}>≠</text>
              </svg>
            </>
          );
        }}
      </L>
      <L a={c.why} b={c.mn}>
        {(t, a) => (
          <>
            <div style={abs(20, 10)}><Head w={640} eyeShow eye={ramp(t, c.invol, c.invol + 0.6)} lab={{ eye: ramp(t, a + 0.3, a + 0.8) }} /></div>
            <div style={abs(720, 40, { width: 1000 })}><Big size={92}>Closing the eyes is an <Mk p={ramp(t, c.invol, c.invol + 1)}>involuntary reflex</Mk></Big></div>
            <div style={abs(720, 330, pop(t, c.part))}><Card bg={C.matcha} size={46}>Part of the sneeze message your brain sends out</Card></div>
            <div style={abs(720, 490, pop(t, c.orb))}><Card bg={C.forest} size={42}>Eyelid muscle: <span style={{ color: C.banana }}>orbicularis oculi</span> · nerve: <span style={{ color: C.banana }}>facial (CN VII)</span></Card></div>
          </>
        )}
      </L>
      <L a={c.mn} b={chE(5) + 0.3}>
        {(t, a) => {
          const hl: ("lr" | "so" | "sr" | "ir" | "mr" | "io")[] = t < c.lat ? [] : t < c.sup ? ["lr"] : t < c.all ? ["so"] : ["sr", "ir", "mr", "io"];
          const rows = [
            { t0: c.lat, a: "LR", n: "6", d: "Lateral rectus", cn: "abducens (VI)", bg: C.red },
            { t0: c.sup, a: "SO", n: "4", d: "Superior oblique", cn: "trochlear (IV)", bg: "#B07A12" },
            { t0: c.all, a: "AO", n: "3", d: "All the others", cn: "oculomotor (III)", bg: C.matcha },
          ];
          return (
            <>
              <div style={abs(30, 30)}><EyeMuscles w={720} show={["sr", "ir", "mr", "lr", "so", "io"]} hl={hl} /></div>
              <div style={abs(780, 20, { width: 960 })}><Big size={74}>Eye muscles: <Mk p={ramp(t, a + 0.3, a + 1.2)}>LR6 SO4 AO3</Mk></Big></div>
              <div style={abs(780, 190, { width: 980 })}>
                {rows.map((r) => (
                  <div key={r.a} style={{ ...pop(t, r.t0), display: "flex", alignItems: "center", gap: 22, marginBottom: 22 }}>
                    <div style={{ width: 330, background: r.bg, color: C.paper, borderRadius: 30, padding: "8px 24px", fontFamily: FONT, fontWeight: 800, fontSize: 92, lineHeight: 1.1, border: `5px solid ${C.forest}` }}>
                      {r.a}<span style={{ color: C.banana }}>{r.n}</span>
                    </div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.forest, lineHeight: 1.15 }}>
                      {r.d}
                      <div style={{ color: C.matchaDark, fontSize: 36 }}>cranial nerve {r.cn}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          );
        }}
      </L>
    </Stage>
  );
};

/* ===================== 6. EXAM CHEAT SHEET ===================== */
export const SCheat: React.FC = () => {
  const c = { n2: ts("Number two."), n3: ts("Number three."), five: ts("And here are five"), m1: ts("One. The smell nerve"), m2: ts("Two. Your eyes"), m3: ts("Three. You decide"), m4: ts("Four. It's only"), m5: ts("Five. The nose is"), n1: ts("Number one.") };
  const Sheet: React.FC<{ t: number; n: string; big: string; lines: string[]; bg: string; a: number }> = ({ t, n, big, lines, bg, a }) => (
    <>
      <div style={abs(40, 30, pop(t, a + 0.1))}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.matcha, letterSpacing: 8 }}>EXAM CARD {n} / 3</div></div>
      <div style={abs(40, 100, { width: 1700 })}><Big size={big.length > 20 ? 104 : 128}><Mk p={ramp(t, a + 0.3, a + 1.3)}>{big}</Mk></Big></div>
      <div style={abs(40, 330, { width: 1700 })}>
        {lines.map((l, i) => (
          <div key={i} style={{ ...pop(t, a + 1.3 + i * 0.8), marginBottom: 18 }}>
            <Card bg={bg} size={50}>{l}</Card>
          </div>
        ))}
      </div>
    </>
  );
  return (
    <Stage a={chS(6)} b={chE(6) - 0.1}>
      <L a={chS(6)} b={c.n2}>{(t, a) => <Sheet t={t} a={c.n1} n="1" big="Standing Room Only" bg={C.matcha} lines={["S · superior orbital fissure → V1", "R · foramen rotundum → V2", "O · foramen ovale → V3"]} />}</L>
      <L a={c.n2} b={c.n3}>{(t, a) => <Sheet t={t} a={a} n="2" big="Afferent arrives, efferent exits" bg={C.red} lines={["Trigeminal nerve = the afferent limb of the sneeze", "Command center = the medulla (SEZ + cVRG)"]} />}</L>
      <L a={c.n3} b={c.five}>{(t, a) => <Sheet t={t} a={a} n="3" big="LR6 SO4 AO3" bg={C.forest} lines={["Lateral rectus → abducens (VI)", "Superior oblique → trochlear (IV)", "All others → oculomotor (III)"]} />}</L>
      <L a={c.five} b={chE(6) + 0.3}>
        {(t, a) => {
          const rows = [
            { t0: c.m1, x: "The smell nerve starts the sneeze", ok: "Trigeminal (V) does" },
            { t0: c.m2, x: "Your eyes can pop out", ok: "6 muscles hold them in" },
            { t0: c.m3, x: "You decide to sneeze", ok: "A reflex program in the medulla" },
            { t0: c.m4, x: "It's only your lungs", ok: "The soft palate seals too" },
            { t0: c.m5, x: "The nose is supplied by V3", ok: "V1 + V2" },
          ];
          return (
            <>
              <div style={abs(40, 10, { width: 1700 })}><Big size={80}>5 mix-ups that <Mk p={ramp(t, a + 0.4, a + 1.4)}>cost marks</Mk></Big></div>
              <div style={abs(40, 130, { width: 1720 })}>
                {rows.map((r, i) => (
                  <div key={i} style={{ ...pop(t, r.t0), display: "flex", alignItems: "center", gap: 20, marginBottom: 26 }}>
                    <div style={{ width: 62, fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.matcha }}>{i + 1}</div>
                    <div style={{ flex: 1, background: "#F7DAD5", border: `3px solid ${C.red}`, borderRadius: 24, padding: "16px 24px", fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.redDark, textDecoration: "line-through" }}>{r.x}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.forest }}>→</div>
                    <div style={{ flex: 1, background: C.matcha, borderRadius: 24, padding: "16px 24px", fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.paper }}>{r.ok}</div>
                  </div>
                ))}
              </div>
            </>
          );
        }}
      </L>
    </Stage>
  );
};

/* ===================== 7. QUIZ + OUTRO ===================== */
export const SQuiz: React.FC = () => {
  const qs = [
    { q: ts("Question one."), t: "Which cranial nerve carries the sneeze trigger from your nose to the brainstem?", ans: ts("The trigeminal nerve, cranial"), a: "Trigeminal nerve (CN V)", end: ts("Question two.") },
    { q: ts("Question two."), t: "Which part of the brainstem holds the sneeze-evoking zone and the caudal ventral respiratory group?", ans: ts("The medulla."), a: "The medulla", end: ts("Question three.") },
    { q: ts("Question three."), t: "How many muscles hold each eyeball in its socket?", ans: ts("Six."), a: "Six", end: ts("Comment your score") },
  ];
  const outro = ts("Comment your score");
  return (
    <Stage a={chS(7)} b={chE(7) - 0.1}>
      {qs.map((Q, qi) => (
        <L key={qi} a={qi === 0 ? chS(7) : Q.q - 0.2} b={Q.end - 0.1}>
          {(t) => {
            const cd = tw("three", Q.q);
            const n = t < cd ? 4 : t < tw("two", cd) ? 3 : t < tw("one", cd) ? 2 : t < Q.ans ? 1 : 0;
            const rev = ramp(t, Q.ans, Q.ans + 0.4);
            return (
              <>
                <div style={abs(40, 20)}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.matcha, letterSpacing: 8 }}>QUESTION {qi + 1} / 3</div></div>
                <div style={abs(40, 90, { width: 1250 })}><Big size={72}>{Q.t}</Big></div>
                <div style={abs(1400, 70, { opacity: rev < 0.5 ? 1 : 0 })}>
                  <div style={{ width: 300, height: 300, borderRadius: 150, background: C.forest, border: `10px solid ${C.banana}`, color: C.banana, fontFamily: FONT, fontWeight: 800, fontSize: 190, textAlign: "center", lineHeight: "280px", transform: `scale(${n === 4 ? 1 : 0.88 + 0.12 * ramp((t * 1) % 1, 0, 0.3) })` }}>
                    {n >= 4 ? "?" : n === 0 ? "" : n}
                  </div>
                </div>
                <div style={abs(40, 420, { ...pop(t, Q.ans), width: 1700 })}>
                  <Card bg={C.matcha} size={110} style={{ display: "inline-block" }}>
                    <span style={{ color: C.banana }}>✓</span> {Q.a}
                  </Card>
                </div>
                {qi === 0 && <div style={abs(1420, 0, pop(t, Q.ans + 0.3))}><TrigFace w={280} hi={-1} nasal={1} pills={false} /></div>}
                {qi === 1 && <div style={abs(1360, 0, pop(t, Q.ans + 0.3))}><Brainstem w={330} sez={1} cvrg={1} flow={1} /></div>}
                {qi === 2 && <div style={abs(1330, 0, pop(t, Q.ans + 0.3))}><EyeMuscles w={420} show={["sr", "ir", "mr", "lr", "so", "io"]} /></div>}
              </>
            );
          }}
        </L>
      ))}
      <L a={outro} b={chE(7) + 0.3}>
        {(t, a) => (
          <>
            <div style={abs(40, 30, { width: 1700 })}><Big size={90}>Comment your score: <Mk p={ramp(t, a + 0.3, a + 1.2)}>0 – 3</Mk></Big></div>
            <div style={abs(40, 230, { width: 1700 })}>
              <div style={pop(t, ts("And tell me"))}><Card bg={C.matcha} size={52} style={{ marginBottom: 22 }}>Weirdest thing that makes <span style={{ color: C.banana }}>you</span> sneeze?</Card></div>
              <div style={pop(t, ts("Grab the free PDF"))}><Card bg={C.red} size={56} style={{ marginBottom: 22 }}>Free PDF: 10 anatomy cheat sheets — link in the description</Card></div>
              <div style={pop(t, ts("Next video"))}><Card bg={C.forest} size={52}>Next: what happens when you get <span style={{ color: C.banana }}>goosebumps</span></Card></div>
            </div>
          </>
        )}
      </L>
    </Stage>
  );
};

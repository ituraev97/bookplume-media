import React from "react";
import { AbsoluteFill, Composition, Img, staticFile } from "remotion";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { C, FONT, Pill, Scene, ramp, useT } from "./kit";
import { LogoMark } from "./Illus10";
import { Big, pop } from "./Scenes67";
import { Burst, Loud } from "./Scenes93";

export type Ring = [number, number, number, number, number]; // cx, cy, rx, ry, rot (image px)
export type Item = { id: string; abbr: string; hl?: string; col: string; name: string; sub: string; tf: number; mt: number; rings: Ring[]; frame?: [number, number, number, number]; short?: string; plate?: string };
export type Cfg = {
  key: string; layout: "tall" | "wide";
  nameAll: string; hookSub: string; pill: string; headerSub: string; cardHead: string; cardSub: string; cardBadge: string; cardFont?: number;
  mn: [string, number, number][][]; // lines of [word, time, highlightIndex(-1 none)]
  mnTop: number[]; // top positions of lines
  items: Item[];
  plate: string; pw: number; ph: number; sw: number; // image px, ring stroke (image px)
  hookCrop?: [number, number]; // objectPosition % for wide hook
  chapters: { n: number; title: string; s: number }[];
  key_words: string;
  t_mn: number; t_v3: number; t_hold: number; cd: [number, number][]; t_ans: number; t_save: number; t_end: number; end_clean: number; end_trial: number;
  qa: [string, string, string]; ansBig: string; ansSub: string; ansId: string; ansFont?: number; saveLine: string; saveNote?: string;
  rule?: { t0: number; t1: number; title: string; sub: string };
  tall_note?: string;
  words: { w: string; s: number; e: number }[];
  pdf_t0: number; pdf_text: string;
  cover: { big: string; bigSize?: number; red: string; redSize: number; crop: [number, number, number]; circle: [number, number, number]; };
};

const center = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left: 0, width: 860, top, display: "flex", justifyContent: "center", ...extra });

export const Mark: React.FC<{ size: number; reversed?: boolean }> = ({ size, reversed }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    {[13, 23, 42].map((x) => (<rect key={x} x={x} y={17} width={9} height={34} rx={4.5} fill={reversed ? C.paper : C.matcha} />))}
    <rect x={31} y={13} width={9} height={38} rx={4.5} fill={C.banana} transform="rotate(16 35.5 51)" />
  </svg>
);

export function makeEp(cfg: Cfg) {
  const IT = cfg.items;
  const byId = (id: string) => IT.find((i) => i.id === id)!;
  const cur = (t: number): Item | null => { let c: Item | null = null; IT.forEach((i) => { if (t >= i.tf - 0.05) c = i; }); return c; };

  const Label: React.FC<{ it: Item; size: number; on?: boolean; fs?: number }> = ({ it, size, on = true, fs }) => {
    const f = fs ?? (it.abbr.length > 1 ? size * 0.42 : size * 0.6);
    return (
      <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: f, lineHeight: 1, letterSpacing: it.abbr.length > 1 ? 1 : 0 }}>
        {it.abbr.split("").map((ch, i) => (<span key={i} style={{ color: on && it.hl && ch === it.hl ? C.banana : undefined }}>{ch}</span>))}
      </span>
    );
  };

  const Chip: React.FC<{ it: Item; size?: number; on?: number; hot?: boolean; round?: boolean }> = ({ it, size = 70, on = 1, hot, round }) => {
    const w = it.abbr.length > 1 ? Math.round(size * 1.6) : size;
    return (
      <div style={{ width: w, height: size, flex: `0 0 ${w}px`, borderRadius: round ? size / 2 : size * 0.28, background: on > 0.5 ? it.col : "rgba(31,42,20,0.08)", border: `4px solid ${on > 0.5 ? C.forest : "rgba(31,42,20,0.25)"}`, color: on > 0.5 ? C.paper : "rgba(31,42,20,0.4)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${hot ? 1.1 : 1})`, boxShadow: hot ? `0 0 0 6px ${C.banana}` : "none", boxSizing: "border-box", lineHeight: 1, paddingBottom: 3 }}>
        <Label it={it} size={size} on={on > 0.5} />
      </div>
    );
  };

  /* plate with optional overlay of one / all items */
  const Plate: React.FC<{ w: number; h: number; it: Item | null; p?: number; all?: boolean; plain?: boolean; boxed?: boolean }> = ({ w, h, it, p = 1, all, plain, boxed = true }) => {
    const sc = w / cfg.pw;
    const list = plain ? [] : all ? IT : it ? [it] : [];
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", borderRadius: boxed ? 30 : 0, background: C.paper, boxShadow: boxed ? `0 0 0 5px ${C.line}, 0 20px 44px rgba(31,42,20,0.18)` : "none" }}>
        <Img src={staticFile(it?.plate ?? cfg.plate)} style={{ position: "absolute", left: 0, top: 0, width: w, height: w * (cfg.ph / cfg.pw) }} />
        <svg width={w} height={h} viewBox={`0 0 ${w / sc} ${h / sc}`} style={{ position: "absolute", left: 0, top: 0 }}>
          {list.map((k) => {
            const o = all ? 0.9 : p;
            const s = all ? 1 : 1.18 - 0.18 * p;
            return (
              <g key={k.id} opacity={o}>
                {k.frame && <rect x={k.frame[0] - k.frame[2] / 2} y={k.frame[1] - k.frame[3] / 2} width={k.frame[2]} height={k.frame[3]} rx={10} fill="rgba(255,214,10,0.28)" stroke={k.col} strokeWidth={cfg.sw * 0.8} />}
                {k.rings.map((r, i) => (
                  <g key={i} transform={`translate(${r[0]} ${r[1]}) rotate(${r[4]}) scale(${s})`}>
                    <ellipse rx={r[2]} ry={r[3]} fill={k.col} fillOpacity={0.16} stroke="#fff" strokeWidth={cfg.sw * 1.7} />
                    <ellipse rx={r[2]} ry={r[3]} fill="none" stroke={k.col} strokeWidth={cfg.sw} />
                  </g>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  /* 1. hook */
  const V1: React.FC = () => {
    const t = useT();
    return (
      <Scene start={-0.6} end={cfg.t_mn} push={0}>
        <div style={center(8, pop(t, -0.4, 0.25))}><Big size={118}>{cfg.nameAll}</Big></div>
        <div style={center(128, pop(t, -0.3, 0.25))}><Big size={52} color={C.red}>{cfg.hookSub}</Big></div>
        {cfg.layout === "tall" ? (
          <>
            <div style={{ position: "absolute", left: 40, top: 206, width: 300, height: 660 }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 660, overflow: "hidden", borderRadius: 30, background: C.paper, boxShadow: `0 0 0 5px ${C.line}, 0 20px 44px rgba(31,42,20,0.18)` }}>
                <Img src={staticFile(cfg.plate)} style={{ position: "absolute", left: 0, top: -30, width: 300, height: 300 * (cfg.ph / cfg.pw) }} />
              </div>
            </div>
            <div style={{ position: "absolute", left: 380, top: 206, width: 440, display: "flex", flexDirection: "column", gap: 14 }}>
              {IT.map((it, i) => (
                <div key={it.id} style={{ ...pop(t, 0.1 + i * 0.12, 0.25), height: 114, borderRadius: 26, border: `5px dashed ${C.matcha}`, background: "rgba(92,122,47,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.matcha }}>?</div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ position: "absolute", left: 50, top: 206, width: 760, height: 645 }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 645, overflow: "hidden", borderRadius: 30, background: C.paper, boxShadow: `0 0 0 5px ${C.line}, 0 20px 44px rgba(31,42,20,0.18)` }}>
              <Img src={staticFile(cfg.plate)} style={{ width: 760, height: 760 * (cfg.ph / cfg.pw), objectFit: "cover", marginTop: -(760 * (cfg.ph / cfg.pw) - 645) * ((cfg.hookCrop?.[1] ?? 50) / 100) }} />
            </div>
          </div>
        )}
        <div style={center(876, pop(t, 0.05, 0.25))}><Pill size={34} bg={C.forest}>{cfg.pill}</Pill></div>
      </Scene>
    );
  };

  /* 2. mnemonic card */
  const V2: React.FC = () => {
    const t = useT();
    const word = (w: [string, number, number], i: number) => {
      const p = ramp(t, w[1] - 0.08, w[1] + 0.12);
      const hi = w[2];
      return (
        <span key={i} style={{ opacity: 0.15 + 0.85 * p, transform: `translateY(${(1 - p) * 20}px)`, display: "inline-block" }}>
          {hi >= 0 ? <><span style={{ color: C.banana }}>{w[0].slice(0, hi + 1)}</span>{w[0].slice(hi + 1)}</> : w[0]}
        </span>
      );
    };
    const fs = cfg.cardFont ?? 70;
    return (
      <Scene start={cfg.t_mn} end={cfg.t_v3} push={0.01}>
        <div style={{ position: "absolute", left: 20, top: 30, width: 820, height: 860, borderRadius: 48, background: C.forest, ...pop(t, cfg.t_mn + 0.04, 0.25) }}>
          <div style={{ position: "absolute", left: 0, width: 820, top: 46, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: C.banana }}>{cfg.cardHead}</div>
          <div style={{ position: "absolute", left: 0, width: 820, top: 98, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 34, color: "#B9D27A", opacity: ramp(t, cfg.t_mn + 0.1, cfg.t_mn + 0.3) }}>{cfg.cardSub}</div>
          <div style={{ position: "absolute", left: 0, width: 820, top: 170, display: "flex", justifyContent: "center", gap: 10 }}>
            {IT.map((it) => {
              const p = ramp(t, it.mt - 0.08, it.mt + 0.12);
              const w = it.abbr.length > 1 ? 128 : 86;
              return (
                <div key={it.id} style={{ opacity: 0.2 + 0.8 * p, transform: `translateY(${(1 - p) * 24}px)` }}>
                  <div style={{ width: w, height: 120, borderRadius: 20, background: p > 0.5 ? it.col : "rgba(247,246,236,0.14)", border: `5px solid ${C.paper}`, display: "flex", alignItems: "center", justifyContent: "center", color: C.paper, lineHeight: 1, paddingBottom: 6, boxSizing: "border-box" }}>
                    <Label it={it} size={it.abbr.length > 1 ? 80 : 118} fs={it.abbr.length > 1 ? 42 : 70} />
                  </div>
                </div>
              );
            })}
          </div>
          {cfg.mn.map((ws, li) => (
            <div key={li} style={{ position: "absolute", left: 0, width: 820, top: cfg.mnTop[li], display: "flex", justifyContent: "center", gap: 22, fontFamily: FONT, fontWeight: 800, fontSize: fs, color: C.paper, whiteSpace: "nowrap" }}>
              {ws.map((w, i) => word(w, i))}
            </div>
          ))}
          <div style={{ position: "absolute", left: 0, width: 820, top: 700, display: "flex", justifyContent: "center", opacity: ramp(t, cfg.t_v3 - 0.7, cfg.t_v3 - 0.5) }}>
            <div style={{ background: C.banana, color: C.forest, borderRadius: 24, padding: "8px 28px 14px", fontFamily: FONT, fontWeight: 800, fontSize: 38, whiteSpace: "nowrap" }}>{cfg.cardBadge}</div>
          </div>
        </div>
      </Scene>
    );
  };

  const RuleCard: React.FC<{ top: number; w: number }> = ({ top, w }) => {
    const t = useT();
    const r = cfg.rule!;
    const a = ramp(t, r.t0, r.t0 + 0.25) * (1 - ramp(t, r.t1 - 0.2, r.t1));
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 0, width: w, top, height: 80, borderRadius: 26, background: C.banana, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: a, boxSizing: "border-box" }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.forest, lineHeight: 1.05, whiteSpace: "nowrap" }}>{r.title}</div>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 25, color: C.forest, marginTop: 2, whiteSpace: "nowrap" }}>{r.sub}</div>
      </div>
    );
  };

  /* 3. plate + chips + banner */
  const V3: React.FC = () => {
    const t = useT();
    const it = cur(t);
    const p = it ? ramp(t, it.tf - 0.05, it.tf + 0.18) : 0;
    if (cfg.layout === "tall") {
      const PH = 860, PW = Math.round(PH * (cfg.pw / cfg.ph));
      return (
        <Scene start={cfg.t_v3} end={cfg.t_hold} push={0.004}>
          <div style={{ position: "absolute", left: 14, top: 8, width: PW, height: PH }}><Plate w={PW} h={PH} it={it} p={p} /></div>
          <div style={{ position: "absolute", left: PW + 40, top: 8, width: 860 - PW - 70, display: "flex", flexDirection: "column", gap: 10 }}>
            {IT.map((k) => {
              const seen = t >= k.tf - 0.05;
              const hot = it?.id === k.id;
              return (
                <div key={k.id} style={{ height: 150, borderRadius: 26, background: hot ? C.forest : C.card, border: `4px solid ${hot ? C.banana : C.line}`, display: "flex", alignItems: "center", gap: 14, padding: "0 14px", boxSizing: "border-box", opacity: seen ? 1 : 0.4, transform: `scale(${hot ? 1.02 : 1})` }}>
                  <Chip it={k} size={84} on={seen ? 1 : 0} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 29, color: hot ? C.paper : C.forest, lineHeight: 1.05 }}>{seen ? k.name : "?"}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 21, color: hot ? "#B9D27A" : C.matcha, marginTop: 5, lineHeight: 1.1 }}>{seen ? k.sub : ""}</div>
                  </div>
                </div>
              );
            })}
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.matcha, textAlign: "center", lineHeight: 1.15, marginTop: 0 }}>{cfg.tall_note}</div>
          </div>
        </Scene>
      );
    }
    const DW = 640, DH = Math.round(DW * (cfg.ph / cfg.pw));
    return (
      <Scene start={cfg.t_v3} end={cfg.t_hold} push={0.004}>
        <div style={{ position: "absolute", left: 110, top: 0, width: DW, height: DH }}><Plate w={DW} h={DH} it={it} p={p} /></div>
        <div style={{ position: "absolute", left: 8, top: DH + 14, width: 844, display: "flex", justifyContent: "space-between" }}>
          {IT.map((k) => { const seen = t >= k.tf - 0.05; return <Chip key={k.id} it={k} size={88} on={seen ? 1 : 0} hot={it?.id === k.id} />; })}
        </div>
        {it && !(cfg.rule && t >= cfg.rule.t0 - 0.05) && (
          <div style={{ position: "absolute", left: 0, width: 860, top: DH + 112, height: 80, borderRadius: 26, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.paper, lineHeight: 1.05, whiteSpace: "nowrap" }}><span style={{ color: C.banana }}>{it.abbr}</span> · {it.name}</div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: "#B9D27A", marginTop: 2, whiteSpace: "nowrap" }}>{it.sub}</div>
          </div>
        )}
        {cfg.rule && <RuleCard top={DH + 112} w={860} />}
      </Scene>
    );
  };

  /* 4. quick test */
  const V4: React.FC = () => {
    const t = useT();
    const s0 = cfg.t_hold;
    let n: number | null = null, n0 = 0;
    cfg.cd.forEach(([s, v]) => { if (t >= s - 0.05 && t < cfg.t_ans) { n = v; n0 = s; } });
    return (
      <Scene start={s0} end={cfg.t_ans}>
        <div style={{ position: "absolute", left: 20, top: 30, width: 820, height: 860, borderRadius: 48, background: C.forest, overflow: "hidden", ...pop(t, s0 + 0.02, 0.35) }}>
          <div style={{ position: "absolute", left: 0, width: 820, top: 42, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: C.banana }}>QUICK TEST</div>
          <div style={{ position: "absolute", left: 30, width: 760, top: 120, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.12, color: C.paper, ...pop(t, s0 + 0.12) }}>
            {cfg.qa[0]}<span style={{ color: C.banana }}>{cfg.qa[1]}</span>{cfg.qa[2]}
          </div>
          <div style={{ position: "absolute", left: 0, width: 820, top: 340, display: "flex", justifyContent: "center", gap: 10, alignItems: "center", ...pop(t, s0 + 0.9, 0.25) }}>
            {IT.map((k) => <Chip key={k.id} it={k} size={IT.length > 6 ? 78 : 82} />)}
          </div>
          {n !== null ? (
            <div key={n} style={{ position: "absolute", left: 0, width: 820, top: 520, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 210, color: C.banana, lineHeight: 1, transform: `scale(${1.35 - 0.35 * ramp(t, n0 - 0.05, n0 + 0.12)})` }}>{n}</div>
          ) : (
            <div style={{ position: "absolute", left: 0, width: 820, top: 600, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#B9D27A", opacity: ramp(t, s0 + 1.8, s0 + 2.0) }}>pause · say it out loud</div>
          )}
        </div>
      </Scene>
    );
  };

  /* 5. answer */
  const V5: React.FC = () => {
    const t = useT();
    const a = byId(cfg.ansId);
    const T = cfg.t_ans;
    return (
      <Scene start={T} end={cfg.t_save} push={0.006}>
        <div style={center(34, pop(t, T + 0.02, 0.25))}><Pill size={46} bg={C.banana} color={C.forest}>✓ ANSWER</Pill></div>
        <div style={{ position: "absolute", left: 20, top: 150, width: 820, height: 700, borderRadius: 48, background: C.forest, ...pop(t, T + 0.05, 0.3) }}>
          <div style={{ position: "absolute", left: 0, width: 820, top: 50, display: "flex", justifyContent: "center", gap: 10, alignItems: "center" }}>
            {IT.map((k) => (<div key={k.id} style={{ opacity: k.id === a.id ? 1 : 0.35 }}><Chip it={k} size={IT.length > 6 ? 78 : 82} on={1} hot={k.id === a.id} /></div>))}
          </div>
          <div style={{ position: "absolute", left: 0, width: 820, top: 230, display: "flex", justifyContent: "center", opacity: ramp(t, T + 0.15, T + 0.4) }}>
            <div style={{ background: C.red, color: C.paper, borderRadius: 20, padding: "8px 24px 14px", fontFamily: FONT, fontWeight: 800, fontSize: cfg.ansFont ?? 56, textAlign: "center", lineHeight: 1.05 }}>{cfg.ansBig}</div>
          </div>
          <div style={{ position: "absolute", left: 0, width: 820, top: 420, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 36, color: "#B9D27A", opacity: ramp(t, T + 0.6, T + 0.85), lineHeight: 1.2 }} dangerouslySetInnerHTML={{ __html: cfg.ansSub }} />
        </div>
      </Scene>
    );
  };

  /* 6. save */
  const V6: React.FC = () => {
    const t = useT();
    const s0 = cfg.t_save;
    const b = ramp(t, s0 + 0.05, s0 + 0.4);
    const rh = IT.length > 6 ? 70 : 124;
    return (
      <Scene start={s0} end={cfg.t_end}>
        <div style={{ position: "absolute", left: 40, top: 14, ...pop(t, s0 + 0.05) }}>
          <svg width={100} height={126} viewBox="0 0 220 280"><path d="M30 20 Q30 6 44 6 L176 6 Q190 6 190 20 L190 270 L110 210 L30 270 Z" fill={C.banana} stroke={C.forest} strokeWidth={8} transform={`translate(0 ${(1 - b) * -40})`} /></svg>
        </div>
        <div style={{ position: "absolute", left: 160, top: 18, ...pop(t, s0 + 0.1) }}><Big size={96}>SAVE THIS</Big></div>
        <div style={{ position: "absolute", left: 162, top: 120, ...pop(t, s0 + 0.3) }}><Big size={38} color={C.matcha}>for your next anatomy exam</Big></div>
        <div style={{ position: "absolute", left: 30, top: 178, width: 800, height: 750, borderRadius: 40, background: C.card, border: `3px solid ${C.line}`, boxShadow: "0 18px 40px rgba(31,42,20,0.12)", padding: "10px 28px", boxSizing: "border-box", ...pop(t, s0 + 0.15, 0.3) }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.forest, whiteSpace: "nowrap", marginBottom: 2 }}>{cfg.saveLine}</div>
          {IT.map((k, i) => (
            <div key={k.id} style={{ display: "flex", alignItems: "center", gap: 14, height: rh, borderBottom: `2px solid ${C.line}`, opacity: ramp(t, s0 + 0.2 + i * 0.04, s0 + 0.4 + i * 0.04) }}>
              <Chip it={k} size={52} round />
              <div style={{ whiteSpace: "nowrap" }}>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.forest, lineHeight: 1.05 }}>{k.name}</div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 20, color: C.matcha, marginTop: 2 }}>{k.short ?? k.sub}</div>
              </div>
            </div>
          ))}
          {cfg.saveNote && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.matcha, marginTop: 8, whiteSpace: "nowrap" }}>{cfg.saveNote}</div>}
        </div>
      </Scene>
    );
  };

  const V7: React.FC = () => {
    const t = useT();
    const s0 = cfg.t_end;
    return (
      <Scene start={s0} end={cfg.end_clean}>
        <div style={{ position: "absolute", left: 30, top: 60, width: 800, height: 760, borderRadius: 44, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, ...pop(t, s0 + 0.02, 0.3) }}>
          <div style={{ width: 180, height: 180, borderRadius: 90, background: C.matcha, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.04 * Math.sin(t * 4)})` }}><LogoMark size={140} /></div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 80, color: C.paper }}>Book Plume</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.banana, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.15, s0 + 0.4) }}>anatomy you'll<br />actually remember</div>
          <div style={{ marginTop: 10, background: C.banana, color: C.forest, borderRadius: 50, padding: "16px 50px", fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: 2, transform: `scale(${1 + 0.04 * Math.max(0, Math.sin((t - s0) * 5))})`, opacity: ramp(t, s0 + 0.05, s0 + 0.25) }}>+ FOLLOW</div>
        </div>
      </Scene>
    );
  };

  const V7T: React.FC = () => {
    const t = useT();
    const s0 = cfg.t_end;
    return (
      <Scene start={s0} end={cfg.end_trial}>
        <div style={{ position: "absolute", left: 30, top: 60, width: 800, height: 760, borderRadius: 44, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, ...pop(t, s0 + 0.02, 0.3) }}>
          <svg width={150} height={190} viewBox="0 0 150 190" style={{ transform: `scale(${1 + 0.04 * Math.sin(t * 4)})` }}>
            <path d="M14 8 H100 L138 46 V176 Q138 184 130 184 H20 Q12 184 12 176 V16 Q12 8 20 8 Z" fill={C.paper} stroke={C.banana} strokeWidth={8} strokeLinejoin="round" />
            <path d="M100 8 V46 H138" fill={C.banana} stroke={C.banana} strokeWidth={8} strokeLinejoin="round" />
            <text x={75} y={128} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.forest}>PDF</text>
          </svg>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.paper, textAlign: "center", lineHeight: 1.08, opacity: ramp(t, s0 + 0.08, s0 + 0.3) }}>Comment <span style={{ background: C.banana, color: C.forest, borderRadius: 16, padding: "0 16px 4px" }}>PDF</span></div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.banana, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.25, s0 + 0.5) }}>I'll DM it to you free</div>
          <div style={{ marginTop: 8, background: C.matcha, color: C.paper, borderRadius: 50, padding: "14px 40px", fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.5, s0 + 0.75) }}>Follow for a new mnemonic every day</div>
        </div>
      </Scene>
    );
  };

  const PdfSticker: React.FC<{ t0: number; text: string }> = ({ t0, text }) => {
    const t = useT();
    const a = ramp(t, t0, t0 + 0.2) * (1 - ramp(t, t0 + 1.6, t0 + 1.8));
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 70, width: 860, top: 1460, display: "flex", justifyContent: "center", opacity: a, transform: `translateY(${(1 - ramp(t, t0, t0 + 0.2)) * 20}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, background: C.banana, border: `5px solid ${C.forest}`, borderRadius: 40, padding: "9px 28px 11px 20px", boxShadow: "0 8px 0 rgba(31,42,20,0.22)", fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.forest, whiteSpace: "nowrap" }}>
          <svg width={38} height={46} viewBox="0 0 150 190"><path d="M14 8 H100 L138 46 V176 Q138 184 130 184 H20 Q12 184 12 176 V16 Q12 8 20 8 Z" fill={C.paper} stroke={C.forest} strokeWidth={12} strokeLinejoin="round" /><path d="M100 8 V46 H138" fill={C.forest} /></svg>
          {text}
        </div>
      </div>
    );
  };

  /* chrome */
  const END = cfg.end_clean;
  const Header: React.FC = () => {
    const t = useT();
    let ci = 0;
    cfg.chapters.forEach((c, i) => { if (t >= c.s) ci = i; });
    const ch = cfg.chapters[ci];
    const chEnd = ci < cfg.chapters.length - 1 ? cfg.chapters[ci + 1].s : END;
    const chSwap = ramp(t, ch.s, ch.s + 0.35);
    return (
      <div style={{ position: "absolute", left: 70, top: 275, width: 860, height: 110, fontFamily: FONT }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 84, height: 84, borderRadius: 42, background: C.forest, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 0 4px ${C.paper}, 0 0 0 7px ${C.matcha}` }}><Mark size={62} reversed /></div>
        <div style={{ position: "absolute", left: 106, top: 2, fontWeight: 800, fontSize: 40, color: C.forest, letterSpacing: -0.5 }}>Book Plume</div>
        <div style={{ position: "absolute", left: 106, top: 50, fontWeight: 700, fontSize: 25, color: C.matcha }}>{cfg.headerSub}</div>
        <div style={{ position: "absolute", right: 0, top: 4, textAlign: "right", opacity: chSwap, transform: `translateY(${(1 - chSwap) * 12}px)` }}>
          <div style={{ fontWeight: 800, fontSize: 22, color: C.matcha, letterSpacing: 3 }}>CHAPTER {ch.n} / {cfg.chapters.length}</div>
          <div style={{ fontWeight: 800, fontSize: 32, color: C.forest, marginTop: 2 }}>{ch.title}</div>
        </div>
        <div style={{ position: "absolute", left: 0, top: 100, width: 860, height: 10, display: "flex", gap: 8 }}>
          {cfg.chapters.map((c, i) => {
            const p = i < ci ? 1 : i > ci ? 0 : ramp(t, c.s, chEnd);
            return (<div key={i} style={{ flex: 1, height: 10, borderRadius: 5, background: C.line, overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: "100%", background: i === ci ? C.matcha : C.matchaDark, borderRadius: 5 }} /></div>);
          })}
        </div>
      </div>
    );
  };

  const KEY = new Set(cfg.key_words.split(" "));
  const norm = (w: string) => w.toLowerCase().replace(/[.,?!:]/g, "");
  type Chunk = { words: typeof cfg.words; s: number; e: number };
  const CHUNKS: Chunk[] = (() => {
    const out: Chunk[] = [];
    let cu: typeof cfg.words = [];
    cfg.words.forEach((w, i) => {
      cu.push(w);
      const next = cfg.words[i + 1];
      const curChars = cu.reduce((a, x) => a + x.w.length + 1, 0);
      const wouldOverflow = next ? curChars + next.w.length > 25 : false;
      const punct = /[.?!]$/.test(w.w);
      const comma = /,$/.test(w.w);
      const gap = next ? next.s - w.e : 9;
      if (!next || punct || (comma && cu.length >= 2) || gap > 0.4 || cu.length >= 4 || curChars > 24 || wouldOverflow) {
        out.push({ words: cu, s: cu[0].s, e: w.e });
        cu = [];
      }
    });
    return out;
  })();
  const Subtitles: React.FC = () => {
    const t = useT();
    let idx = -1;
    CHUNKS.forEach((c, i) => { if (t >= c.s - 0.12) idx = i; });
    if (idx < 0) return null;
    const c = CHUNKS[idx];
    const next = CHUNKS[idx + 1];
    if (t > c.e + 0.9 && (!next || t < next.s - 0.12)) return null;
    const pp = ramp(t, c.s - 0.12, c.s + 0.05);
    return (
      <div style={{ position: "absolute", left: 70, width: 860, top: 406, height: 100, display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div style={{ background: C.forest, borderRadius: 26, padding: "12px 30px 16px", fontFamily: FONT, fontWeight: 800, fontSize: 50, letterSpacing: -0.5, whiteSpace: "nowrap", transform: `scale(${0.92 + 0.08 * pp})`, boxShadow: "0 8px 0 rgba(31,42,20,0.15)" }}>
          {c.words.map((w, i) => {
            const said = t >= w.s;
            const active = t >= w.s && t < w.e + 0.05;
            const k = KEY.has(norm(w.w));
            return (
              <span key={i} style={{ display: "inline-block", marginRight: i < c.words.length - 1 ? 14 : 0, color: k && said ? C.forest : C.paper, background: k && said ? C.banana : "transparent", borderRadius: 12, padding: k && said ? "0 8px 2px" : 0, opacity: said ? 1 : 0.35, transform: `translateY(${active ? -3 : 0}px)`, lineHeight: 1.1 }}>{w.w}</span>
            );
          })}
        </div>
      </div>
    );
  };

  const Dots: React.FC<{ w: number; h: number; o?: number }> = ({ w, h, o = 0 }) => (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><pattern id={`grid${w}`} width={54} height={54} patternUnits="userSpaceOnUse" patternTransform={`translate(${o} ${o * 0.5})`}><circle cx={27} cy={27} r={2.2} fill={C.matcha} opacity={0.13} /></pattern></defs>
      <rect width={w} height={h} fill={`url(#grid${w})`} />
    </svg>
  );
  const Grid: React.FC = () => { const t = useT(); return <Dots w={1080} h={1920} o={(t * 40) % 54} />; };

  const Cover: React.FC = () => {
    const [cx, cy, cs] = cfg.cover.crop; // centre x,y (fractions of plate) and visible width fraction
    const bw = 840, bh = 774;
    const iw = bw / cs, ih = iw * (cfg.ph / cfg.pw);
    return (
      <AbsoluteFill style={{ fontFamily: FONT }}>
        <Burst w={1080} h={1920} cy={0.5} rot={4} />
        <div style={{ position: "absolute", left: 60, width: 960, top: 300, display: "flex", justifyContent: "center" }}><Loud size={cfg.cover.bigSize ?? 170}>{cfg.cover.big}</Loud></div>
        <div style={{ position: "absolute", left: 60, width: 960, top: 490, display: "flex", justifyContent: "center" }}>
          <div style={{ background: "#E5251A", border: "9px solid #111", borderRadius: 22, padding: "2px 34px 14px", transform: "rotate(-2deg)", boxShadow: "0 10px 0 #111" }}><Loud size={cfg.cover.redSize}>{cfg.cover.red}</Loud></div>
        </div>
        <div style={{ position: "absolute", left: 110, top: 720, width: 860, height: 792, overflow: "hidden", borderRadius: 36, border: "10px solid #111", boxShadow: "0 0 0 6px #fff, 0 14px 0 #111", transform: "rotate(-3deg)", background: "#F7F6EC" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: bw, height: bh, overflow: "hidden", filter: "saturate(1.4)" }}>
            <Img src={staticFile(cfg.plate)} style={{ position: "absolute", width: iw, height: ih, left: bw / 2 - cx * iw, top: bh / 2 - cy * ih }} />
            <div style={{ position: "absolute", left: bw / 2 + (cfg.cover.circle[0] - cx) * iw - cfg.cover.circle[2] / 2, top: bh / 2 + (cfg.cover.circle[1] - cy) * ih - cfg.cover.circle[2] / 2, width: cfg.cover.circle[2], height: cfg.cover.circle[2], border: "16px solid #E5251A", borderRadius: "50%", boxShadow: "0 0 0 5px #fff, inset 0 0 0 5px #fff" }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 40, width: 1000, top: 1545, display: "flex", justifyContent: "center", gap: 10, alignItems: "center" }}>
          {IT.map((k) => <Chip key={k.id} it={k} size={IT.length > 6 ? 100 : 104} />)}
        </div>
      </AbsoluteFill>
    );
  };

  const Video: React.FC<{ mask?: boolean; variant?: "clean" | "reel" | "trial" }> = ({ mask, variant = "clean" }) => (
    <AbsoluteFill style={{ background: C.paper }}>
      <Grid />
      <V1 /><V2 /><V3 /><V4 /><V5 /><V6 />
      {variant === "trial" ? <V7T /> : <V7 />}
      <Header />
      <Subtitles />
      {variant !== "clean" && <PdfSticker t0={cfg.pdf_t0} text={cfg.pdf_text} />}
      {mask && (
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <rect x={0} y={0} width={1080} height={270} fill="red" opacity={0.3} />
          <rect x={940} y={700} width={140} height={1000} fill="red" opacity={0.3} />
          <rect x={0} y={1536} width={1080} height={384} fill="red" opacity={0.3} />
          <rect x={70} y={540} width={860} height={940} fill="none" stroke="blue" strokeWidth={3} />
        </svg>
      )}
    </AbsoluteFill>
  );

  const EpComposition: React.FC = () => (
    <>
      <Composition id="Main" component={Video} durationInFrames={Math.ceil(cfg.end_clean * 30)} fps={30} width={1080} height={1920} defaultProps={{ mask: false, variant: "clean" as const }} />
      <Composition id="Trial" component={Video} durationInFrames={Math.ceil(cfg.end_trial * 30)} fps={30} width={1080} height={1920} defaultProps={{ mask: false, variant: "trial" as const }} />
      <Composition id="Mask" component={Video} durationInFrames={Math.ceil(cfg.end_clean * 30)} fps={30} width={1080} height={1920} defaultProps={{ mask: true, variant: "trial" as const }} />
      <Composition id="Cover" component={Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
    </>
  );
  return { EpComposition };
}

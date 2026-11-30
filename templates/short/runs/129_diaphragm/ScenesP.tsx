import React from "react";
import { Img, staticFile } from "remotion";
import { C, FONT, Pill, Scene, ramp, useT } from "./kit";
import { LogoMark } from "./Illus10";
import { Big, pop } from "./Scenes67";
import { EP } from "./ep";
import type { EpId, Shape } from "./epTypes";

const center = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left: 0, width: 860, top, display: "flex", justifyContent: "center", ...extra });
export const IDS = EP.ids;
export const { tHold: T_HOLD, tAns: T_ANS, tSave: T_SAVE, tEnd: T_END, endClean: END_CLEAN, endTrial: END_TRIAL } = EP;
const byId = (id: string) => EP.ids.find((x) => x.id === id)!;

export const Chip: React.FC<{ e: EpId; size?: number; on?: number; hot?: boolean; round?: boolean }> = ({ e, size = 70, on = 1, hot, round }) => (
  <div style={{ width: size, height: size, flex: `0 0 ${size}px`, borderRadius: round ? size / 2 : size * 0.28, background: on > 0.5 ? e.color : "rgba(31,42,20,0.08)", border: `4px solid ${on > 0.5 ? C.forest : "rgba(31,42,20,0.25)"}`, color: on > 0.5 ? C.paper : "rgba(31,42,20,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: size * 0.6, transform: `scale(${hot ? 1.14 : 1})`, boxShadow: hot ? `0 0 0 6px ${C.banana}` : "none", boxSizing: "border-box", lineHeight: 1 }}>
    {e.letter}
  </div>
);

const cur = (t: number): EpId | null => {
  let c: EpId | null = null;
  EP.ids.forEach((e) => { if (t >= e.tf - 0.05) c = e; });
  return c;
};

const ell = (s: Shape, extra: React.SVGProps<SVGEllipseElement>) => (
  <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot ?? 0} ${s.cx} ${s.cy})`} {...extra} />
);

/* real public-domain plate + overlay layer */
export const Plate: React.FC<{ w: number; id?: EpId | null; p?: number; all?: boolean; plain?: boolean; ring?: Shape; style?: React.CSSProperties }> = ({ w, id, p = 1, all, plain, ring, style }) => {
  const h = (w * EP.plateH) / EP.plateW;
  const list = plain ? [] : all ? EP.ids : id ? [id] : [];
  return (
    <div style={{ position: "relative", width: w, height: h, ...style }}>
      <Img src={staticFile(EP.plate)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      <svg width={w} height={h} viewBox={`0 0 ${EP.plateW} ${EP.plateH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {list.map((e) => (
          <g key={e.id} opacity={all ? 0.95 : p}>
            {e.shapes.map((s, i) => ell({ ...s, rx: s.rx * (1.2 - 0.2 * (all ? 1 : p)), ry: s.ry * (1.2 - 0.2 * (all ? 1 : p)) }, { key: i, fill: e.color, fillOpacity: 0.22, stroke: "#fff", strokeWidth: EP.stroke + 10 }))}
            {e.shapes.map((s, i) => ell({ ...s, rx: s.rx * (1.2 - 0.2 * (all ? 1 : p)), ry: s.ry * (1.2 - 0.2 * (all ? 1 : p)) }, { key: `b${i}`, fill: "none", stroke: e.color, strokeWidth: EP.stroke }))}
            <circle cx={e.badge[0]} cy={e.badge[1]} r={EP.badgeR} fill={e.color} stroke={C.forest} strokeWidth={EP.stroke * 0.5} />
            <text x={e.badge[0]} y={e.badge[1] + EP.badgeR * 0.38} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={EP.badgeR * 1.2} fill={C.paper}>{e.letter}</text>
          </g>
        ))}
        {ring && ell(ring, { fill: "none", stroke: "#E5251A", strokeWidth: EP.stroke * 1.4 })}
      </svg>
    </div>
  );
};

/* 1. Hook */
export const V1: React.FC = () => {
  const t = useT();
  const side = EP.layout === "side";
  const w = EP.hookW ?? (side ? 330 : 780);
  return (
    <Scene start={-0.6} end={EP.tChap2 + 0.02} push={0}>
      <div style={center(8, pop(t, -0.4, 0.25))}><Big size={118}>{EP.nameAll}</Big></div>
      <div style={center(128, pop(t, -0.3, 0.25))}><Big size={52} color={C.red}>{EP.topicCaps}</Big></div>
      <div style={{ position: "absolute", left: (860 - w) / 2, top: 214, width: w, borderRadius: 24, overflow: "hidden", border: `5px solid ${C.forest}`, background: C.paper, ...pop(t, -0.1, 0.3) }}>
        <Plate w={w - 10} plain />
      </div>
      <div style={center(side ? (EP.hookW ? 214 + (EP.hookW * EP.plateH) / EP.plateW + 30 : 872) : 214 + (780 * EP.plateH) / EP.plateW + 40, pop(t, 0.05, 0.25))}><Pill size={34} bg={C.forest}>{EP.pill}</Pill></div>
    </Scene>
  );
};

/* 2. Mnemonic card */
export const V2: React.FC = () => {
  const t = useT();
  const s0 = EP.tChap2;
  const e0 = EP.tStart3 + 0.25;
  const word = (w: string, i: number, tm: number) => {
    const p = ramp(t, tm - 0.08, tm + 0.12);
    return (
      <span key={i} style={{ opacity: 0.15 + 0.85 * p, transform: `translateY(${(1 - p) * 20}px)`, display: "inline-block" }}>
        <span style={{ color: C.banana }}>{w.slice(0, /^\d+$/.test(w) ? w.length : 1)}</span>{w.slice(/^\d+$/.test(w) ? w.length : 1)}
      </span>
    );
  };
  const mw = EP.mnemonic.split(" ");
  const line = (idxs: number[], top: number) => (
    <div style={{ position: "absolute", left: 0, width: 820, top, display: "flex", justifyContent: "center", gap: 24, fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.paper, whiteSpace: "nowrap" }}>
      {idxs.map((i) => word(mw[i], i, EP.mw ? EP.mw[i] : EP.ids[i].mt))}
    </div>
  );
  const nL = EP.mnemLines.length;
  const top0 = nL === 3 ? 340 : nL === 4 ? 320 : 380;
  return (
    <Scene start={s0} end={e0} push={0.01}>
      <div style={{ position: "absolute", left: 20, top: 30, width: 820, height: 860, borderRadius: 48, background: C.forest, ...pop(t, s0 + 0.04, 0.25) }}>
        <div style={{ position: "absolute", left: 0, width: 820, top: 46, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: C.banana }}>{EP.cardTitle}</div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 98, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 34, color: "#B9D27A", opacity: ramp(t, s0 + 0.1, s0 + 0.3) }}>one letter per item</div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 170, display: "flex", justifyContent: "center", gap: 10 }}>
          {EP.ids.map((e) => {
            const p = ramp(t, e.mt - 0.08, e.mt + 0.12);
            return (
              <div key={e.id} style={{ opacity: 0.2 + 0.8 * p, transform: `translateY(${(1 - p) * 24}px)` }}>
                <div style={{ width: 86, height: 120, borderRadius: 20, background: p > 0.5 ? e.color : "rgba(247,246,236,0.14)", border: `5px solid ${C.paper}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.paper, lineHeight: 1, paddingBottom: 6, boxSizing: "border-box" }}>{e.letter}</div>
              </div>
            );
          })}
        </div>
        {EP.mnemLines.map((idxs, k) => line(idxs, top0 + k * 110))}
        <div style={{ position: "absolute", left: 0, width: 820, top: Math.max(700, top0 + nL * 110 + 10), display: "flex", justifyContent: "center", opacity: ramp(t, EP.ids[EP.ids.length - 1].mt + 0.4, EP.ids[EP.ids.length - 1].mt + 0.6) }}>
          <div style={{ background: C.banana, color: C.forest, borderRadius: 24, padding: "8px 28px 14px", fontFamily: FONT, fontWeight: 800, fontSize: 40, whiteSpace: "nowrap" }}>{EP.mnemCode}</div>
        </div>
      </div>
    </Scene>
  );
};

/* 3. Plate + letter list / strip + banner */
export const V3: React.FC = () => {
  const t = useT();
  const e = cur(t);
  const p = e ? ramp(t, e.tf - 0.05, e.tf + 0.18) : 0;
  const side = EP.layout === "side";
  const start = EP.tStart3 + 0.25;
  if (side) {
    const PW = EP.sideW ?? 420; const RH = EP.rowH ?? 120; const CS = EP.chipS ?? 64; const FS = CS / 64; const LX = 8 + PW + 34;
    return (
      <Scene start={start} end={T_HOLD} push={0.004}>
        <div style={{ position: "absolute", left: 8, top: 10, borderRadius: 18, overflow: "hidden", border: `5px solid ${C.forest}`, background: C.paper }}>
          <Plate w={PW} id={e} p={p} />
        </div>
        <div style={{ position: "absolute", left: LX, top: 10, width: 852 - LX }}>
          {EP.ids.map((k, i) => {
            const seen = t >= k.tf - 0.05;
            const hot = e?.id === k.id;
            return (
              <div key={k.id} style={{ height: RH, display: "flex", alignItems: "center", gap: 14, opacity: seen ? 1 : 0.28, background: hot ? "rgba(247,198,60,0.35)" : "transparent", borderRadius: 22, padding: "0 8px", boxSizing: "border-box" }}>
                <Chip e={k} size={CS} on={seen ? 1 : 0} hot={hot} />
                <div style={{ whiteSpace: "nowrap", opacity: seen ? 1 : 0 }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: (k.name.length > 18 ? 25 : 31) * FS, color: C.forest, lineHeight: 1.05 }}>{k.name}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 20 * FS, color: C.matcha, marginTop: 3 }}>{k.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Scene>
    );
  }
  const PW = EP.topW ?? 760;
  const PH = (PW * EP.plateH) / EP.plateW;
  return (
    <Scene start={start} end={T_HOLD} push={0.004}>
      <div style={{ position: "absolute", left: (860 - PW) / 2, top: 0, borderRadius: 22, overflow: "hidden", border: `5px solid ${C.forest}`, background: C.paper }}>
        <Plate w={PW - 10} id={e} p={p} />
      </div>
      <div style={{ position: "absolute", left: 50, top: PH + 20, width: 760, display: "flex", justifyContent: "space-between" }}>
        {EP.ids.map((k) => {
          const seen = t >= k.tf - 0.05;
          return <Chip key={k.id} e={k} size={94} on={seen ? 1 : 0} hot={e?.id === k.id} />;
        })}
      </div>
      {e && (
        <div style={{ position: "absolute", left: 20, width: 820, top: PH + 128, height: 92, borderRadius: 26, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 42, color: C.paper, lineHeight: 1.05, whiteSpace: "nowrap" }}><span style={{ color: C.banana }}>{e.letter}</span> · {e.name}</div>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "#B9D27A", marginTop: 2, whiteSpace: "nowrap" }}>{e.sub}</div>
        </div>
      )}
    </Scene>
  );
};

/* 4. Quick test */
export const V4: React.FC = () => {
  const t = useT();
  const s0 = T_HOLD;
  let n: number | null = null, n0 = 0;
  EP.cd.forEach(([s, v]) => { if (t >= s - 0.05 && t < T_ANS) { n = v; n0 = s; } });
  return (
    <Scene start={s0} end={T_ANS}>
      <div style={{ position: "absolute", left: 20, top: 30, width: 820, height: 860, borderRadius: 48, background: C.forest, overflow: "hidden", ...pop(t, s0 + 0.02, 0.35) }}>
        <div style={{ position: "absolute", left: 0, width: 820, top: 42, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: C.banana }}>QUICK TEST</div>
        <div style={{ position: "absolute", left: 30, width: 760, top: 120, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.12, color: C.paper, ...pop(t, s0 + 0.12) }}>
          {EP.qBefore} <span style={{ color: C.banana }}>{EP.qKey}</span> {EP.qAfter}
        </div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 340, display: "flex", justifyContent: "center", gap: 10, alignItems: "center", ...pop(t, s0 + 1.2, 0.25) }}>
          {EP.ids.map((e) => <Chip key={e.id} e={e} size={EP.ids.length > 5 ? 82 : 110} />)}
        </div>
        {n !== null ? (
          <div key={n} style={{ position: "absolute", left: 0, width: 820, top: 520, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 210, color: C.banana, lineHeight: 1, transform: `scale(${1.35 - 0.35 * ramp(t, n0 - 0.05, n0 + 0.12)})` }}>{n}</div>
        ) : (
          <div style={{ position: "absolute", left: 0, width: 820, top: 600, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#B9D27A", opacity: ramp(t, s0 + 2.0, s0 + 2.2) }}>pause · say it out loud</div>
        )}
      </div>
    </Scene>
  );
};

/* 5. Answer: real plate with the right structure lit + name */
export const V5: React.FC = () => {
  const t = useT();
  const a = byId(EP.ansId);
  const side = EP.layout === "side";
  return (
    <Scene start={T_ANS} end={T_SAVE} push={0.006}>
      <div style={center(34, pop(t, T_ANS + 0.02, 0.25))}><Pill size={46} bg={C.banana} color={C.forest}>✓ ANSWER</Pill></div>
      <div style={{ position: "absolute", left: 20, top: 150, width: 820, height: 740, borderRadius: 48, background: C.forest, ...pop(t, T_ANS + 0.05, 0.3) }}>
        <div style={{ position: "absolute", left: 0, width: 820, top: 36, display: "flex", justifyContent: "center", gap: 10, alignItems: "center" }}>
          {EP.ids.map((e) => (
            <div key={e.id} style={{ opacity: e.id === a.id ? 1 : 0.35 }}><Chip e={e} size={EP.ids.length > 5 ? 82 : 110} on={1} hot={e.id === a.id} /></div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 190, display: "flex", justifyContent: "center", opacity: ramp(t, T_ANS + 0.15, T_ANS + 0.4) }}>
          <div style={{ background: C.red, color: C.paper, borderRadius: 20, padding: "8px 24px 14px", fontFamily: FONT, fontWeight: 800, fontSize: 60, textAlign: "center", lineHeight: 1.05 }}>{EP.ansText}</div>
        </div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 340, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 38, color: "#B9D27A", opacity: ramp(t, T_ANS + 0.6, T_ANS + 0.85), lineHeight: 1.25 }}>{EP.ansSub1}<br />{EP.ansSub2}</div>
        {(() => {
          const WW = 600, WH = 290;
          const pw = EP.layout === "side" ? 420 : 560, s = pw / EP.plateW, ph = EP.plateH * s;
          const sh = a.shapes[0];
          const offX = Math.min(0, Math.max(WW - pw, WW / 2 - sh.cx * s)) + (pw < WW ? (WW - pw) / 2 : 0);
          const offY = Math.min(0, Math.max(WH - ph, WH / 2 - sh.cy * s));
          return (
            <div style={{ position: "absolute", left: 110, top: 440, width: WW, height: WH, borderRadius: 18, overflow: "hidden", border: `4px solid ${C.paper}`, background: C.paper, opacity: ramp(t, T_ANS + 0.9, T_ANS + 1.2) }}>
              <div style={{ position: "absolute", left: offX, top: offY }}><Plate w={pw} id={a} p={1} /></div>
            </div>
          );
        })()}
      </div>
    </Scene>
  );
};

/* 6. Save frame */
export const V6: React.FC = () => {
  const t = useT();
  const s0 = T_SAVE;
  const b = ramp(t, s0 + 0.05, s0 + 0.4);
  const rowH = EP.ids.length > 5 ? 78 : 104;
  const row = (e: EpId, base: number) => (
    <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 14, height: rowH, borderBottom: `2px solid ${C.line}`, opacity: ramp(t, s0 + 0.2 + base * 0.04, s0 + 0.4 + base * 0.04) }}>
      <Chip e={e} size={EP.ids.length > 5 ? 52 : 64} round />
      <div style={{ whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.forest, lineHeight: 1.05 }}>{e.name}</div>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.matcha, marginTop: 2 }}>{e.sub}</div>
      </div>
    </div>
  );
  return (
    <Scene start={s0} end={T_END}>
      <div style={{ position: "absolute", left: 40, top: 14, ...pop(t, s0 + 0.05) }}>
        <svg width={100} height={126} viewBox="0 0 220 280"><path d="M30 20 Q30 6 44 6 L176 6 Q190 6 190 20 L190 270 L110 210 L30 270 Z" fill={C.banana} stroke={C.forest} strokeWidth={8} transform={`translate(0 ${(1 - b) * -40})`} /></svg>
      </div>
      <div style={{ position: "absolute", left: 160, top: 18, ...pop(t, s0 + 0.1) }}><Big size={96}>SAVE THIS</Big></div>
      <div style={{ position: "absolute", left: 162, top: 120, ...pop(t, s0 + 0.3) }}><Big size={38} color={C.matcha}>for your next anatomy exam</Big></div>
      <div style={{ position: "absolute", left: 30, top: 178, width: 800, height: 720, borderRadius: 40, background: C.card, border: `3px solid ${C.line}`, boxShadow: "0 18px 40px rgba(31,42,20,0.12)", padding: "10px 28px", boxSizing: "border-box", ...pop(t, s0 + 0.15, 0.3) }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: EP.mnemonic.length > 45 ? 23 : 27, color: C.forest, whiteSpace: "nowrap" }}>{EP.mnemonic}</div>
        {EP.ids.map((e, i) => row(e, i))}
      </div>
    </Scene>
  );
};

/* 7. Clean end card */
export const V7: React.FC = () => {
  const t = useT();
  const s0 = T_END;
  return (
    <Scene start={s0} end={END_CLEAN}>
      <div style={{ position: "absolute", left: 30, top: 60, width: 800, height: 760, borderRadius: 44, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, ...pop(t, s0 + 0.02, 0.3) }}>
        <div style={{ width: 180, height: 180, borderRadius: 90, background: C.matcha, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.04 * Math.sin(t * 4)})` }}><LogoMark size={140} /></div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 80, color: C.paper }}>Book Plume</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.banana, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.15, s0 + 0.4) }}>anatomy you'll<br />actually remember</div>
        <div style={{ marginTop: 10, background: C.banana, color: C.forest, borderRadius: 50, padding: "16px 50px", fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: 2, transform: `scale(${1 + 0.04 * Math.max(0, Math.sin((t - s0) * 5))})`, opacity: ramp(t, s0 + 0.05, s0 + 0.25) }}>+ FOLLOW</div>
      </div>
    </Scene>
  );
};

/* 7t. PDF end card */
export const V7T: React.FC = () => {
  const t = useT();
  const s0 = T_END;
  return (
    <Scene start={s0} end={END_TRIAL}>
      <div style={{ position: "absolute", left: 30, top: 60, width: 800, height: 760, borderRadius: 44, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, ...pop(t, s0 + 0.02, 0.3) }}>
        <svg width={150} height={190} viewBox="0 0 150 190" style={{ transform: `scale(${1 + 0.04 * Math.sin(t * 4)})` }}>
          <path d="M14 8 H100 L138 46 V176 Q138 184 130 184 H20 Q12 184 12 176 V16 Q12 8 20 8 Z" fill={C.paper} stroke={C.banana} strokeWidth={8} strokeLinejoin="round" />
          <path d="M100 8 V46 H138" fill={C.banana} stroke={C.banana} strokeWidth={8} strokeLinejoin="round" />
          <text x={75} y={128} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.forest}>PDF</text>
        </svg>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.paper, textAlign: "center", lineHeight: 1.08, opacity: ramp(t, s0 + 0.08, s0 + 0.3) }}>
          Comment <span style={{ background: C.banana, color: C.forest, borderRadius: 16, padding: "0 16px 4px" }}>PDF</span>
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.banana, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.25, s0 + 0.5) }}>I'll DM it to you free</div>
        <div style={{ marginTop: 8, background: C.matcha, color: C.paper, borderRadius: 50, padding: "14px 40px", fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.5, s0 + 0.75) }}>Follow for a new mnemonic every day</div>
      </div>
    </Scene>
  );
};

export const PdfSticker: React.FC<{ t0: number; text: string }> = ({ t0, text }) => {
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

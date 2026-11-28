import React from "react";
import { C, FONT, Pill, Scene, ramp, useT } from "./kit";
import { LogoMark } from "./Illus10";
import { Big, pop } from "./Scenes67";

const center = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left: 0, width: 860, top, display: "flex", justifyContent: "center", ...extra });

/* Old Rotund Owls Spin Lazily — middle cranial fossa openings, front to back (Epomedicine mnemonic; Kenhub / TeachMeAnatomy contents) */
export type Id = "SO" | "RO" | "OV" | "SP" | "LA";
export const IDS: Id[] = ["SO", "RO", "OV", "SP", "LA"];
export const LET: Record<Id, string> = { SO: "O", RO: "R", OV: "O", SP: "S", LA: "L" };
export const WORD: Record<Id, string> = { SO: "Old", RO: "Rotund", OV: "Owls", SP: "Spin", LA: "Lazily" };
export const TF: Record<Id, number> = { SO: 5.81, RO: 8.72, OV: 10.89, SP: 12.9, LA: 15.56 };
const MT: Record<Id, number> = { SO: 3.21, RO: 3.41, OV: 3.85, SP: 4.15, LA: 4.46 };
export const COL: Record<Id, string> = { SO: "#2F6B8F", RO: "#C9483C", OV: "#8A6D12", SP: "#7B4A9A", LA: "#1F7A6D" };
export const NAME: Record<Id, string> = {
  SO: "Superior orbital fissure",
  RO: "Foramen rotundum",
  OV: "Foramen ovale",
  SP: "Foramen spinosum",
  LA: "Foramen lacerum",
};
export const SUB: Record<Id, string> = {
  SO: "nerves III, IV, V1, VI + ophthalmic veins",
  RO: "maxillary nerve (V2)",
  OV: "mandibular nerve (V3)",
  SP: "middle meningeal artery",
  LA: "cartilage-filled · greater petrosal n. enters",
};
/* schematic top view of the RIGHT middle cranial fossa (viewBox 760 x 700): front = up, midline = left. Not to scale. */
const POS: Record<Id, [number, number, number]> = {
  SO: [270, 178, 30],
  RO: [338, 292, 24],
  OV: [452, 382, 30],
  SP: [560, 458, 15],
  LA: [300, 478, 34],
};
const RING: Record<Id, number> = { SO: 98, RO: 46, OV: 56, SP: 38, LA: 58 };
const BADGE: Record<Id, [number, number]> = { SO: [400, 160], RO: [450, 285], OV: [570, 340], SP: [640, 520], LA: [176, 560] };
const T_HOLD = 19.55;
const T_ANS = 25.2;
const T_SAVE = 26.25;
export const T_END = 28.6;
export const END_CLEAN = 30.05;
export const END_TRIAL = 31.8;

export const Chip: React.FC<{ id: Id; size?: number; on?: number; hot?: boolean; round?: boolean }> = ({ id, size = 70, on = 1, hot, round }) => (
  <div style={{ width: size, height: size, flex: `0 0 ${size}px`, borderRadius: round ? size / 2 : size * 0.28, background: on > 0.5 ? COL[id] : "rgba(31,42,20,0.08)", border: `4px solid ${on > 0.5 ? C.forest : "rgba(31,42,20,0.25)"}`, color: on > 0.5 ? C.paper : "rgba(31,42,20,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: size * 0.6, transform: `scale(${hot ? 1.14 : 1})`, boxShadow: hot ? `0 0 0 6px ${C.banana}` : "none", boxSizing: "border-box", lineHeight: 1 }}>
    {LET[id]}
  </div>
);

const cur = (t: number): Id | null => {
  let c: Id | null = null;
  IDS.forEach((id) => { if (t >= TF[id] - 0.05) c = id; });
  return c;
};

/* Book Plume's own schematic of the right middle cranial fossa floor. Not to scale. */
const Struct: React.FC<{ id: Id; dim: boolean }> = ({ id, dim }) => {
  const [x, y, r] = POS[id];
  const col = COL[id];
  const o = dim ? 0.35 : 1;
  const stroke = C.forest;
  switch (id) {
    case "SO":
      return (
        <g opacity={o}>
          <ellipse cx={x} cy={y} rx={74} ry={r - 8} transform={`rotate(24 ${x} ${y})`} fill={col} stroke={stroke} strokeWidth={5} />
          <ellipse cx={x} cy={y} rx={46} ry={5} transform={`rotate(24 ${x} ${y})`} fill="#F7F6EC" opacity={0.85} />
        </g>
      );
    case "OV":
      return (
        <g opacity={o}>
          <ellipse cx={x} cy={y} rx={r + 6} ry={r - 6} transform={`rotate(-30 ${x} ${y})`} fill={col} stroke={stroke} strokeWidth={5} />
          <ellipse cx={x} cy={y} rx={14} ry={7} transform={`rotate(-30 ${x} ${y})`} fill="#F7F6EC" opacity={0.85} />
        </g>
      );
    case "LA":
      return (
        <g opacity={o}>
          <path d={`M${x - 36} ${y + 6} Q${x - 30} ${y - 30} ${x + 6} ${y - 34} Q${x + 40} ${y - 26} ${x + 34} ${y + 8} Q${x + 28} ${y + 38} ${x - 6} ${y + 36} Q${x - 38} ${y + 32} ${x - 36} ${y + 6} Z`} fill={col} stroke={stroke} strokeWidth={5} />
          <path d={`M${x - 20} ${y - 6} L${x + 20} ${y + 10} M${x - 14} ${y + 16} L${x + 18} ${y - 14}`} stroke="#F7F6EC" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
        </g>
      );
    default:
      return (
        <g opacity={o}>
          <circle cx={x} cy={y} r={r} fill={col} stroke={stroke} strokeWidth={5} />
          <circle cx={x} cy={y} r={r * 0.42} fill="#F7F6EC" opacity={0.9} />
        </g>
      );
  }
};

export const Diagram: React.FC<{ w: number; h: number; id: Id | null; p?: number; all?: boolean; plain?: boolean; focus?: Id | null }> = ({ w, h, id, p = 1, all, plain }) => {
  const dimOthers = !all && !!id;
  return (
    <div style={{ position: "absolute", width: w, height: h, left: 0, top: 0 }}>
      <svg width={w} height={h} viewBox="0 0 760 700">
        <rect x={0} y={0} width={760} height={700} rx={44} fill={C.card} stroke={C.line} strokeWidth={6} />
        {/* floor of the right middle cranial fossa, seen from above (decorative) */}
        <path d="M60 96 Q60 70 90 66 L330 66 Q430 70 560 110 Q690 150 706 270 Q716 400 686 520 Q664 612 560 632 L170 640 Q76 636 70 560 Z" fill="#EFE3C4" stroke={C.forest} strokeWidth={6} />
        <path d="M70 110 Q150 96 214 150 L214 206 Q130 214 70 190 Z" fill="#E3D3A5" stroke="#B9A67A" strokeWidth={4} />
        <ellipse cx={104} cy={330} rx={30} ry={56} fill="#FBF4DF" stroke="#B9A67A" strokeWidth={4} strokeDasharray="10 8" />
        <text x={112} y={412} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill={C.matcha}>midline</text>
        <text x={380} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.forest} opacity={0.8} letterSpacing={4}>FRONT</text>
        <text x={400} y={676} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.forest} opacity={0.8} letterSpacing={4}>BACK</text>
        <text x={700} y={96} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.matcha}>lateral</text>
        {IDS.map((k) => <Struct key={k} id={k} dim={dimOthers && id !== k && !plain} />)}
        {(all ? IDS : id ? [id] : []).map((k) => {
          const [x, y] = POS[k];
          const rr = RING[k] * (1.25 - 0.25 * p);
          return <circle key={k} cx={x} cy={y} r={rr} fill="none" stroke={COL[k]} strokeWidth={9} opacity={all ? 0.9 : p} />;
        })}
        {(all ? IDS : id ? [id] : []).map((k) => {
          const [bx, by] = BADGE[k];
          return (
            <g key={`b${k}`} opacity={all ? 0.95 : p}>
              <circle cx={bx} cy={by} r={26} fill={COL[k]} stroke={C.forest} strokeWidth={4} />
              <text x={bx} y={by + 14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={C.paper}>{LET[k]}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* 1. Hook */
export const V1: React.FC = () => {
  const t = useT();
  return (
    <Scene start={-0.6} end={3.15} push={0}>
      <div style={center(8, pop(t, -0.4, 0.25))}>
        <Big size={118}>NAME ALL 5</Big>
      </div>
      <div style={center(142, pop(t, -0.3, 0.25))}>
        <Big size={50} color={C.red}>MIDDLE CRANIAL FOSSA</Big>
      </div>
      <div style={{ position: "absolute", left: 80, top: 206, width: 700, height: 645 }}>
        <Diagram w={700} h={645} id={null} plain />
      </div>
      <div style={center(876, pop(t, 0.05, 0.25))}>
        <Pill size={34} bg={C.forest}>skull openings · mnemonic</Pill>
      </div>
    </Scene>
  );
};

/* 2. Mnemonic card */
export const V2: React.FC = () => {
  const t = useT();
  const letters = (ids: Id[], top: number) => (
    <div style={{ position: "absolute", left: 0, width: 820, top, display: "flex", justifyContent: "center", gap: 18 }}>
      {ids.map((id) => {
        const p = ramp(t, MT[id] - 0.08, MT[id] + 0.12);
        return (
          <div key={id} style={{ opacity: 0.2 + 0.8 * p, transform: `translateY(${(1 - p) * 24}px)`, width: 130, textAlign: "center" }}>
            <div style={{ width: 130, height: 170, borderRadius: 26, background: p > 0.5 ? COL[id] : "rgba(247,246,236,0.14)", border: `5px solid ${C.paper}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 110, color: C.paper, lineHeight: 1, paddingBottom: 8, boxSizing: "border-box" }}>{LET[id]}</div>
            <div style={{ marginTop: 14, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.banana, whiteSpace: "nowrap" }}>{WORD[id]}</div>
          </div>
        );
      })}
    </div>
  );
  return (
    <Scene start={3.15} end={5.74} push={0.01}>
      <div style={{ position: "absolute", left: 20, top: 30, width: 820, height: 860, borderRadius: 48, background: C.forest, ...pop(t, 3.18, 0.25) }}>
        <div style={{ position: "absolute", left: 0, width: 820, top: 46, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: C.banana }}>MIDDLE CRANIAL FOSSA · 5 OPENINGS</div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 98, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 34, color: "#B9D27A", opacity: ramp(t, 3.25, 3.45) }}>one letter per opening</div>
        {letters(IDS, 250)}
        <div style={{ position: "absolute", left: 0, width: 820, top: 560, display: "flex", justifyContent: "center", opacity: ramp(t, 4.9, 5.1) }}>
          <div style={{ background: C.banana, color: C.forest, borderRadius: 24, padding: "8px 28px 14px", fontFamily: FONT, fontWeight: 800, fontSize: 56, whiteSpace: "nowrap", letterSpacing: 4 }}>FRONT → BACK</div>
        </div>
      </div>
    </Scene>
  );
};

/* 3. Diagram + letter strip + banner */
export const V3: React.FC = () => {
  const t = useT();
  const id = cur(t);
  const p = id ? ramp(t, TF[id] - 0.05, TF[id] + 0.18) : 0;
  const DW = 740, DH = Math.round((740 * 700) / 760);
  return (
    <Scene start={5.74} end={T_HOLD} push={0.004}>
      <div style={{ position: "absolute", left: 60, top: 0, width: DW, height: DH }}>
        <Diagram w={DW} h={DH} id={id} p={p} />
      </div>
      <div style={{ position: "absolute", left: 8, top: DH + 14, width: 844, display: "flex", justifyContent: "space-between" }}>
        {IDS.map((k) => {
          const seen = t >= TF[k] - 0.05;
          return <Chip key={k} id={k} size={88} on={seen ? 1 : 0} hot={id === k} />;
        })}
      </div>
      {id && (
        <div style={{ position: "absolute", left: 0, width: 860, top: DH + 112, height: 80, borderRadius: 26, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.paper, lineHeight: 1.05, whiteSpace: "nowrap" }}><span style={{ color: C.banana }}>{LET[id]}</span> · {NAME[id]}</div>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: "#B9D27A", marginTop: 2, whiteSpace: "nowrap" }}>{SUB[id]}</div>
        </div>
      )}
    </Scene>
  );
};

/* 4. Quick test */
export const V4: React.FC = () => {
  const t = useT();
  const s0 = T_HOLD;
  const cd: [number, number][] = [[23.3, 3], [23.94, 2], [24.58, 1]];
  let n: number | null = null, n0 = 0;
  cd.forEach(([s, v]) => { if (t >= s - 0.05 && t < T_ANS) { n = v; n0 = s; } });
  return (
    <Scene start={s0} end={T_ANS}>
      <div style={{ position: "absolute", left: 20, top: 30, width: 820, height: 860, borderRadius: 48, background: C.forest, overflow: "hidden", ...pop(t, s0 + 0.02, 0.35) }}>
        <div style={{ position: "absolute", left: 0, width: 820, top: 42, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: C.banana }}>QUICK TEST</div>
        <div style={{ position: "absolute", left: 30, width: 760, top: 120, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 48, lineHeight: 1.15, color: C.paper, ...pop(t, s0 + 0.12) }}>
          Which opening carries the<br /><span style={{ color: C.banana }}>MIDDLE MENINGEAL ARTERY</span>?
        </div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 340, display: "flex", justifyContent: "center", gap: 10, alignItems: "center", ...pop(t, s0 + 1.2, 0.25) }}>
          {IDS.map((id) => <Chip key={id} id={id} size={82} />)}
        </div>
        {n !== null ? (
          <div key={n} style={{ position: "absolute", left: 0, width: 820, top: 520, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 210, color: C.banana, lineHeight: 1, transform: `scale(${1.35 - 0.35 * ramp(t, n0 - 0.05, n0 + 0.12)})` }}>{n}</div>
        ) : (
          <div style={{ position: "absolute", left: 0, width: 820, top: 600, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#B9D27A", opacity: ramp(t, 23.0, 23.15) }}>pause · say it out loud</div>
        )}
      </div>
    </Scene>
  );
};

/* 5. Answer */
export const V5: React.FC = () => {
  const t = useT();
  return (
    <Scene start={T_ANS} end={T_SAVE} push={0.006}>
      <div style={center(34, pop(t, T_ANS + 0.02, 0.25))}>
        <Pill size={46} bg={C.banana} color={C.forest}>✓ ANSWER</Pill>
      </div>
      <div style={{ position: "absolute", left: 20, top: 150, width: 820, height: 700, borderRadius: 48, background: C.forest, ...pop(t, T_ANS + 0.05, 0.3) }}>
        <div style={{ position: "absolute", left: 0, width: 820, top: 50, display: "flex", justifyContent: "center", gap: 10, alignItems: "center" }}>
          {IDS.map((id) => (
            <div key={id} style={{ opacity: id === "SP" ? 1 : 0.35 }}><Chip id={id} size={82} on={1} hot={id === "SP"} /></div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 230, display: "flex", justifyContent: "center", opacity: ramp(t, T_ANS + 0.15, T_ANS + 0.4) }}>
          <div style={{ background: C.red, color: C.paper, borderRadius: 20, padding: "8px 24px 14px", fontFamily: FONT, fontWeight: 800, fontSize: 52, textAlign: "center", lineHeight: 1.05 }}>FORAMEN SPINOSUM</div>
        </div>
        <div style={{ position: "absolute", left: 0, width: 820, top: 400, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 36, color: "#B9D27A", opacity: ramp(t, T_ANS + 0.6, T_ANS + 0.85), lineHeight: 1.2 }}>middle meningeal artery<br />smallest + most lateral of the five</div>
      </div>
    </Scene>
  );
};

/* 6. Save frame */
export const V6: React.FC = () => {
  const t = useT();
  const s0 = T_SAVE;
  const b = ramp(t, s0 + 0.05, s0 + 0.4);
  const row = (id: Id, base: number) => (
    <div key={id} style={{ display: "flex", alignItems: "center", gap: 14, height: 92, borderBottom: `2px solid ${C.line}`, opacity: ramp(t, s0 + 0.2 + base * 0.04, s0 + 0.4 + base * 0.04) }}>
      <Chip id={id} size={52} round />
      <div style={{ whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 29, color: C.forest, lineHeight: 1.05 }}>{NAME[id]}</div>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 21, color: C.matcha, marginTop: 2 }}>{SUB[id]}</div>
      </div>
    </div>
  );
  return (
    <Scene start={s0} end={T_END}>
      <div style={{ position: "absolute", left: 40, top: 14, ...pop(t, s0 + 0.05) }}>
        <svg width={100} height={126} viewBox="0 0 220 280">
          <path d="M30 20 Q30 6 44 6 L176 6 Q190 6 190 20 L190 270 L110 210 L30 270 Z" fill={C.banana} stroke={C.forest} strokeWidth={8} transform={`translate(0 ${(1 - b) * -40})`} />
        </svg>
      </div>
      <div style={{ position: "absolute", left: 160, top: 18, ...pop(t, s0 + 0.1) }}>
        <Big size={96}>SAVE THIS</Big>
      </div>
      <div style={{ position: "absolute", left: 162, top: 120, ...pop(t, s0 + 0.3) }}>
        <Big size={38} color={C.matcha}>for your next anatomy exam</Big>
      </div>
      <div style={{ position: "absolute", left: 30, top: 178, width: 800, height: 750, borderRadius: 40, background: C.card, border: `3px solid ${C.line}`, boxShadow: "0 18px 40px rgba(31,42,20,0.12)", padding: "10px 28px", boxSizing: "border-box", ...pop(t, s0 + 0.15, 0.3) }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 27, color: C.forest, whiteSpace: "nowrap", marginBottom: 0 }}>Old Rotund Owls Spin Lazily · front → back</div>
        {IDS.map((id, i) => row(id, i))}
      </div>
    </Scene>
  );
};

/* 7. Clean end card — no store, no product */
export const V7: React.FC = () => {
  const t = useT();
  const s0 = T_END;
  return (
    <Scene start={s0} end={END_CLEAN}>
      <div style={{ position: "absolute", left: 30, top: 60, width: 800, height: 760, borderRadius: 44, background: C.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, ...pop(t, s0 + 0.02, 0.3) }}>
        <div style={{ width: 180, height: 180, borderRadius: 90, background: C.matcha, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.04 * Math.sin(t * 4)})` }}>
          <LogoMark size={140} />
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 80, color: C.paper }}>Book Plume</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.banana, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.15, s0 + 0.4) }}>
          anatomy you'll
          <br />
          actually remember
        </div>
        <div style={{ marginTop: 10, background: C.banana, color: C.forest, borderRadius: 50, padding: "16px 50px", fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: 2, transform: `scale(${1 + 0.04 * Math.max(0, Math.sin((t - s0) * 5))})`, opacity: ramp(t, s0 + 0.05, s0 + 0.25) }}>
          + FOLLOW
        </div>
      </div>
    </Scene>
  );
};

/* 7t. Trial end card: free PDF, no store, no Study Duo */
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
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.banana, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.25, s0 + 0.5) }}>
          I'll DM it to you free
        </div>
        <div style={{ marginTop: 8, background: C.matcha, color: C.paper, borderRadius: 50, padding: "14px 40px", fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: "center", lineHeight: 1.15, opacity: ramp(t, s0 + 0.5, s0 + 0.75) }}>
          Follow for a new mnemonic every day
        </div>
      </div>
    </Scene>
  );
};

/* PDF sticker: 1.8 s, near the bottom of the lesson area, below the label band (frame coordinates) */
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

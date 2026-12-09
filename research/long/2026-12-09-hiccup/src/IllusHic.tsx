import React from "react";
import { C, FONT, ramp } from "./kit";

const S = C.forest;
const SKIN = "#F2C9B0";
const LUNG = "#F4B3A8", LUNG_D = "#E8796B";
const MUSC = "#C9483C", MUSC_L = "#E8796B";
const TEND = "#FBF3D3";
const NERVE = C.banana;
const GUT = "#E9A57A";

const bez = (p0: number[], c: number[], p1: number[], u: number) => {
  const a = 1 - u;
  return [a * a * p0[0] + 2 * a * u * c[0] + u * u * p1[0], a * a * p0[1] + 2 * a * u * c[1] + u * u * p1[1]];
};

/* ---------- 1. Torso with diaphragm (d: 0 relaxed .. 1 contracted) ---------- */
export const Torso: React.FC<{ w?: number; d?: number; nerve?: number; hot?: number; stomach?: number; showNerve?: boolean }> = ({ w = 560, d = 0, nerve = 0, hot = 0, stomach = 0, showNerve = true }) => {
  const aR = 330 + 70 * d, aL = 345 + 70 * d;
  const dome = `M62 470 Q185 ${2 * aR - 450} 300 440 Q415 ${2 * aL - 450} 538 470`;
  const lungScale = 1 + 0.06 * d;
  return (
    <svg width={w} height={(w * 740) / 600} viewBox="0 0 600 740" style={{ overflow: "visible" }}>
      <path d="M120 40 C210 14 390 14 480 40 C540 120 566 270 548 430 C538 540 530 620 510 720 L90 720 C70 620 62 540 52 430 C34 270 60 120 120 40 Z" fill={SKIN} stroke={S} strokeWidth={7} strokeLinejoin="round" />
      {/* ribs */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M300 ${110 + i * 62} C200 ${100 + i * 62} 110 ${140 + i * 62} 78 ${250 + i * 40}`} stroke={S} strokeWidth={4} fill="none" opacity={0.18} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M300 ${110 + i * 62} C400 ${100 + i * 62} 490 ${140 + i * 62} 522 ${250 + i * 40}`} stroke={S} strokeWidth={4} fill="none" opacity={0.18} />
      ))}
      {/* lungs */}
      <g transform={`translate(300 300) scale(${lungScale}) translate(-300 -300)`}>
        <path d="M290 112 C250 100 150 130 112 250 C96 330 100 420 118 500 L290 500 Z" fill={LUNG} stroke={S} strokeWidth={6} strokeLinejoin="round" />
        <path d="M310 112 C350 100 450 130 488 250 C504 330 500 420 482 500 L310 500 Z" fill={LUNG} stroke={S} strokeWidth={6} strokeLinejoin="round" />
        <path d="M290 112 L290 500 M310 112 L310 500" stroke={S} strokeWidth={0} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${200 + i * 20} ${190 + i * 70} l30 14 M${180 + i * 24} ${250 + i * 60} l36 10`} stroke={LUNG_D} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        ))}
      </g>
      {/* heart */}
      <path d="M300 250 C270 215 210 240 232 300 C250 345 292 380 322 392 C350 360 376 320 360 276 C345 236 316 232 300 250 Z" fill={MUSC} stroke={S} strokeWidth={6} strokeLinejoin="round" opacity={0.95} />
      {/* abdomen below the dome */}
      <path d={`${dome} L538 720 L62 720 Z`} fill="#F9E3D2" stroke="none" />
      <path d="M96 600 C90 520 130 500 200 505 C250 508 290 540 296 590 C290 640 220 664 150 656 C112 650 100 630 96 600 Z" fill="#B5603A" stroke={S} strokeWidth={6} transform={`translate(0 ${34 * d})`} />
      <g transform={`translate(${430} ${570 + 34 * d}) scale(${1 + 0.18 * stomach}) translate(-430 -570)`}>
        <path d="M382 520 C340 540 336 620 400 650 C450 672 506 640 504 586 C502 540 468 516 438 524 C420 528 410 520 382 520 Z" fill={GUT} stroke={S} strokeWidth={6} strokeLinejoin="round" />
      </g>
      {/* diaphragm */}
      <path d={dome} stroke={S} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d={dome} stroke={hot > 0.01 ? C.banana : MUSC_L} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={`M150 ${aR + 16} Q300 ${aR + 6 + 30} 450 ${aL + 16}`} stroke={TEND} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0} />
      {hot > 0.01 && <path d={dome} stroke={C.banana} strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.35 * hot} />}
      {/* phrenic nerves */}
      {showNerve && (
        <g fill="none" strokeLinecap="round">
          <path d={`M250 28 C226 120 206 220 168 ${aR + 10}`} pathLength={1} strokeDasharray={`${nerve} 1`} stroke={S} strokeWidth={13} />
          <path d={`M250 28 C226 120 206 220 168 ${aR + 10}`} pathLength={1} strokeDasharray={`${nerve} 1`} stroke={NERVE} strokeWidth={7} />
          <path d={`M350 28 C374 120 398 220 432 ${aL + 10}`} pathLength={1} strokeDasharray={`${nerve} 1`} stroke={S} strokeWidth={13} />
          <path d={`M350 28 C374 120 398 220 432 ${aL + 10}`} pathLength={1} strokeDasharray={`${nerve} 1`} stroke={NERVE} strokeWidth={7} />
        </g>
      )}
    </svg>
  );
};

/* ---------- 2. Larynx from above: c = 0 open glottis, 1 closed ---------- */
export const Larynx: React.FC<{ w?: number; c: number; flash?: number; labels?: boolean }> = ({ w = 520, c, flash = 0, labels = true }) => {
  const sp = 82 * (1 - c);
  const L = 300 - sp, R = 300 + sp;
  return (
    <svg width={w} height={w} viewBox="0 0 600 600" style={{ overflow: "visible" }}>
      {/* cartilage ring */}
      <path d="M300 70 C420 100 520 190 520 330 C520 470 430 540 300 540 C170 540 80 470 80 330 C80 190 180 100 300 70 Z" fill={C.card} stroke={S} strokeWidth={8} />
      <path d="M300 112 C396 138 478 212 478 330 C478 440 410 498 300 498 C190 498 122 440 122 330 C122 212 204 138 300 112 Z" fill="#F7D9D3" stroke={S} strokeWidth={5} />
      {/* airway */}
      <polygon points={`300,168 ${L},440 ${R},440`} fill="#2A1C1C" opacity={1 - 0.9 * c} />
      {/* vocal folds */}
      <path d={`M300 160 L${L} 440`} stroke={S} strokeWidth={50} strokeLinecap="round" />
      <path d={`M300 160 L${R} 440`} stroke={S} strokeWidth={50} strokeLinecap="round" />
      <path d={`M300 160 L${L} 440`} stroke="#FFF3EE" strokeWidth={38} strokeLinecap="round" />
      <path d={`M300 160 L${R} 440`} stroke="#FFF3EE" strokeWidth={38} strokeLinecap="round" />
      <circle cx={L - 4} cy={452} r={30} fill={C.banana} stroke={S} strokeWidth={6} />
      <circle cx={R + 4} cy={452} r={30} fill={C.banana} stroke={S} strokeWidth={6} />
      {flash > 0.01 && (
        <g opacity={flash}>
          <circle cx={300} cy={300} r={120 + 90 * (1 - flash)} fill="none" stroke={C.red} strokeWidth={14} />
        </g>
      )}
      {labels && <text x={300} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={S} letterSpacing={6}>FRONT</text>}
      {labels && <text x={300} y={592} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={S} letterSpacing={6}>BACK</text>}
    </svg>
  );
};

/* ---------- 3. Reflex arc schematic ---------- */
const GLYPH_STOMACH = (x: number, y: number, k = 1) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-70 -50 C-110 -20 -110 60 -40 80 C20 96 80 60 78 6 C76 -34 40 -58 6 -48 C-14 -42 -30 -54 -70 -50 Z" fill={GUT} stroke={S} strokeWidth={6} strokeLinejoin="round" />
  </g>
);
export const ReflexArc: React.FC<{ a: number; core: number; e: number; t: number }> = ({ a, core, e, t }) => {
  const lanes = [
    { n: "Vagus nerve", col: C.banana, p0: [250, 520], c: [400, 230], p1: [730, 215], off: 0 },
    { n: "Phrenic nerve", col: C.matchaLight, p0: [250, 540], c: [520, 420], p1: [730, 285], off: 0.15 },
    { n: "Sympathetic fibers", col: C.redLight, p0: [250, 560], c: [640, 640], p1: [730, 355], off: 0.3 },
  ];
  const outs = [
    { n: "Phrenic nerve → diaphragm", col: C.matchaLight, p0: [1000, 330], c: [1220, 480], p1: [1440, 540] },
    { n: "Recurrent laryngeal nerve → glottis", col: C.banana, p0: [1000, 250], c: [1220, 180], p1: [1440, 170] },
  ];
  const path = (l: { p0: number[]; c: number[]; p1: number[] }) => `M${l.p0[0]} ${l.p0[1]} Q${l.c[0]} ${l.c[1]} ${l.p1[0]} ${l.p1[1]}`;
  return (
    <svg width={1700} height={700} viewBox="0 0 1700 700" style={{ overflow: "visible" }}>
      {/* labels of the three stages */}
      <text x={250} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.matcha} letterSpacing={3}>1 · WAY IN</text>
      <text x={900} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.matcha} letterSpacing={3}>2 · PROCESSING</text>
      <text x={1450} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.matcha} letterSpacing={3}>3 · WAY OUT</text>
      {/* stomach source */}
      <g opacity={ramp(a, 0, 0.12)}>{GLYPH_STOMACH(180, 560, 1)}
        <text x={180} y={665} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={S}>irritation</text>
      </g>
      {lanes.map((l, i) => {
        const u = Math.max(0, Math.min(1, a * 1.15 - l.off * 0.4));
        const pt = bez(l.p0, l.c, l.p1, u);
        return (
          <g key={i}>
            <path d={path(l)} fill="none" stroke={S} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            <path d={path(l)} fill="none" stroke={l.col} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            {u > 0 && u < 1 && <circle cx={pt[0]} cy={pt[1]} r={14} fill={C.paper} stroke={S} strokeWidth={5} />}
            <g opacity={ramp(u, 0.7, 1)}>
              <rect x={470} y={470 - i * 62 - 20} width={i === 2 ? 300 : 230} height={46} rx={14} fill={S} opacity={0} />
            </g>
          </g>
        );
      })}
      {/* lane legend */}
      <g opacity={ramp(a, 0.55, 0.9)} fontFamily={FONT} fontWeight={800} fontSize={32}>
        {lanes.map((l, i) => (
          <g key={i} transform={`translate(380 ${590 + (i - 1) * 0 + i * 0})`} />
        ))}
      </g>
      {/* brainstem */}
      <g transform="translate(900 270)">
        <rect x={-170} y={-120} width={340} height={260} rx={44} fill={S} opacity={0.12 + 0.88 * core} stroke={S} strokeWidth={6} />
        <rect x={-170} y={-120} width={340} height={260} rx={44} fill="none" stroke={C.banana} strokeWidth={10} opacity={core} />
        <text x={0} y={-40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={core > 0.5 ? C.paper : S}>Brainstem</text>
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={core > 0.5 ? C.banana : S}>medulla · reticular</text>
        <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={core > 0.5 ? C.banana : S}>formation</text>
        <text x={0} y={104} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={core > 0.5 ? C.paper : S}>+ cord C3–C5</text>
      </g>
      {/* outputs */}
      {outs.map((o, i) => {
        const u = Math.max(0, Math.min(1, e * 1.2 - i * 0.25));
        const pt = bez(o.p0, o.c, o.p1, u);
        return (
          <g key={i}>
            <path d={path(o)} fill="none" stroke={S} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            <path d={path(o)} fill="none" stroke={o.col} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            {u > 0 && u < 1 && <circle cx={pt[0]} cy={pt[1]} r={14} fill={C.paper} stroke={S} strokeWidth={5} />}
          </g>
        );
      })}
      {/* diaphragm + larynx glyphs */}
      <g opacity={ramp(e, 0.6, 1)}>
        <path d="M1440 590 Q1540 450 1640 590" stroke={S} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M1440 590 Q1540 450 1640 590" stroke={MUSC_L} strokeWidth={24} fill="none" strokeLinecap="round" />
        <text x={1540} y={650} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={S}>diaphragm</text>
      </g>
      <g opacity={ramp(e, 0.25, 0.7)}>
        <path d="M1470 100 L1540 210 L1610 100" stroke={S} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1470 100 L1540 210 L1610 100" stroke="#FFF3EE" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={1540} y={262} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={S}>vocal cords</text>
      </g>
      <text x={0} y={0} opacity={0}>{t}</text>
    </svg>
  );
};

/* ---------- 4. Airflow graph with diaphragm / glottis strips ---------- */
export const AirGraph: React.FC<{ p: number; w?: number }> = ({ p, w = 1700 }) => {
  // x in [150,1600]; time axis 0..1
  const X = (u: number) => 150 + u * 1450;
  const base = 330;
  const pts: [number, number][] = [
    [0, 0], [0.14, 0], [0.18, 0.12], [0.24, 0.55], [0.30, 0.95], [0.36, 1.0], [0.37, 1.0], [0.385, 0], [0.55, 0], [1, 0],
  ];
  const d = pts.map((q, i) => `${i ? "L" : "M"}${X(q[0])} ${base - q[1] * 220}`).join(" ");
  const clipW = X(p) - 120;
  return (
    <svg width={w} height={(w * 640) / 1700} viewBox="0 0 1700 640" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id="agclip"><rect x={120} y={0} width={Math.max(0, clipW)} height={640} /></clipPath>
      </defs>
      <text x={20} y={90} fontFamily={FONT} fontWeight={800} fontSize={30} fill={S}>AIR INTO LUNGS</text>
      <line x1={140} y1={base} x2={1620} y2={base} stroke={S} strokeWidth={6} />
      <line x1={140} y1={base} x2={140} y2={70} stroke={S} strokeWidth={6} />
      <text x={1620} y={base + 40} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.matcha}>time →</text>
      <g clipPath="url(#agclip)">
        <path d={d} fill="none" stroke={S} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} fill="none" stroke={C.banana} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
        <path d={`${d} L${X(1)} ${base} L${X(0)} ${base} Z`} fill={C.banana} opacity={0.22} stroke="none" />
      </g>
      {/* strips */}
      <text x={20} y={450} fontFamily={FONT} fontWeight={800} fontSize={30} fill={S}>DIAPHRAGM</text>
      <rect x={X(0.14)} y={410} width={X(0.5) - X(0.14)} height={48} rx={14} fill={MUSC_L} stroke={S} strokeWidth={5} opacity={p > 0.14 ? 1 : 0} />
      <text x={X(0.14) + 16} y={444} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.paper} opacity={p > 0.2 ? 1 : 0}>jerks down</text>
      <text x={20} y={540} fontFamily={FONT} fontWeight={800} fontSize={30} fill={S}>GLOTTIS</text>
      <rect x={X(0)} y={500} width={X(0.37) - X(0)} height={48} rx={14} fill={C.matchaLight} stroke={S} strokeWidth={5} />
      <text x={X(0) + 16} y={534} fontFamily={FONT} fontWeight={800} fontSize={28} fill={S}>open</text>
      <rect x={X(0.37)} y={500} width={X(0.62) - X(0.37)} height={48} rx={14} fill={C.red} stroke={S} strokeWidth={5} opacity={p > 0.37 ? 1 : 0} />
      <text x={X(0.37) + 16} y={534} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.paper} opacity={p > 0.4 ? 1 : 0}>slams shut</text>
      {p > 0.38 && (
        <g transform={`translate(${X(0.385) + 60} 150) rotate(-6)`} opacity={ramp(p, 0.385, 0.42)}>
          <rect x={-10} y={-70} width={260} height={110} rx={26} fill={C.red} stroke={S} strokeWidth={8} />
          <text x={120} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={86} fill={C.paper}>HIC!</text>
        </g>
      )}
      {p > 0.2 && p < 0.37 && (
        <text x={X(0.2)} y={150} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.matchaDark}>air rushes in…</text>
      )}
    </svg>
  );
};

/* ---------- 5. Diaphragm from below with the three openings ---------- */
export const DiaphragmBelow: React.FC<{ w?: number; t: number; a: number; b: number; c: number }> = ({ w = 900, t, a, b, c }) => {
  const pop = (k: number) => ({ opacity: ramp(t, k, k + 0.3), transform: `scale(${0.7 + 0.3 * ramp(t, k, k + 0.3)})` });
  return (
    <svg width={w} height={(w * 700) / 1000} viewBox="0 0 1000 700" style={{ overflow: "visible" }}>
      <path d="M90 330 C90 150 260 60 500 60 C740 60 910 150 910 330 C910 520 760 640 500 640 C240 640 90 520 90 330 Z" fill={MUSC_L} stroke={S} strokeWidth={8} />
      {/* muscle fibre hints */}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${130 + i * 66} 560 Q${300 + i * 36} 400 ${500} 330`} stroke={MUSC} strokeWidth={4} fill="none" opacity={0.4} />
      ))}
      {/* central tendon */}
      <path d="M500 130 C380 120 300 170 300 260 C300 320 380 340 440 330 C440 400 520 420 560 370 C660 380 720 330 700 250 C680 170 600 120 500 130 Z" fill={TEND} stroke={S} strokeWidth={7} />
      <text x={575} y={215} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={27} fill={S} opacity={0.75}>central tendon</text>
      {/* crura */}
      <path d="M430 640 C410 560 440 470 480 440 C500 470 500 560 480 640 Z" fill={MUSC} stroke={S} strokeWidth={6} />
      <path d="M520 640 C500 560 520 480 560 450 C590 480 590 570 560 640 Z" fill={MUSC} stroke={S} strokeWidth={6} />
      <text x={410} y={600} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.paper}>R crus</text>
      <text x={600} y={600} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.paper}>L crus</text>
      {/* openings */}
      <g style={{ transformOrigin: "420px 260px", transformBox: "view-box" as any, ...pop(a) }}>
        <circle cx={420} cy={270} r={50} fill="#4F74B8" stroke={S} strokeWidth={8} />
      </g>
      <g style={pop(b)}>
        <ellipse cx={565} cy={440} rx={36} ry={32} fill={C.card} stroke={S} strokeWidth={8} />
        <ellipse cx={565} cy={440} rx={18} ry={14} fill={C.banana} stroke={S} strokeWidth={4} />
      </g>
      <g style={pop(c)}>
        <circle cx={500} cy={540} r={32} fill={C.red} stroke={S} strokeWidth={8} />
      </g>
      <text x={40} y={60} fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.matcha} letterSpacing={2}>VIEW FROM BELOW</text>
      <text x={905} y={690} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.matcha}>front ↑ · spine ↓</text>
    </svg>
  );
};

/* ---------- 6. Duration scale ---------- */
export const DurationScale: React.FC<{ t: number; a: number; b: number; c: number }> = ({ t, a, b, c }) => {
  const seg = (x: number, wd: number, col: string, ttl: string, sub: string, k: number, dark = false) => {
    const p = ramp(t, k, k + 0.5);
    return (
      <g opacity={p}>
        <rect x={x} y={150} width={wd * p} height={150} rx={30} fill={col} stroke={S} strokeWidth={8} />
        <g opacity={ramp(p, 0.7, 1)}>
          <text x={x + wd / 2} y={218} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill={dark ? S : C.paper}>{ttl}</text>
          <text x={x + wd / 2} y={272} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={dark ? S : C.paper}>{sub}</text>
        </g>
      </g>
    );
  };
  return (
    <svg width={1700} height={420} viewBox="0 0 1700 420" style={{ overflow: "visible" }}>
      {seg(40, 480, C.banana, "ACUTE", "< 48 hours", a, true)}
      {seg(560, 520, "#E8903A", "PERSISTENT", "> 2 days", b)}
      {seg(1120, 540, C.red, "INTRACTABLE", "> 1 month", c)}
      <text x={850} y={380} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.matcha}>not to scale</text>
    </svg>
  );
};

/* ---------- 7. Phrenic roots C3 C4 C5 ---------- */
export const NerveRoots: React.FC<{ w?: number; p: number }> = ({ w = 760, p }) => {
  const roots = [
    { n: "C3", x: 110, y: 90 },
    { n: "C4", x: 110, y: 200 },
    { n: "C5", x: 110, y: 310 },
  ];
  return (
    <svg width={w} height={(w * 700) / 800} viewBox="0 0 800 700" style={{ overflow: "visible" }}>
      <rect x={20} y={40} width={90} height={340} rx={30} fill={C.card} stroke={S} strokeWidth={7} />
      <text x={65} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.matcha}>NECK</text>
      {roots.map((r, i) => {
        const u = ramp(p, i * 0.12, i * 0.12 + 0.4);
        const d = `M110 ${r.y + 20} C300 ${r.y + 20} 330 230 480 230`;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={S} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            <path d={d} fill="none" stroke={NERVE} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            <g opacity={ramp(u, 0, 0.3)}>
              <circle cx={170} cy={r.y + 20} r={32} fill={C.forest} />
              <text x={170} y={r.y + 32} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.banana}>{r.n}</text>
            </g>
          </g>
        );
      })}
      {(() => {
        const u = ramp(p, 0.5, 1);
        const d = "M480 230 L480 560";
        return (
          <g>
            <path d={d} fill="none" stroke={S} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            <path d={d} fill="none" stroke={NERVE} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
            <text x={520} y={400} fontFamily={FONT} fontWeight={800} fontSize={44} fill={S} opacity={ramp(u, 0.2, 0.6)}>phrenic nerve</text>
          </g>
        );
      })()}
      <g opacity={ramp(p, 0.85, 1)}>
        <path d="M300 640 Q480 480 660 640" stroke={S} strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d="M300 640 Q480 480 660 640" stroke={MUSC_L} strokeWidth={34} fill="none" strokeLinecap="round" />
        <text x={480} y={690} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={S}>diaphragm</text>
      </g>
    </svg>
  );
};

/* ---------- 8. Recurrent laryngeal loops ---------- */
export const RLNLoops: React.FC<{ w?: number; p: number }> = ({ w = 760, p }) => {
  const uL = ramp(p, 0.1, 0.55), uR = ramp(p, 0.5, 0.95);
  const nerve = (d: string, u: number) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={S} strokeWidth={20} pathLength={1} strokeDasharray={`${u} 1`} />
      <path d={d} stroke={NERVE} strokeWidth={10} pathLength={1} strokeDasharray={`${u} 1`} />
    </g>
  );
  return (
    <svg width={w} height={(w * 700) / 800} viewBox="0 0 800 700" style={{ overflow: "visible" }}>
      <rect x={380} y={190} width={80} height={490} rx={26} fill="#DCE9F4" stroke={S} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={386} x2={454} y1={230 + i * 50} y2={230 + i * 50} stroke={S} strokeWidth={4} opacity={0.3} />
      ))}
      <path d="M350 90 L420 180 L490 90 Z" fill="#FFF3EE" stroke={S} strokeWidth={7} strokeLinejoin="round" />
      <text x={420} y={64} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={S}>larynx</text>
      <path d="M440 660 C440 460 480 400 570 400 C660 400 700 470 700 580" fill="none" stroke={S} strokeWidth={66} strokeLinecap="round" />
      <path d="M440 660 C440 460 480 400 570 400 C660 400 700 470 700 580" fill="none" stroke={MUSC} strokeWidth={52} strokeLinecap="round" />
      <text x={730} y={420} fontFamily={FONT} fontWeight={800} fontSize={28} fill={S}>aortic</text>
      <text x={730} y={452} fontFamily={FONT} fontWeight={800} fontSize={28} fill={S}>arch</text>
      <path d="M200 262 L372 262" fill="none" stroke={S} strokeWidth={58} strokeLinecap="round" />
      <path d="M200 262 L372 262" fill="none" stroke={MUSC_L} strokeWidth={44} strokeLinecap="round" />
      <text x={20} y={215} fontFamily={FONT} fontWeight={800} fontSize={28} fill={S}>right subclavian</text>
      {nerve("M300 60 L300 250 L300 322 C300 360 350 350 380 320 C405 290 412 230 410 185", uR)}
      {nerve("M620 60 L620 400 L620 470 C620 520 560 520 520 480 C480 440 440 300 430 185", uL)}
      <text x={20} y={680} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.matcha}>RIGHT</text>
      <text x={780} y={680} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.matcha}>LEFT</text>
    </svg>
  );
};

/* ---------- 9. Trigger icons ---------- */
export const StomachIcon: React.FC<{ size?: number; stretch?: number }> = ({ size = 200, stretch = 0 }) => (
  <svg width={size} height={size} viewBox="-120 -110 240 220" style={{ overflow: "visible" }}>
    <g transform={`scale(${1 + 0.18 * stretch})`}>
      <path d="M-70 -50 C-110 -20 -110 60 -40 80 C20 96 80 60 78 6 C76 -34 40 -58 6 -48 C-14 -42 -30 -54 -70 -50 Z" fill={GUT} stroke={S} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-70 -50 C-80 -80 -50 -100 -30 -90" fill="none" stroke={S} strokeWidth={14} strokeLinecap="round" />
    </g>
  </svg>
);
export const LaughIcon: React.FC<{ size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200">
    <circle r={84} fill={C.banana} stroke={S} strokeWidth={8} />
    <path d="M-52 -26 Q-36 -46 -20 -26 M20 -26 Q36 -46 52 -26" stroke={S} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-52 14 Q0 90 52 14 Z" fill={S} stroke={S} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-30 40 Q0 66 30 40 Q0 50 -30 40 Z" fill={C.redLight} />
  </svg>
);
export const PillIcon: React.FC<{ size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200">
    <g transform="rotate(-35)">
      <rect x={-84} y={-38} width={168} height={76} rx={38} fill={C.paper} stroke={S} strokeWidth={8} />
      <path d="M0 -38 L0 38 L46 38 A38 38 0 0 0 46 -38 Z" fill={C.red} stroke={S} strokeWidth={8} strokeLinejoin="round" />
    </g>
  </svg>
);

/* ---------- 10. countdown ring ---------- */
export const Countdown: React.FC<{ n: number; p: number; size?: number }> = ({ n, p, size = 180 }) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200">
    <circle r={84} fill={C.forest} />
    <circle r={84} fill="none" stroke={C.banana} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${1 - p} 1`} transform="rotate(-90)" />
    <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={100} fill={C.paper}>{n}</text>
  </svg>
);

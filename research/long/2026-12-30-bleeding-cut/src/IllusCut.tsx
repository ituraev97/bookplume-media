import React from "react";
import { C, FONT } from "./kit";
import { Tag } from "./IllusCry";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const K = {
  blood: "#D6372F", bloodDark: "#9E1F1A", bloodLight: "#F07A6E",
  plat: "#8E5BC9", platDark: "#5B3499", platLight: "#C8A8F0",
  fibrin: "#D9A21B", fibrinDark: "#9C6F00",
  corneum: "#F7D9B8", gran: "#F1C597", spin: "#EBB47F", basal: "#E39B63", lucid: "#FBE7CF",
  pap: "#F4A994", ret: "#EB947A", fat: "#FBE6A6", fatDark: "#E9C456",
  collagen: "#E8C86A", wall: "#D98A7B", wallDark: "#A8574B", endo: "#F2B3A8",
  neut: "#7BA8EA", neutDark: "#2F5FB5", macro: "#E9B873", macroDark: "#A8701A",
  bact: "#3E8A2E", nerve: "#F2D14E", scab: "#7A2B1E", scar: "#F3DCCB", gran2: "#EE7C8B",
  ink: "#1F2A14", blue: "#2F7BEA", orange: "#F0AE3C",
};

/* ---------- blood drop ---------- */
export const BDrop: React.FC<{ w?: number; o?: number }> = ({ w = 120, o = 1 }) => (
  <svg width={w} height={w * 1.25} viewBox="0 0 100 125" style={{ opacity: o, overflow: "visible" }}>
    <path d="M50 6 C50 6 92 58 92 84 C92 107 73 120 50 120 C27 120 8 107 8 84 C8 58 50 6 50 6 Z" fill={K.blood} stroke={K.bloodDark} strokeWidth={6} strokeLinejoin="round" />
    <path d="M28 82 C28 94 36 102 46 104" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
  </svg>
);

/* ---------- fingertip with a paper cut ---------- */
export const FingerX: React.FC<{ w?: number; t?: number; cut?: number }> = ({ w = 800, t = 0, cut = 1 }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 800 560" style={{ overflow: "visible" }}>
    <g transform={`translate(0 ${Math.sin(t * 1.3) * 5})`}>
      {/* finger (palm side up), tip at the right */}
      <path d="M20 330 L20 450 L520 450 C650 450 735 410 735 355 C735 300 650 262 520 262 L20 262 Z" fill="#F2C79B" stroke="#C98B52" strokeWidth={8} strokeLinejoin="round" />
      {/* knuckle creases */}
      {[150, 300].map((x) => <path key={x} d={`M${x} 290 Q${x + 12} 356 ${x} 424`} fill="none" stroke="#C98B52" strokeWidth={5} strokeLinecap="round" opacity={0.55} />)}
      {/* fingerprint arcs on the pad */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + i * 0} ${300 + i * 18} Q${640 - i * 14} ${356} ${540} ${412 - i * 18}`} fill="none" stroke="#C98B52" strokeWidth={4} opacity={0.4} />)}
      {/* cut line */}
      <path d="M430 276 L458 356 L434 436" fill="none" stroke={K.blood} strokeWidth={9} strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300 * (1 - cut)} />
      {cut > 0.95 && <circle cx={458} cy={358} r={11} fill={K.blood} />}
    </g>
    {/* sheet of paper sliding across */}
    <g transform={`translate(${560 - cut * 200} ${180 + cut * 24}) rotate(-10)`}>
      <rect width={320} height={28} rx={4} fill="#fff" stroke="#BDB9A5" strokeWidth={5} />
      <rect y={28} width={320} height={6} fill="#E5E2D2" />
    </g>
    {cut > 0.95 && <g transform={`translate(${458} ${450 + ((t * 40) % 70)})`} opacity={1 - ((t * 40) % 70) / 70}><path d="M0 0 C-14 24 -14 40 0 44 C14 40 14 24 0 0Z" fill={K.blood} /></g>}
  </svg>
);

/* ---------- skin block cross-section ---------- */
export type SkinP = {
  w?: number; t?: number;
  depth?: number;   // 0..1 how deep the cut goes (1 = into papillary dermis)
  epiOnly?: number; // 0..1 shallow scratch only in epidermis (no blood)
  bleed?: number;   // 0..1 blood in the notch
  clot?: number;    // 0..1 fibrin/red clot in the notch
  scab?: number;    // 0..1 scab on top
  gran?: number;    // 0..1 granulation tissue filling notch
  epi?: number;     // 0..1 epidermis closing across
  scar?: number;    // 0..1 scar
  strata?: number;  // 0..1 show strata labels list
  lab?: Record<string, number>;
};
const SK = { x0: 30, x1: 640, yTop: 60, yEpi: 170, yPap: 280, yRet: 440, yBot: 620, nx: 335 };
export const SkinX: React.FC<SkinP> = ({ w = 900, t = 0, depth = 0, epiOnly = 0, bleed = 0, clot = 0, scab = 0, gran = 0, epi = 0, scar = 0, strata = 0, lab = {} }) => {
  const { x0, x1, yTop, yEpi, yPap, yRet, yBot, nx } = SK;
  const notchBottom = yTop + 20 + depth * (yPap - yTop - 20) * 0.95;
  const shallowBottom = yTop + 50;
  const nb = depth > 0 ? notchBottom : epiOnly > 0 ? shallowBottom : yTop;
  const nw = 26;
  const strataBands: [string, string, number, number][] = [
    ["Stratum corneum", K.corneum, yTop, yTop + 28],
    ["Stratum lucidum", K.lucid, yTop + 28, yTop + 38],
    ["Stratum granulosum", K.gran, yTop + 38, yTop + 58],
    ["Stratum spinosum", K.spin, yTop + 58, yTop + 88],
    ["Stratum basale", K.basal, yTop + 88, yEpi],
  ];
  const caps = [90, 190, 480, 575];
  const showWound = depth > 0 || epiOnly > 0;
  const cutOpen = 1 - epi;
  return (
    <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id="skinclip"><rect x={x0} y={yTop} width={x1 - x0} height={yBot - yTop} rx={26} /></clipPath>
      </defs>
      <g clipPath="url(#skinclip)">
        {/* hypodermis */}
        <rect x={x0} y={yRet} width={x1 - x0} height={yBot - yRet} fill={K.fat} />
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={x0 + 40 + (i % 9) * 68 + (Math.floor(i / 9) % 2) * 30} cy={yRet + 36 + Math.floor(i / 9) * 52} r={25} fill="#FDF2C6" stroke={K.fatDark} strokeWidth={4} />)}
        {/* dermis */}
        <rect x={x0} y={yPap} width={x1 - x0} height={yRet - yPap} fill={K.ret} />
        <path d={`M${x0} ${yEpi} ${Array.from({ length: 13 }, (_, i) => `Q${x0 + 25 + i * 47} ${yEpi + (i % 2 ? 6 : 34)} ${x0 + 47 * (i + 1)} ${yEpi + 14}`).join(" ")} L${x1} ${yPap} L${x0} ${yPap} Z`} fill={K.pap} />
        {/* collagen fibres in reticular layer */}
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${x0 + 20 + rnd(i) * 80} ${yPap + 30 + (i % 5) * 28} q 90 ${(rnd(i + 9) - 0.5) * 40} 180 ${(rnd(i + 3) - 0.5) * 20}`} stroke={K.collagen} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />)}
        {/* capillary loops in papillary layer */}
        {caps.map((cx, i) => <path key={i} d={`M${cx} ${yPap + 6} L${cx} ${yEpi + 30} Q${cx + 14} ${yEpi + 14} ${cx + 28} ${yEpi + 30} L${cx + 28} ${yPap + 6}`} fill="none" stroke={K.blood} strokeWidth={9} strokeLinecap="round" />)}
        {/* nerve endings */}
        {[140, 530].map((nx2, i) => <path key={i} d={`M${nx2} ${yPap + 20} L${nx2 + 6} ${yEpi + 4} M${nx2 + 6} ${yEpi + 4} l -10 -16 M${nx2 + 6} ${yEpi + 4} l 12 -18`} stroke={K.nerve} strokeWidth={5} fill="none" strokeLinecap="round" />)}
        {/* deeper vessel */}
        <rect x={x0 - 5} y={yPap + 70} width={x1 - x0 + 10} height={30} rx={15} fill={K.blood} stroke={K.bloodDark} strokeWidth={5} />
        {/* epidermis */}
        {strataBands.map(([n, col, a, b]) => <rect key={n} x={x0} y={a} width={x1 - x0} height={b - a} fill={col} />)}
        <path d={`M${x0} ${yEpi - 1} H${x1}`} stroke="#B97A47" strokeWidth={3} />
        {/* scar patch */}
        {scar > 0 && <g opacity={scar}>
          <path d={`M${nx - 70} ${yTop + 4} L${nx + 70} ${yTop + 4} L${nx + 54} ${yPap + 6} L${nx - 54} ${yPap + 6} Z`} fill={K.scar} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${nx - 52 + i * 12} ${yEpi + 4} L${nx - 44 + i * 12} ${yPap + 2}`} stroke="#fff" strokeWidth={3} opacity={0.8} />)}
        </g>}
        {/* wound notch */}
        {showWound && (
          <g>
            <path d={`M${nx - nw} ${yTop - 4} L${nx} ${nb} L${nx + nw} ${yTop - 4} Z`} fill={C.paper} />
            {gran > 0 && <path d={`M${nx - nw * (1 - 0.25 * gran)} ${nb - 0} L${nx} ${nb} L${nx + nw * (1 - 0.25 * gran)} ${nb} L${nx + nw * 0.6} ${nb - (nb - yEpi + 10) * gran} L${nx} ${nb - (nb - yEpi + 24) * gran - 6} L${nx - nw * 0.6} ${nb - (nb - yEpi + 10) * gran} Z`} fill={K.gran2} />}
            {bleed > 0 && <path d={`M${nx - nw * (1 - 0.15)} ${yTop + (nb - yTop) * (1 - bleed) + 2} L${nx + nw * (1 - 0.15)} ${yTop + (nb - yTop) * (1 - bleed) + 2} L${nx} ${nb} Z`} fill={K.blood} />}
            {clot > 0 && <path d={`M${nx - 20} ${nb - (nb - yTop) * clot * 0.9} L${nx + 20} ${nb - (nb - yTop) * clot * 0.9} L${nx} ${nb} Z`} fill={K.bloodDark} />}
            {epi > 0 && <path d={`M${nx - nw} ${yTop - 4} L${nx} ${yTop + 4 + 14 * (1 - epi)} L${nx + nw} ${yTop - 4} Z`} fill={K.spin} opacity={epi} />}
          </g>
        )}
        {scab > 0 && <ellipse cx={nx} cy={yTop + 2} rx={nw + 22} ry={16 * scab} fill={K.scab} />}
      </g>
      <rect x={x0} y={yTop} width={x1 - x0} height={yBot - yTop} rx={26} fill="none" stroke={C.forest} strokeWidth={6} />
      {/* blood welling at the top */}
      {bleed > 0.6 && depth > 0.8 && <ellipse cx={nx} cy={yTop - 4} rx={nw - 6 + 10 * bleed} ry={8 + 12 * (bleed - 0.6)} fill={K.blood} />}
      {bleed > 0.8 && depth > 0.8 && <g transform={`translate(${nx} ${yTop - 40 - ((t * 30) % 40) * 0})`}><BDropSmall /></g>}
      {/* labels */}
      {(lab.epi ?? 0) > 0 && <Tag x={x1 - 40} y={yTop + 55} tx={660} ty={yTop + 55} text="Epidermis" bg={K.basal} color={C.forest} size={36} o={lab.epi} />}
      {(lab.avas ?? 0) > 0 && <Tag x={x1 - 60} y={yTop + 25} tx={660} ty={yTop + 100} text="no vessels" bg={C.red} size={32} o={lab.avas} />}
      {(lab.pap ?? 0) > 0 && <Tag x={x1 - 40} y={yEpi + 70} tx={660} ty={yEpi + 100} text="Papillary dermis" bg={K.pap} color={C.forest} size={34} o={lab.pap} />}
      {(lab.ret ?? 0) > 0 && <Tag x={x1 - 40} y={yPap + 110} tx={660} ty={yPap + 120} text="Reticular dermis" bg={K.ret} color={C.forest} size={34} o={lab.ret} />}
      {(lab.hyp ?? 0) > 0 && <Tag x={x1 - 60} y={yRet + 70} tx={660} ty={yRet + 90} text="Hypodermis" bg={K.fatDark} color={C.forest} size={36} o={lab.hyp} />}
      {(lab.cap ?? 0) > 0 && <Tag x={caps[2] + 14} y={yEpi + 60} tx={660} ty={yPap - 20} text="capillary loops" bg={C.red} size={32} o={lab.cap} />}
      {(lab.vess ?? 0) > 0 && <Tag x={x1 - 70} y={yPap + 85} tx={660} ty={yPap + 62} text="larger vessel" bg={K.bloodDark} size={32} o={lab.vess} />}
      {strata > 0 && strataBands.map(([n, col, a, b], i) => {
        const o = clamp(strata * 6 - i);
        return <Tag key={n} x={x1 - 90} y={(a + b) / 2} tx={668} ty={yTop - 8 + i * 52 + 24} text={n.replace("Stratum ", "")} bg={col} color={C.forest} size={34} o={o} />;
      })}
    </svg>
  );
};
const BDropSmall: React.FC = () => <path d="M0 0 C-14 24 -14 40 0 44 C14 40 14 24 0 0Z" fill={K.blood} />;

/* ---------- red blood cell ---------- */
const RBC: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 22, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse rx={r} ry={r * 0.82} fill={K.blood} stroke={K.bloodDark} strokeWidth={3} />
    <ellipse rx={r * 0.42} ry={r * 0.3} fill={K.bloodDark} opacity={0.45} />
  </g>
);
const PLT: React.FC<{ x: number; y: number; r?: number; rot?: number; spiky?: number }> = ({ x, y, r = 14, rot = 0, spiky = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {spiky > 0 && Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i / 8) * 6.283) * r * (1 + 0.9 * spiky)} y2={Math.sin((i / 8) * 6.283) * r * (1 + 0.9 * spiky)} stroke={K.platDark} strokeWidth={4} strokeLinecap="round" />)}
    <ellipse rx={r} ry={r * 0.75} fill={K.plat} stroke={K.platDark} strokeWidth={3} />
    <circle cx={-r * 0.2} cy={-r * 0.1} r={r * 0.22} fill={K.platLight} />
  </g>
);

/* ---------- vessel with a breach: squeeze + plug (viewBox 1000 x 640) ---------- */
export const VesselX: React.FC<{ w?: number; t?: number; spasm?: number; plat?: number; adhere?: number; leak?: number; lab?: Record<string, number> }> = ({ w = 900, t = 0, spasm = 0, plat = 0, adhere = 0, leak = 1, lab = {} }) => {
  const cy = 390;
  const half = 120 - 56 * spasm;       // lumen half-height
  const wallT = 56 + 28 * spasm;       // wall thickens as muscle squeezes
  const gx0 = 440, gx1 = 560;          // breach in the top wall
  const topInner = cy - half, topOuter = cy - half - wallT;
  const botInner = cy + half, botOuter = cy + half + wallT;
  const rbcs = Array.from({ length: 9 }, (_, i) => ({ x: ((i * 130 + t * 140 * (1 - 0.5 * spasm)) % 1100) - 50, y: cy + (rnd(i + 4) - 0.5) * (half * 1.2), rot: rnd(i) * 180 }));
  const jets = Array.from({ length: 8 }, (_, i) => {
    const ph = ((t * 1.1 + i * 0.125) % 1);
    return { x: 500 + (rnd(i + 1) - 0.5) * 70 * ph, y: topOuter - ph * 180 * (1 - 0.65 * spasm) * leak, o: (1 - ph) * leak * (1 - 0.7 * clamp(plat * 1.4)) };
  });
  const platPos: [number, number][] = Array.from({ length: 22 }, (_, i) => {
    const row = Math.floor(i / 6), col = i % 6;
    return [gx0 + 12 + col * 20 + (row % 2) * 10, topInner - 6 - row * 10 + (rnd(i) - 0.5) * 8];
  });
  return (
    <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
      {/* walls */}
      <path d={`M20 ${topOuter} H${gx0} V${topInner} H20 Z`} fill={K.wall} stroke={K.wallDark} strokeWidth={5} />
      <path d={`M${gx1} ${topOuter} H980 V${topInner} H${gx1} Z`} fill={K.wall} stroke={K.wallDark} strokeWidth={5} />
      <rect x={20} y={botInner} width={960} height={wallT} fill={K.wall} stroke={K.wallDark} strokeWidth={5} />
      {/* endothelium lining */}
      <path d={`M20 ${topInner} H${gx0}`} stroke={K.endo} strokeWidth={8} /><path d={`M${gx1} ${topInner} H980`} stroke={K.endo} strokeWidth={8} /><path d={`M20 ${botInner} H980`} stroke={K.endo} strokeWidth={8} />
      {/* muscle fibre ticks */}
      {Array.from({ length: 16 }, (_, i) => <line key={i} x1={50 + i * 58} y1={botInner + 12} x2={80 + i * 58} y2={botInner + wallT - 12} stroke={K.wallDark} strokeWidth={3} opacity={0.5} />)}
      {/* exposed collagen at breach edges */}
      <path d={`M${gx0} ${topInner} q 8 10 0 20 q -8 10 0 20`} stroke={K.collagen} strokeWidth={7} fill="none" strokeLinecap="round" opacity={lab.col !== undefined || adhere > 0 ? 1 : 0.0} />
      <path d={`M${gx1} ${topInner} q -8 10 0 20 q 8 10 0 20`} stroke={K.collagen} strokeWidth={7} fill="none" strokeLinecap="round" opacity={lab.col !== undefined || adhere > 0 ? 1 : 0.0} />
      {/* blood in lumen */}
      <rect x={20} y={topInner} width={960} height={botInner - topInner} fill="#FBD8CF" opacity={0.7} />
      {rbcs.map((c, i) => <RBC key={i} x={c.x} y={c.y} rot={c.rot} r={27 - 8 * spasm} />)}
      {/* escaping blood */}
      <rect x={gx0 + 4} y={topOuter - 190} width={gx1 - gx0 - 8} height={190 + wallT + (botInner - topInner) * 0} fill={K.blood} opacity={0.0} />
      {jets.map((j, i) => <ellipse key={i} cx={j.x} cy={j.y} rx={11} ry={15} fill={K.blood} opacity={clamp(j.o)} />)}
      {/* platelet plug */}
      {platPos.map(([x, y], i) => {
        const p = clamp(plat * 22 - i);
        if (p <= 0) return null;
        return <PLT key={i} x={x} y={y + (1 - p) * -40} r={13} rot={rnd(i) * 90} spiky={adhere > 0 ? 1 : 0} />;
      })}
      {/* labels */}
      {(lab.wall ?? 0) > 0 && <Tag x={200} y={topOuter + wallT / 2} tx={40} ty={70} text="muscle in the wall" bg={K.wallDark} size={34} o={lab.wall} />}
      {(lab.lumen ?? 0) > 0 && <Tag x={700} y={cy} tx={640} ty={620} text="narrower lumen = less blood out" bg={C.forest} size={32} o={lab.lumen} anchor="start" />}
      {(lab.endo ?? 0) > 0 && <Tag x={250} y={topInner} tx={40} ty={130} text="endothelium" bg={K.endo} color={C.forest} size={32} o={lab.endo} />}
      {(lab.breach ?? 0) > 0 && <Tag x={500} y={topOuter + 10} tx={600} ty={70} text="the breach" bg={C.red} size={34} o={lab.breach} />}
      {(lab.col ?? 0) > 0 && <Tag x={gx0} y={topInner + 20} tx={20} ty={90} text="exposed collagen" bg={K.collagen} color={C.forest} size={32} o={lab.col} />}
      {(lab.pl ?? 0) > 0 && <Tag x={500} y={topInner - 10} tx={680} ty={90} text="platelet plug" bg={K.plat} size={34} o={lab.pl} />}
    </svg>
  );
};

/* ---------- megakaryocyte shedding platelets (viewBox 1000 x 640) ---------- */
export const MegaX: React.FC<{ w?: number; t?: number; p?: number; lab?: Record<string, number> }> = ({ w = 900, t = 0, p = 1, lab = {} }) => (
  <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
    <g transform="translate(330 320)">
      <path d="M-230 -20 C-240 -140 -120 -250 20 -240 C170 -230 260 -130 240 0 C225 130 130 235 -10 235 C-150 235 -220 130 -230 -20 Z" fill="#B99BE4" stroke={K.platDark} strokeWidth={8} />
      <path d="M-90 -60 C-110 -130 -20 -160 30 -130 C80 -100 60 -60 100 -50 C150 -30 130 40 70 50 C20 60 40 110 -30 110 C-100 110 -60 40 -100 20 C-130 0 -110 -30 -90 -60Z" fill={K.platDark} opacity={0.85} />
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={-170 + rnd(i) * 360} cy={-170 + rnd(i + 30) * 340} r={7} fill={K.platLight} opacity={0.0} />)}
    </g>
    {Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * 1.5 - 0.7;
      const d = 430 + ((i * 53 + t * 40) % 260) * clamp(p * 1.5);
      const x = 330 + Math.cos(a) * 240 + (d - 430) * 1.05;
      const y = 320 + Math.sin(a) * 200 + (rnd(i + 2) - 0.5) * 30;
      return <PLT key={i} x={x} y={y} r={19} rot={rnd(i) * 90} />;
    })}
    {(lab.mk ?? 0) > 0 && <Tag x={160} y={170} tx={20} ty={40} text="megakaryocyte · 50–100 µm" bg={K.platDark} size={34} o={lab.mk} />}
    {(lab.pl ?? 0) > 0 && <Tag x={780} y={320} tx={640} ty={560} text="platelets · 2–4 µm" bg={K.plat} size={34} o={lab.pl} />}
    {(lab.n ?? 0) > 0 && <Tag x={330} y={320} tx={20} ty={600} text="2,000–3,000 platelets each" bg={C.forest} size={32} o={lab.n} />}
  </svg>
);

/* ---------- 3 steps: adhesion / release / aggregation (viewBox 1000 x 640) ---------- */
export const PlugSteps: React.FC<{ w?: number; t?: number; stage?: number; lab?: Record<string, number> }> = ({ w = 900, t = 0, stage = 0, lab = {} }) => {
  const s1 = clamp(stage), s2 = clamp(stage - 1), s3 = clamp(stage - 2);
  return (
    <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
      {/* wall + collagen at bottom */}
      <rect x={20} y={470} width={960} height={150} rx={20} fill={K.wall} stroke={K.wallDark} strokeWidth={6} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${40 + i * 88} 470 q 22 -22 44 0 t 44 0`} stroke={K.collagen} strokeWidth={8} fill="none" strokeLinecap="round" />)}
      {/* vWF squiggles */}
      {s1 > 0 && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${200 + i * 140} 466 q 10 -24 0 -40 t 0 -40`} stroke={K.orange} strokeWidth={6} fill="none" strokeLinecap="round" opacity={s1} />)}
      {/* flowing platelets */}
      {Array.from({ length: 5 }, (_, i) => <PLT key={"f" + i} x={((i * 230 + t * 90) % 1100) - 60} y={120 + (i % 3) * 60} r={15} rot={i * 40} />)}
      {/* adhered platelets */}
      {Array.from({ length: 5 }, (_, i) => { const p = clamp(s1 * 5 - i); return p > 0 ? <PLT key={"a" + i} x={200 + i * 140} y={440 - (1 - p) * 120} r={22} rot={i * 20} spiky={s2 > 0 ? 1 : 0.4} /> : null; })}
      {/* ADP / serotonin dots */}
      {s2 > 0 && Array.from({ length: 22 }, (_, i) => { const a = rnd(i) * 6.283, d = 40 + ((i * 17 + t * 60) % 130) * s2; return <circle key={"d" + i} cx={200 + (i % 5) * 140 + Math.cos(a) * d} cy={430 - Math.abs(Math.sin(a)) * d * 1.2} r={7} fill={i % 3 === 0 ? C.matcha : C.red} opacity={clamp(1 - d / 190) * s2} />; })}
      {/* aggregated platelets stacking */}
      {s3 > 0 && Array.from({ length: 14 }, (_, i) => { const p = clamp(s3 * 14 - i); const col = i % 5, row = Math.floor(i / 5); return p > 0 ? <PLT key={"g" + i} x={230 + col * 140 + (row % 2) * 40} y={380 - row * 36 - (1 - p) * 60} r={20} rot={i * 30} spiky={1} /> : null; })}
      {(lab.adh ?? 0) > 0 && <Tag x={340} y={425} tx={20} ty={300} text="1 · ADHESION  stick" bg={K.platDark} size={34} o={lab.adh} />}
      {(lab.vwf ?? 0) > 0 && <Tag x={480} y={440} tx={560} ty={560} text="von Willebrand factor" bg={K.orange} color={C.forest} size={32} o={lab.vwf} />}
      {(lab.col ?? 0) > 0 && <Tag x={900} y={480} tx={720} ty={610} text="collagen" bg={K.collagen} color={C.forest} size={32} o={lab.col} />}
      {(lab.rel ?? 0) > 0 && <Tag x={620} y={330} tx={640} ty={40} text="2 · RELEASE  signal" bg={C.red} size={34} o={lab.rel} anchor="start" />}
      {(lab.agg ?? 0) > 0 && <Tag x={500} y={300} tx={20} ty={40} text="3 · AGGREGATION  stack" bg={K.plat} size={34} o={lab.agg} anchor="start" />}
      {(lab.adp ?? 0) > 0 && <Tag x={760} y={360} tx={680} ty={140} text="ADP · serotonin" bg={C.red} size={32} o={lab.adp} anchor="start" />}
    </svg>
  );
};

/* ---------- fibrin mesh with trapped cells (viewBox 1000 x 640) ---------- */
export const FibrinX: React.FC<{ w?: number; t?: number; mesh?: number; retract?: number; lab?: Record<string, number> }> = ({ w = 900, t = 0, mesh = 0, retract = 0, lab = {} }) => {
  const sc = 1 - 0.22 * retract;
  const pts = Array.from({ length: 40 }, (_, i) => [150 + (i % 8) * 100 + (rnd(i * 2) - 0.5) * 50, 100 + Math.floor(i / 8) * 100 + (rnd(i * 2 + 1) - 0.5) * 50] as [number, number]);
  const lines: [number, number][] = [];
  pts.forEach((p, i) => pts.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 150) lines.push([i, j]); }));
  const tr = (p: [number, number]): [number, number] => [500 + (p[0] - 500) * sc, 320 + (p[1] - 320) * sc];
  return (
    <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
      <rect x={60} y={40} width={880} height={560} rx={40} fill="#FBE2DA" stroke={K.bloodDark} strokeWidth={6} />
      {/* soluble fibrinogen dots before the mesh */}
      {mesh < 0.2 && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={120 + rnd(i + 50) * 760 + Math.sin(t + i) * 8} cy={80 + rnd(i + 90) * 480 + Math.cos(t * 1.2 + i) * 8} r={6} fill={K.fibrin} opacity={0.9 - mesh * 3} />)}
      {lines.map(([i, j], k) => {
        const p = clamp(mesh * lines.length * 1.0 - k) * (mesh > 0 ? 1 : 0);
        if (p <= 0) return null;
        const a = tr(pts[i]), b = tr(pts[j]);
        return <line key={k} x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * p} y2={a[1] + (b[1] - a[1]) * p} stroke={K.fibrin} strokeWidth={6} strokeLinecap="round" />;
      })}
      {Array.from({ length: 16 }, (_, i) => { const q = tr([180 + rnd(i + 5) * 640, 110 + rnd(i + 8) * 400]); return <RBC key={i} x={q[0]} y={q[1]} r={24 * sc} rot={rnd(i) * 180} />; })}
      {Array.from({ length: 7 }, (_, i) => { const q = tr(pts[i * 4]); return <PLT key={i} x={q[0]} y={q[1]} r={14} rot={i * 25} spiky={1} />; })}
      {(lab.fib ?? 0) > 0 && <Tag x={400} y={260} tx={60} ty={640} text="fibrin threads" bg={K.fibrinDark} size={34} o={lab.fib} anchor="start" />}
      {(lab.rbc ?? 0) > 0 && <Tag x={650} y={400} tx={640} ty={640} text="trapped red cells" bg={K.bloodDark} size={34} o={lab.rbc} anchor="start" />}
      {(lab.ret ?? 0) > 0 && <Tag x={500} y={320} tx={640} ty={10} text="platelets pull = retraction" bg={K.platDark} size={32} o={lab.ret} anchor="start" />}
    </svg>
  );
};

/* ---------- inflammation: cells arrive (viewBox 1000 x 640) ---------- */
export const InflamX: React.FC<{ w?: number; t?: number; p?: number; lab?: Record<string, number> }> = ({ w = 900, t = 0, p = 0, lab = {} }) => {
  const widen = 40 + 40 * p;
  return (
    <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
      <rect x={20} y={40} width={960} height={560} rx={36} fill={K.pap} stroke={C.forest} strokeWidth={6} />
      {/* wound bed */}
      <path d="M560 40 L600 40 L640 260 L520 260 Z" fill={C.paper} />
      <path d="M520 260 L640 260 L600 340 L560 340 Z" fill={K.bloodDark} opacity={0.9} />
      {/* vessel widening */}
      <rect x={20} y={440 - widen / 2} width={960} height={widen} rx={widen / 2} fill={K.blood} stroke={K.bloodDark} strokeWidth={5} opacity={0.95} />
      {/* leaky fluid */}
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={120 + rnd(i) * 780} cy={380 - rnd(i + 20) * 150 * p} r={6} fill="#CFE8FF" opacity={0.8 * p} />)}
      {/* histamine from mast cell */}
      <g transform="translate(250 250)" opacity={clamp(p * 3)}>
        <ellipse rx={60} ry={50} fill="#D5B6F0" stroke={K.platDark} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={Math.cos(i) * 24} cy={Math.sin(i * 1.7) * 20} r={7} fill={K.platDark} />)}
        {Array.from({ length: 10 }, (_, i) => { const d = 70 + ((i * 20 + t * 50) % 80); return <circle key={i} cx={Math.cos(i * 0.9) * d} cy={Math.sin(i * 0.9) * d} r={6} fill={C.red} opacity={clamp(1 - (d - 70) / 80)} />; })}
      </g>
      {/* bacteria */}
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={500 + rnd(i) * 150} y={230 + rnd(i + 3) * 100} width={26} height={10} rx={5} fill={K.bact} transform={`rotate(${rnd(i + 9) * 180} ${510 + rnd(i) * 150} ${235 + rnd(i + 3) * 100})`} opacity={1 - clamp(p * 1.4 - 0.4)} />)}
      {/* neutrophils */}
      {Array.from({ length: 6 }, (_, i) => { const k = clamp(p * 2.2 - i * 0.12); const x = 150 + i * 90 + (570 - (150 + i * 90)) * k, y = 440 + (300 - 440) * k + Math.sin(t * 2 + i) * 6; return k > 0 ? (
        <g key={i} transform={`translate(${x} ${y})`}><circle r={26} fill={K.neut} stroke={K.neutDark} strokeWidth={4} /><circle cx={-8} cy={-6} r={8} fill={K.neutDark} /><circle cx={8} cy={-8} r={8} fill={K.neutDark} /><circle cx={2} cy={8} r={8} fill={K.neutDark} /></g>) : null; })}
      {/* macrophages */}
      {Array.from({ length: 3 }, (_, i) => { const k = clamp(p * 2 - 0.9 - i * 0.15); const x = 820 - i * 60 + (640 - (820 - i * 60)) * k, y = 480 + (310 - 480) * k; return k > 0 ? (
        <g key={i} transform={`translate(${x} ${y})`}><path d="M-44 0 C-40 -34 -10 -48 20 -40 C54 -30 56 -4 40 18 C24 40 -20 44 -36 26 C-42 18 -46 8 -44 0 Z" fill={K.macro} stroke={K.macroDark} strokeWidth={5} /><circle cx={-4} cy={0} r={13} fill={K.macroDark} /><path d="M40 18 l 26 14 M-44 0 l -24 -8" stroke={K.macroDark} strokeWidth={7} strokeLinecap="round" /></g>) : null; })}
      {(lab.vd ?? 0) > 0 && <Tag x={880} y={440} tx={560} ty={560} text="vessels widen · red + warm" bg={C.red} size={32} o={lab.vd} anchor="start" />}
      {(lab.mast ?? 0) > 0 && <Tag x={250} y={250} tx={40} ty={120} text="mast cell: histamine" bg={K.platDark} size={32} o={lab.mast} anchor="start" />}
      {(lab.neu ?? 0) > 0 && <Tag x={560} y={330} tx={660} ty={80} text="neutrophils first" bg={K.neutDark} size={32} o={lab.neu} anchor="start" />}
      {(lab.mac ?? 0) > 0 && <Tag x={640} y={320} tx={700} ty={150} text="then macrophages" bg={K.macroDark} size={32} o={lab.mac} anchor="start" />}
      {(lab.sw ?? 0) > 0 && <Tag x={300} y={310} tx={40} ty={500} text="leaky walls = swelling" bg={C.forest} size={32} o={lab.sw} anchor="start" />}
    </svg>
  );
};

/* ---------- generic coloured box ---------- */
export const Bx: React.FC<{ x: number; y: number; w: number; h: number; title: string; sub?: string; bg: string; color?: string; o?: number; fs?: number; hot?: boolean }> = ({ x, y, w, h, title, sub, bg, color = "#fff", o = 1, fs = 40, hot }) => {
  if (o <= 0.01) return null;
  const lines = title.split("\n");
  const th = lines.length * fs * 1.12 + (sub ? fs * 0.8 : 0);
  const y0 = h / 2 - th / 2 + fs * 0.88;
  return (
    <g opacity={o} transform={`translate(${x} ${y + (1 - o) * 20})`}>
      <rect width={w} height={h} rx={26} fill={bg} stroke={hot ? C.banana : "none"} strokeWidth={hot ? 8 : 0} />
      {lines.map((l, i) => <text key={i} x={w / 2} y={y0 + i * fs * 1.12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={color}>{l}</text>)}
      {sub && <text x={w / 2} y={y0 + lines.length * fs * 1.12 - 4} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={fs * 0.62} fill={color} opacity={0.9}>{sub}</text>}
    </g>
  );
};
export const Arr: React.FC<{ x1: number; y1: number; x2: number; y2: number; o?: number; color?: string }> = ({ x1, y1, x2, y2, o = 1, color = C.forest }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${x2} ${y2} l ${-28 * Math.cos(a - 0.5)} ${-28 * Math.sin(a - 0.5)} M${x2} ${y2} l ${-28 * Math.cos(a + 0.5)} ${-28 * Math.sin(a + 0.5)}`} stroke={color} strokeWidth={9} strokeLinecap="round" fill="none" />
    </g>
  );
};

/* ---------- coagulation: two pathways meet at X (1800 x 740) ---------- */
export const PathwaysX: React.FC<{ show: number; hot?: string }> = ({ show, hot = "" }) => {
  const o = (n: number) => clamp(show - n);
  return (
    <svg width={1800} height={740} viewBox="0 0 1800 740" style={{ position: "absolute", left: 0, top: 0 }}>
      <text x={20} y={46} fontFamily={FONT} fontWeight={800} fontSize={38} fill={K.blue} opacity={o(0)}>EXTRINSIC · outside the vessel · seconds</text>
      <Bx x={20} y={70} w={430} h={150} title={"Tissue factor"} sub={"factor III · from damaged cells"} bg={K.blue} o={o(0)} fs={44} hot={hot === "III"} />
      <Arr x1={462} y1={145} x2={540} y2={145} o={o(1)} />
      <Bx x={550} y={70} w={430} h={150} title={"Factor VII"} sub={"+ calcium (factor IV)"} bg={K.blue} o={o(1)} fs={44} hot={hot === "VII"} />
      <text x={20} y={346} fontFamily={FONT} fontWeight={800} fontSize={38} fill={K.orange} opacity={o(2.5)}>INTRINSIC · inside the blood · minutes</text>
      <Bx x={20} y={370} w={250} h={150} title={"XII"} sub={"contact"} bg={K.orange} color={C.forest} o={o(2.5)} fs={64} hot={hot === "XII"} />
      <Arr x1={282} y1={445} x2={330} y2={445} o={o(3)} />
      <Bx x={340} y={370} w={250} h={150} title={"XI"} bg={K.orange} color={C.forest} o={o(3)} fs={64} hot={hot === "XI"} />
      <Arr x1={602} y1={445} x2={650} y2={445} o={o(3.5)} />
      <Bx x={660} y={370} w={250} h={150} title={"IX"} bg={K.orange} color={C.forest} o={o(3.5)} fs={64} hot={hot === "IX"} />
      <Arr x1={922} y1={445} x2={970} y2={445} o={o(4)} />
      <Bx x={980} y={370} w={300} h={150} title={"VIII + IX"} bg={K.orange} color={C.forest} o={o(4)} fs={56} hot={hot === "VIII"} />
      {/* meet at X */}
      <Arr x1={992} y1={160} x2={1380} y2={300} o={o(5)} color={K.blue} />
      <Arr x1={1292} y1={440} x2={1380} y2={400} o={o(5.4)} color={K.orange} />
      <Bx x={1390} y={260} w={380} h={220} title={"FACTOR X"} sub={"the meeting point"} bg={C.red} o={o(5)} fs={64} hot={hot === "X"} />
      <text x={1580} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.forest} opacity={o(5.6)}>3 + 7 = 10</text>
    </svg>
  );
};
/* ---------- common pathway chain (1800 x 740) ---------- */
export const CommonX: React.FC<{ show: number; hot?: number }> = ({ show, hot = -1 }) => {
  const nodes: { t: string; s?: string; bg: string; c?: string }[] = [
    { t: "Factor X", s: "activated", bg: C.red },
    { t: "Prothrombin", s: "factor II", bg: K.plat },
    { t: "THROMBIN", s: "the enzyme", bg: K.platDark },
    { t: "Fibrinogen", s: "factor I · dissolved", bg: K.fibrin, c: C.forest },
    { t: "FIBRIN", s: "solid threads", bg: K.fibrinDark },
    { t: "Factor XIII", s: "locks the mesh", bg: C.forest },
  ];
  const w = 255, gap = 53;
  return (
    <svg width={1800} height={740} viewBox="0 0 1800 740" style={{ position: "absolute", left: 0, top: 0 }}>
      {nodes.map((n, i) => {
        const x = 10 + i * (w + gap);
        return (
          <g key={i}>
            <Bx x={x} y={200} w={w} h={230} title={n.t.replace(" ", "\n")} sub={n.s} bg={n.bg} color={n.c || "#fff"} o={clamp(show - i)} fs={40} hot={hot === i} />
            {i < 5 && <Arr x1={x + w + 6} y1={315} x2={x + w + gap - 6} y2={315} o={clamp(show - i - 0.6)} />}
          </g>
        );
      })}
      <text x={900} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill={C.forest} opacity={clamp(show - 5.5)}>thrombin cuts fibrinogen into fibrin</text>
    </svg>
  );
};

/* ---------- phases timeline (1800 x 740 stage; own viewBox 1800x600) ---------- */
export const PhasesX: React.FC<{ show: number; hot?: number; p?: number }> = ({ show, hot = -1, p = 0 }) => {
  const P: { t: string; s: string; d: string; bg: string; c?: string }[] = [
    { t: "H", s: "Hit", d: "Hemostasis\nup to 1 hour", bg: C.red },
    { t: "I", s: "Inflame", d: "Inflammation\n3–7 days", bg: K.orange, c: C.forest },
    { t: "P", s: "Patch", d: "Proliferation\nseveral weeks", bg: C.matcha },
    { t: "R", s: "Reshape", d: "Remodeling\nweek 3 → 12 months", bg: K.blue },
  ];
  return (
    <svg width={1800} height={740} viewBox="0 0 1800 740" style={{ position: "absolute", left: 0, top: 0 }}>
      {P.map((n, i) => {
        const x = 20 + i * 450, o = clamp(show - i);
        return (
          <g key={i} opacity={o} transform={`translate(${x} ${40 + (1 - o) * 20})`}>
            <rect width={410} height={560} rx={36} fill={n.bg} stroke={hot === i ? C.banana : "none"} strokeWidth={10} />
            <text x={205} y={190} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={190} fill={n.c || "#fff"}>{n.t}</text>
            <text x={205} y={280} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill={n.c || "#fff"}>{n.s}</text>
            {n.d.split("\n").map((l, j) => <text key={j} x={205} y={380 + j * 56} textAnchor="middle" fontFamily={FONT} fontWeight={j ? 700 : 800} fontSize={j ? 36 : 46} fill={n.c || "#fff"} opacity={j ? 0.92 : 1}>{l}</text>)}
          </g>
        );
      })}
      <rect x={20} y={640} width={1760} height={22} rx={11} fill={C.line} />
      <rect x={20} y={640} width={1760 * clamp(p)} height={22} rx={11} fill={C.banana} />
    </svg>
  );
};

/* ---------- three-step overview chips: squeeze · plug · glue ---------- */
export const ThreeX: React.FC<{ show: number; hot?: number }> = ({ show, hot = -1 }) => {
  const P = [
    { t: "1  SQUEEZE", s: "vascular spasm", bg: K.wallDark },
    { t: "2  PLUG", s: "platelets", bg: K.platDark },
    { t: "3  GLUE", s: "fibrin clot", bg: K.fibrinDark },
  ];
  return (
    <svg width={1800} height={740} viewBox="0 0 1800 740" style={{ position: "absolute", left: 0, top: 0 }}>
      {P.map((n, i) => {
        const o = clamp(show - i);
        return <Bx key={i} x={20 + i * 600} y={150} w={560} h={330} title={n.t} sub={n.s} bg={n.bg} o={o} fs={80} hot={hot === i} />;
      })}
      {[0, 1].map((i) => <Arr key={i} x1={590 + i * 600} y1={315} x2={618 + i * 600} y2={315} o={clamp(show - i - 0.6)} />)}
    </svg>
  );
};

/* ---------- gut bacteria + vitamin K + liver (1800 x 740) ---------- */
export const LiverX: React.FC<{ show: number }> = ({ show }) => (
  <svg width={1800} height={740} viewBox="0 0 1800 740" style={{ position: "absolute", left: 0, top: 0 }}>
    <Bx x={20} y={250} w={400} h={200} title={"Gut bacteria"} sub={"large intestine"} bg={C.matcha} o={clamp(show)} fs={48} />
    <Arr x1={430} y1={350} x2={500} y2={350} o={clamp(show - 0.6)} />
    <Bx x={510} y={250} w={400} h={200} title={"Vitamin K"} sub={"fat-soluble"} bg={K.orange} color={C.forest} o={clamp(show - 1)} fs={52} />
    <Arr x1={920} y1={350} x2={990} y2={350} o={clamp(show - 1.6)} />
    <Bx x={1000} y={250} w={340} h={200} title={"LIVER"} bg={K.wallDark} o={clamp(show - 2)} fs={60} hot />
    <Arr x1={1350} y1={350} x2={1420} y2={350} o={clamp(show - 2.6)} />
    <Bx x={1430} y={250} w={340} h={200} title={"Clotting\nfactors"} bg={K.fibrinDark} o={clamp(show - 3)} fs={48} />
  </svg>
);
/* ---------- fibrinogen -> fibrin by thrombin (900 x 576 area) ---------- */
export const ConvertX: React.FC<{ w?: number; hot?: boolean }> = ({ w = 900, hot = false }) => (
  <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
    <Bx x={20} y={150} w={400} h={220} title={"FIBRINOGEN"} sub={"dissolved · factor I"} bg={K.fibrin} color={C.forest} fs={50} hot={hot} />
    <Arr x1={440} y1={260} x2={560} y2={260} />
    <text x={500} y={225} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={K.platDark}>THROMBIN</text>
    <Bx x={580} y={150} w={400} h={220} title={"FIBRIN"} sub={"solid threads"} bg={K.fibrinDark} fs={56} />
    <text x={500} y={470} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.red}>thrombin does the cutting</text>
  </svg>
);
/* ---------- extrinsic vs intrinsic speed (900 x 576 area) ---------- */
export const SpeedX: React.FC<{ w?: number; hot?: boolean }> = ({ w = 900, hot = false }) => (
  <svg width={w} height={w * 0.64} viewBox="0 0 1000 640" style={{ overflow: "visible" }}>
    <text x={20} y={110} fontFamily={FONT} fontWeight={800} fontSize={46} fill={K.blue}>EXTRINSIC</text>
    <rect x={20} y={130} width={170} height={90} rx={26} fill={K.blue} stroke={hot ? C.banana : "none"} strokeWidth={hot ? 10 : 0} />
    <text x={215} y={190} fontFamily={FONT} fontWeight={800} fontSize={46} fill={K.blue}>seconds</text>
    <text x={20} y={340} fontFamily={FONT} fontWeight={800} fontSize={46} fill={K.orange}>INTRINSIC</text>
    <rect x={20} y={360} width={900} height={90} rx={26} fill={K.orange} />
    <text x={40} y={420} fontFamily={FONT} fontWeight={800} fontSize={46} fill={C.forest}>a few minutes</text>
  </svg>
);

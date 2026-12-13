import React from "react";
import { C, FONT, ramp, useT } from "./kit";

const SKIN = "#F1CBA5";
const MUC = "#F4A9A0";
const MUCD = "#C25B52";
const BRAIN = "#EFC1CB";
const BSTEM = "#D9929F";
const HOT = "#FFD400";
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Lab: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; k?: number; dark?: boolean; size?: number }> = ({ x, y, tx, ty, text, k = 1, dark = true, size = 30 }) => {
  if (k <= 0.01) return null;
  const w = text.length * size * 0.56 + 36;
  return (
    <g opacity={k}>
      <line x1={x} y1={y} x2={lerp(x, tx, k)} y2={lerp(y, ty, k)} stroke={C.forest} strokeWidth={4} strokeLinecap="round" />
      <circle cx={x} cy={y} r={9} fill={C.banana} stroke={C.forest} strokeWidth={4} />
      <rect x={tx - (tx > x ? 0 : w)} y={ty - size * 0.8} width={w} height={size * 1.55} rx={size * 0.5} fill={dark ? C.forest : C.card} stroke={C.forest} strokeWidth={3} />
      <text x={tx - (tx > x ? 0 : w) + w / 2} y={ty + size * 0.28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={dark ? C.paper : C.forest}>
        {text}
      </text>
    </g>
  );
};

/* ===================== HEAD, side cut-away ===================== */
export type HeadProps = {
  w?: number;
  irr?: number; // 0..1 irritant particles approaching the nose
  aff?: number; // 0..1 afferent signal travelling nose -> medulla
  cns?: number; // 0..1 medulla glow
  eff?: number; // 0..1 efferent signals out of medulla
  palate?: number; // 0 open .. 1 sealed against pharynx wall
  glot?: number; // 0 closed .. 1 open
  blast?: number; // 0..1 explosive exhalation
  inh?: number; // 0..1 inhalation arrows
  eye?: number; // 0 open .. 1 closed (eye drawn only when eyeShow)
  eyeShow?: boolean;
  lab?: Record<string, number>; // label key -> 0..1
  glow?: string; // region to pulse: "nasal" | "medulla" | "palate" | "larynx"
};

export const Head: React.FC<HeadProps> = ({ w = 700, irr = 0, aff = 0, cns = 0, eff = 0, palate = 0, glot = 1, blast = 0, inh = 0, eye = 0, eyeShow = false, lab = {}, glow }) => {
  const t = useT();
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const tip = { x: lerp(428, 397, palate), y: lerp(522, 448, palate) };
  const g = (k: string) => (glow === k ? 0.55 + 0.45 * pulse : 0);
  // irritant particles
  const parts = Array.from({ length: 14 }, (_, i) => {
    const s = (i * 0.137) % 1;
    const p = Math.max(0, Math.min(1, irr * 1.25 - s * 0.25));
    const x0 = 690 + (i % 5) * 28, y0 = 360 + ((i * 53) % 110);
    const x = lerp(x0, 560 - (i % 4) * 22, p);
    const y = lerp(y0, 428 + ((i * 17) % 40) - 8, p);
    return { x, y, o: p > 0 && p < 1 ? 1 : p >= 1 ? 1 : 0, r: 5 + (i % 3) * 2 };
  });
  const lidY = lerp(262, 300, eye);
  return (
    <svg width={w} height={(w * 780) / 700} viewBox="0 0 700 780" style={{ overflow: "visible" }}>
      {/* skin silhouette */}
      <path
        d="M 130 330 C 120 160, 240 50, 390 55 C 520 60, 585 140, 588 250 L 598 318 C 608 352, 648 392, 672 428 C 678 444, 662 456, 640 458 L 604 462 C 608 478, 618 486, 608 498 C 618 510, 610 522, 600 528 C 604 548, 592 578, 560 594 L 510 612 C 470 628, 440 640, 432 664 L 432 780 L 190 780 L 200 640 C 150 560, 118 450, 130 330 Z"
        fill={SKIN}
        stroke={C.forest}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* cerebrum + cerebellum */}
      <path d="M 190 300 C 170 170, 270 90, 390 95 C 490 100, 545 170, 540 260 C 535 300, 500 322, 440 330 L 250 335 C 215 335, 195 322, 190 300 Z" fill={BRAIN} stroke="#B97887" strokeWidth={4} />
      <path d="M 250 140 C 290 170, 280 210, 320 215 M 330 120 C 360 150, 350 200, 400 200 M 420 130 C 450 160, 440 210, 490 215 M 230 230 C 270 250, 290 280, 330 270 M 380 250 C 420 270, 460 260, 500 280" fill="none" stroke="#C98D9C" strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={240} cy={372} rx={66} ry={40} fill="#D9A0AE" stroke="#B97887" strokeWidth={4} />
      {/* brainstem + cord */}
      <path d="M 305 335 L 375 335 C 395 375, 392 400, 372 420 L 362 470 L 352 560 L 342 780 L 296 780 L 306 560 L 316 470 C 296 420, 292 380, 305 335 Z" fill={BSTEM} stroke="#B97887" strokeWidth={4} />
      <path d="M 316 438 L 364 438 L 358 520 L 312 520 Z" fill={HOT} opacity={cns * (0.55 + 0.45 * pulse) + g("medulla")} />
      <path d="M 316 438 L 364 438 L 358 520 L 312 520 Z" fill="none" stroke={C.forest} strokeWidth={3} strokeDasharray="8 6" opacity={lab.medulla ? 1 : 0} />
      {/* pharynx */}
      <path d="M 458 396 L 392 402 L 392 650 L 446 650 L 446 520 L 458 484 Z" fill={MUC} stroke={MUCD} strokeWidth={3} />
      {/* nasal cavity */}
      <path d="M 630 452 C 600 398, 560 372, 505 380 L 458 396 L 458 478 L 560 480 L 626 462 Z" fill={MUC} stroke={MUCD} strokeWidth={3} />
      <path d="M 630 452 C 600 398, 560 372, 505 380 L 458 396 L 458 478 L 560 480 L 626 462 Z" fill={HOT} opacity={g("nasal") * 0.5} />
      {[
        "M 470 402 C 510 394, 540 398, 556 412",
        "M 470 430 C 520 420, 560 426, 584 442",
        "M 470 458 C 520 450, 570 454, 606 468",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke={MUCD} strokeWidth={12} strokeLinecap="round" />
      ))}
      {/* hard palate + mouth + tongue */}
      <path d="M 612 478 L 458 484" stroke="#EBCBA3" strokeWidth={14} strokeLinecap="round" />
      <path d="M 604 496 L 462 494 L 446 540 C 470 574, 548 578, 598 542 Z" fill="#E9908A" stroke="#B85F59" strokeWidth={3} />
      <path d="M 590 520 C 540 505, 490 510, 462 540 C 480 566, 540 566, 588 540 Z" fill="#E27B78" />
      {/* soft palate + uvula */}
      <path d={`M 458 482 C 446 486, ${tip.x + 14} ${tip.y - 24}, ${tip.x} ${tip.y}`} fill="none" stroke="#D96A6A" strokeWidth={17} strokeLinecap="round" />
      <ellipse cx={tip.x} cy={tip.y + 6} rx={7} ry={11} fill="#C95757" />
      <path d={`M 458 482 C 446 486, ${tip.x + 14} ${tip.y - 24}, ${tip.x} ${tip.y}`} fill="none" stroke={HOT} strokeWidth={17} strokeLinecap="round" opacity={g("palate") * 0.6} />
      {/* larynx + trachea */}
      <rect x={400} y={606} width={44} height={86} rx={12} fill="#EBD9A8" stroke={C.forest} strokeWidth={4} />
      <rect x={412} y={612} width={20} height={74} rx={7} fill="#7A2E2E" />
      <path d="M 412 650 L 412 650 M 432 650" stroke="#fff" />
      <rect x={412} y={648} width={lerp(10, 2, glot) } height={6} fill="#fff" />
      <rect x={432 - lerp(10, 2, glot)} y={648} width={lerp(10, 2, glot)} height={6} fill="#fff" />
      <rect x={400} y={606} width={44} height={86} rx={12} fill={HOT} opacity={g("larynx") * 0.55} />
      <path d="M 438 600 C 452 592, 462 580, 458 566 C 452 580, 440 588, 428 596 Z" fill="#E7D08A" stroke={C.forest} strokeWidth={3} />
      <rect x={410} y={692} width={24} height={90} fill="#7A2E2E" />
      {[704, 722, 740, 758].map((y) => (
        <rect key={y} x={405} y={y} width={34} height={7} rx={3.5} fill="#EBD9A8" stroke={C.forest} strokeWidth={2} />
      ))}
      {/* eye */}
      {eyeShow && (
        <g>
          <ellipse cx={548} cy={282} rx={42} ry={30} fill="#fff" stroke={C.forest} strokeWidth={5} />
          <circle cx={566} cy={284} r={19} fill="#2E7BB5" />
          <circle cx={568} cy={284} r={9} fill="#0b1a24" />
          <clipPath id="eyeclip">
            <ellipse cx={548} cy={282} rx={43} ry={31} />
          </clipPath>
          <rect x={500} y={lidY - 40} width={100} height={40 + (lidY - 262) * 0.02} fill={SKIN} clipPath="url(#eyeclip)" />
          <path d={`M 505 ${lidY} C 530 ${lidY + 10}, 565 ${lidY + 10}, 592 ${lidY}`} fill="none" stroke={C.forest} strokeWidth={6} strokeLinecap="round" opacity={eye > 0.05 ? 1 : 0} />
          <path d="M 510 244 C 535 232, 570 232, 592 246" fill="none" stroke={C.forest} strokeWidth={7} strokeLinecap="round" opacity={eye < 0.05 ? 1 : 0} />
        </g>
      )}
      {/* inhale arrows */}
      {inh > 0 &&
        [0, 1, 2].map((i) => {
          const ph = (t * 1.3 + i / 3) % 1;
          return <path key={i} d={`M ${690 - ph * 120} ${440 + i * 10 - 10} l -34 0 m 12 -10 l -12 10 l 12 10`} fill="none" stroke="#1B6BFF" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={inh * Math.sin(ph * Math.PI)} />;
        })}
      {/* blast */}
      {blast > 0 &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const ph = (blast * 1.4 + i * 0.07) % 1;
          const len = 60 + blast * 150;
          const y = 436 + (i - 2.5) * 11;
          const x = 668 + ph * 120 + i * 9;
          return <line key={i} x1={x} y1={y} x2={x + len} y2={y + (i - 2.5) * 6 * ph} stroke="#1B6BFF" strokeWidth={7} strokeLinecap="round" opacity={blast * (1 - ph * 0.6)} />;
        })}
      {blast > 0 &&
        Array.from({ length: 16 }, (_, i) => {
          const ph = Math.min(1, blast * 1.15);
          const a = (i % 8) / 8 - 0.5;
          return <circle key={i} cx={690 + ph * (70 + (i % 5) * 36)} cy={440 + a * 160 * ph} r={3 + (i % 3)} fill="#1B6BFF" opacity={0.75 * (1 - ph * 0.5) * blast} />;
        })}
      {/* irritant particles */}
      {parts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i % 3 === 0 ? "#8B5A2B" : i % 3 === 1 ? "#E8B923" : "#6B8E23"} stroke={C.forest} strokeWidth={2} opacity={p.o} />
      ))}
      {/* afferent path */}
      {aff > 0 && (
        <g>
          <path d="M 548 396 C 500 352, 420 372, 366 468" fill="none" stroke={C.forest} strokeWidth={14} strokeLinecap="round" opacity={0.25} pathLength={1} />
          <path d="M 548 396 C 500 352, 420 372, 366 468" fill="none" stroke={HOT} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${aff} 2`} />
          <circle cx={lerp(548, 366, aff)} cy={lerp(396, 468, aff)} r={0} />
        </g>
      )}
      {/* efferent */}
      {eff > 0 && (
        <g>
          {[
            "M 354 500 C 380 540, 410 520, 424 506",
            "M 336 540 L 330 770",
          ].map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke={C.forest} strokeWidth={14} strokeLinecap="round" opacity={0.25} pathLength={1} />
              <path d={d} fill="none" stroke="#FF6A00" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${eff} 2`} />
            </g>
          ))}
        </g>
      )}
      {/* labels */}
      <Lab x={572} y={426} tx={650} ty={300} text="Nasal cavity" k={lab.nasal ?? 0} size={28} />
      <Lab x={520} y={400} tx={640} ty={350} text="Conchae" k={lab.conchae ?? 0} size={28} />
      <Lab x={428} y={470} tx={250} ty={470} text="Nasopharynx" k={lab.nasopharynx ?? 0} size={28} />
      <Lab x={428} y={512} tx={250} ty={560} text="Soft palate" k={lab.palate ?? 0} size={28} />
      <Lab x={424} y={534} tx={250} ty={610} text="Uvula" k={lab.uvula ?? 0} size={28} />
      <Lab x={422} y={652} tx={250} ty={680} text="Glottis" k={lab.glottis ?? 0} size={28} />
      <Lab x={346} y={480} tx={160} ty={440} text="Medulla" k={lab.medulla ?? 0} size={28} />
      <Lab x={500} y={372} tx={560} ty={170} text="Olfactory patch" k={lab.olf ?? 0} size={28} />
      <Lab x={380} y={444} tx={160} ty={250} text="Trigeminal nerve (V)" k={lab.trig ?? 0} size={28} />
      <Lab x={428} y={668} tx={160} ty={700} text="Larynx" k={lab.larynx ?? 0} size={28} />
      <Lab x={560} y={284} tx={620} ty={170} text="Eye" k={lab.eye ?? 0} size={28} />
    </svg>
  );
};

/* ===================== NOSE, coronal cross-section ===================== */
export const NoseZoom: React.FC<{ w?: number; hiC?: number; hiM?: number; k?: Record<string, number>; ethmoid?: number }> = ({ w = 760, hiC = -1, hiM = -1, k = {}, ethmoid = 0 }) => {
  const t = useT();
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const ys = [190, 290, 410];
  const ext = [95, 120, 145];
  const th = [34, 38, 40];
  const side = (m: 1 | -1) => {
    const x0 = m === 1 ? 140 : 620;
    return ys.map((y, i) => {
      const x1 = x0 + m * ext[i];
      const col = i === 2 ? (ethmoid > 0 ? C.matchaLight : "#D9C79A") : ethmoid > 0 ? C.banana : "#D9C79A";
      const on = hiC === i;
      return (
        <g key={i}>
          <path
            d={`M ${x0} ${y - th[i] / 2} C ${x0 + m * ext[i] * 0.6} ${y - th[i] / 2 - 8}, ${x1 + m * 18} ${y - th[i] / 2}, ${x1 + m * 14} ${y + 6} C ${x1 + m * 4} ${y + th[i] / 2 + 10}, ${x0 + m * ext[i] * 0.5} ${y + th[i] / 2 + 6}, ${x0} ${y + th[i] / 2 + 6} Z`}
            fill={on ? HOT : col}
            stroke={C.forest}
            strokeWidth={on ? 7 : 4}
            opacity={on ? 0.6 + 0.4 * pulse : 1}
          />
          <path
            d={`M ${x0 + m * 6} ${y + th[i] / 2 + 12} C ${x0 + m * ext[i] * 0.5} ${y + th[i] / 2 + 12}, ${x1 - m * 20} ${y + th[i] / 2 + 28}, ${x1 - m * 20} ${y + th[i] / 2 + 52}`}
            fill="none"
            stroke="#1B6BFF"
            strokeWidth={hiM === i ? 10 : 0}
            strokeLinecap="round"
            opacity={0.5 + 0.5 * pulse}
          />
        </g>
      );
    });
  };
  return (
    <svg width={w} height={(w * 640) / 760} viewBox="0 0 760 640" style={{ overflow: "visible" }}>
      <path d="M 90 100 C 90 40, 670 40, 670 100 L 690 540 C 690 580, 70 580, 70 540 Z" fill="#EDE3C8" stroke={C.forest} strokeWidth={6} />
      <path d="M 140 110 L 360 110 L 360 520 L 140 520 Z" fill="#FBE0DB" stroke={MUCD} strokeWidth={4} />
      <path d="M 400 110 L 620 110 L 620 520 L 400 520 Z" fill="#FBE0DB" stroke={MUCD} strokeWidth={4} />
      <rect x={360} y={100} width={40} height={430} fill="#fff" stroke={C.forest} strokeWidth={4} />
      <path d="M 140 520 L 360 520 M 400 520 L 620 520" stroke={MUCD} strokeWidth={14} strokeLinecap="round" />
      {side(1)}
      {side(-1)}
      <Lab x={190} y={190} tx={-10} ty={90} text="Superior concha" k={k.c0 ?? 0} size={30} />
      <Lab x={205} y={290} tx={-10} ty={290} text="Middle concha" k={k.c1 ?? 0} size={30} />
      <Lab x={225} y={410} tx={-10} ty={470} text="Inferior concha" k={k.c2 ?? 0} size={30} />
      <Lab x={380} y={300} tx={420} ty={600} text="Nasal septum" k={k.sep ?? 0} size={30} />
      <Lab x={255} y={240} tx={-10} ty={170} text="Meatus" k={k.m ?? 0} size={30} />
      <Lab x={500} y={190} tx={780} ty={90} text="Ethmoid" k={k.eth ?? 0} size={30} />
      <Lab x={520} y={410} tx={780} ty={470} text="Own bone" k={k.own ?? 0} size={30} />
    </svg>
  );
};

/* ===================== EPITHELIUM with cilia + mucus ===================== */
export const Epithelium: React.FC<{ w?: number; slow?: number; k?: Record<string, number> }> = ({ w = 900, slow = 0, k = {} }) => {
  const t = useT();
  const sp = lerp(1, 0.25, slow);
  const cells = Array.from({ length: 9 }, (_, i) => ({ x: 50 + i * 95, goblet: i === 2 || i === 6, h: 150 + ((i * 37) % 40) }));
  const dust = Array.from({ length: 5 }, (_, i) => ({ x0: 900 - ((t * 38 * sp + i * 190) % 960), y: 205 + (i % 2) * 20 }));
  return (
    <svg width={w} height={(w * 560) / 900} viewBox="0 0 900 560" style={{ overflow: "visible" }}>
      <rect x={0} y={380} width={900} height={180} rx={24} fill="#F2D4C0" stroke={C.forest} strokeWidth={5} />
      {cells.map((c, i) => (
        <g key={i}>
          {c.goblet ? (
            <>
              <path d={`M ${c.x - 28} 395 L ${c.x + 28} 395 L ${c.x + 22} 520 L ${c.x - 22} 520 Z`} fill="#BFD7F0" stroke={C.forest} strokeWidth={3} />
              <path d={`M ${c.x - 34} 335 C ${c.x - 34} 395, ${c.x + 34} 395, ${c.x + 34} 335 C ${c.x + 20} 322, ${c.x - 20} 322, ${c.x - 34} 335 Z`} fill="#CFE6F7" stroke={C.forest} strokeWidth={3} />
              <circle cx={c.x} cy={440} r={10} fill="#7A8FB5" />
              {[0, 1, 2].map((j) => {
                const ph = (t * 0.7 + j / 3 + i) % 1;
                return <circle key={j} cx={c.x + (j - 1) * 14} cy={330 - ph * 40} r={7 * (1 - ph * 0.4)} fill="#CFE6F7" stroke="#7A8FB5" strokeWidth={2} opacity={1 - ph} />;
              })}
            </>
          ) : (
            <>
              <path d={`M ${c.x - 32} 520 L ${c.x - 20} 395 L ${c.x + 20} 395 L ${c.x + 32} 520 Z`} fill="#F4A9A0" stroke={C.forest} strokeWidth={3} />
              <ellipse cx={c.x} cy={475 - (i % 3) * 22} rx={13} ry={17} fill="#9A4B6B" />
              {Array.from({ length: 4 }, (_, j) => {
                const bx = c.x - 18 + j * 12;
                const ang = Math.sin(t * 7 * sp + i * 0.9 + j * 0.6) * 0.5;
                const L = 85;
                return <line key={j} x1={bx} y1={395} x2={bx + Math.sin(ang) * L} y2={395 - Math.cos(ang) * L} stroke={C.forest} strokeWidth={5} strokeLinecap="round" />;
              })}
            </>
          )}
        </g>
      ))}
      <rect x={0} y={235} width={900} height={52} rx={26} fill="#E8D77A" opacity={0.55} />
      {dust.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y + 20} r={11 + (i % 2) * 4} fill={i % 2 ? "#8B5A2B" : "#6B8E23"} stroke={C.forest} strokeWidth={3} />
      ))}
      <g opacity={ramp(t, 0, 0.1)}>
        <path d="M 800 150 L 600 150" stroke={C.forest} strokeWidth={8} strokeLinecap="round" markerEnd="url(#arr)" />
      </g>
      <defs>
        <marker id="arr" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto">
          <path d="M 0 0 L 6 3 L 0 6 Z" fill={C.forest} />
        </marker>
      </defs>
      <text x={700} y={118} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.forest}>
        toward the throat
      </text>
      <Lab x={150} y={300} tx={190} ty={60} text="Cilia" k={k.cilia ?? 0} size={30} />
      <Lab x={420} y={262} tx={450} ty={160} text="Mucus + trapped dust" k={k.mucus ?? 0} size={30} />
      <Lab x={242} y={445} tx={300} ty={545} text="Goblet cell" k={k.goblet ?? 0} size={30} />
    </svg>
  );
};

/* ===================== TRIGEMINAL face ===================== */
export const TrigFace: React.FC<{ w?: number; hi?: number; nasal?: number; pills?: boolean }> = ({ w = 520, hi = -1, nasal = 0, pills = true }) => {
  const t = useT();
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const zone = (i: number, y0: number, y1: number, col: string) => (
    <clipPath id={`z${i}`}>
      <rect x={0} y={y0} width={520} height={y1 - y0} />
    </clipPath>
  );
  const cols = ["#F2D14E", "#8FA86A", "#E8796B"];
  const ys: [number, number][] = [
    [40, 270],
    [270, 450],
    [450, 640],
  ];
  return (
    <svg width={w} height={(w * 660) / 520} viewBox="0 0 520 660" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id="face">
          <path d="M 260 30 C 120 30, 70 140, 80 300 C 90 470, 160 620, 260 640 C 360 620, 430 470, 440 300 C 450 140, 400 30, 260 30 Z" />
        </clipPath>
      </defs>
      {ys.map(([a, b], i) => (
        <rect key={i} x={0} y={a} width={520} height={b - a} fill={cols[i]} opacity={hi === i ? 0.75 + 0.25 * pulse : hi < 0 ? 0.7 : 0.25} clipPath="url(#face)" />
      ))}
      <path d="M 260 30 C 120 30, 70 140, 80 300 C 90 470, 160 620, 260 640 C 360 620, 430 470, 440 300 C 450 140, 400 30, 260 30 Z" fill="none" stroke={C.forest} strokeWidth={7} />
      <ellipse cx={190} cy={235} rx={36} ry={20} fill="#fff" stroke={C.forest} strokeWidth={5} />
      <ellipse cx={330} cy={235} rx={36} ry={20} fill="#fff" stroke={C.forest} strokeWidth={5} />
      <circle cx={190} cy={235} r={10} fill="#2E7BB5" />
      <circle cx={330} cy={235} r={10} fill="#2E7BB5" />
      <path d="M 260 250 C 250 320, 230 340, 245 365 C 255 375, 265 375, 275 365 C 290 340, 270 320, 260 250" fill="none" stroke={C.forest} strokeWidth={6} strokeLinecap="round" />
      <path d="M 205 480 C 240 505, 280 505, 315 480" fill="none" stroke={C.forest} strokeWidth={7} strokeLinecap="round" />
      <circle cx={260} cy={345} r={26 + 6 * pulse} fill="none" stroke="#E31B23" strokeWidth={8} opacity={nasal} />
      {(pills ? [
        { y: 150, t: "V1 Ophthalmic", i: 0 },
        { y: 360, t: "V2 Maxillary", i: 1 },
        { y: 545, t: "V3 Mandibular", i: 2 },
      ] : []).map((z) => (
        <g key={z.i} opacity={hi < 0 || hi === z.i ? 1 : 0.45}>
          <rect x={470} y={z.y - 24} width={z.t.length * 15 + 30} height={48} rx={24} fill={C.forest} />
          <text x={485} y={z.y + 10} fontFamily={FONT} fontWeight={800} fontSize={27} fill={C.paper}>
            {z.t}
          </text>
        </g>
      ))}
    </svg>
  );
};

/* ===================== NEURON CHAIN (sneeze neurons -> NMB -> medulla) ===================== */
export const NeuronChain: React.FC<{ w?: number; fire?: number; nmb?: number; lit?: number }> = ({ w = 1200, fire = 0, nmb = 0, lit = 0 }) => {
  const t = useT();
  return (
    <svg width={w} height={(w * 440) / 1200} viewBox="0 0 1200 440" style={{ overflow: "visible" }}>
      {/* irritant */}
      <circle cx={70} cy={140 - 40 * (1 - fire)} r={20} fill="#8B5A2B" stroke={C.forest} strokeWidth={4} opacity={Math.min(1, fire * 3)} />
      {/* nasal neuron */}
      <path d="M 100 190 C 160 170, 220 170, 260 215 L 260 255 C 220 300, 160 290, 110 250 Z" fill="#CFE6F7" stroke={C.forest} strokeWidth={5} />
      <circle cx={190} cy={225} r={26} fill="#7A8FB5" />
      <path d="M 260 235 L 560 235" stroke={C.forest} strokeWidth={14} strokeLinecap="round" />
      <path d="M 260 235 L 560 235" stroke={HOT} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${fire} 2`} />
      {/* terminal */}
      <circle cx={590} cy={235} r={34} fill="#CFE6F7" stroke={C.forest} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, i) => {
        const ph = Math.max(0, Math.min(1, nmb * 1.3 - i * 0.06));
        const y = 205 + i * 10;
        return <circle key={i} cx={lerp(620, 780, ph)} cy={y + Math.sin(t * 4 + i) * 4} r={8} fill="#E31B23" stroke={C.forest} strokeWidth={2} opacity={ph > 0 && ph < 1 ? 1 : 0} />;
      })}
      {/* brainstem neuron */}
      <path d="M 790 150 C 900 130, 1010 140, 1100 190 L 1110 280 C 1010 330, 900 330, 790 300 Z" fill={BSTEM} stroke={C.forest} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M 790 ${185 + i * 36} l 22 -12 l 0 24 Z`} fill={lit > 0.3 ? HOT : "#fff"} stroke={C.forest} strokeWidth={3} />
      ))}
      <circle cx={960} cy={225} r={34} fill={lit > 0.3 ? HOT : "#fff"} stroke={C.forest} strokeWidth={5} opacity={0.6 + 0.4 * lit} />
      <text x={180} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.forest}>
        Sneeze neuron
      </text>
      <text x={670} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#E31B23" opacity={ramp(t, 0, 0.01) * Math.min(1, nmb * 4)}>
        neuromedin B
      </text>
      <text x={1010} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.forest} opacity={Math.min(1, lit * 4)}>
        Brainstem neuron
      </text>
    </svg>
  );
};

/* ===================== REFLEX ARC chain ===================== */
export const ArcChain: React.FC<{ names: string[]; subs: string[]; n: number; pulse?: number; w?: number; hot?: number }> = ({ names, subs, n, pulse = -1, w = 1740, hot = -1 }) => {
  const t = useT();
  const bw = 290, gap = (w - names.length * bw) / (names.length - 1);
  return (
    <svg width={w} height={340} viewBox={`0 0 ${w} 340`} style={{ overflow: "visible" }}>
      {names.map((nm, i) => {
        const x = i * (bw + gap);
        const p = ramp(n, i, i + 0.6);
        const on = hot === i;
        return (
          <g key={i} opacity={p} transform={`translate(0 ${(1 - p) * 30})`}>
            {i > 0 && <path d={`M ${x - gap + 8} 170 L ${x - 8} 170 m -16 -14 l 16 14 l -16 14`} fill="none" stroke={C.forest} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
            <rect x={x} y={50} width={bw} height={240} rx={34} fill={on ? C.banana : i === 2 ? C.forest : C.card} stroke={C.forest} strokeWidth={5} />
            <text x={x + bw / 2} y={98} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={25} fill={i === 2 && !on ? C.banana : C.matcha} letterSpacing={2}>
              {i + 1}
            </text>
            <text x={x + bw / 2} y={158} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={i === 2 && !on ? C.paper : C.forest}>
              {nm.split("|")[0]}
            </text>
            <text x={x + bw / 2} y={202} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={i === 2 && !on ? C.paper : C.forest}>
              {nm.split("|")[1] ?? ""}
            </text>
            <text x={x + bw / 2} y={256} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={i === 2 && !on ? C.banana : C.matchaDark}>
              {subs[i]}
            </text>
          </g>
        );
      })}
      {pulse >= 0 && (<g><line x1={bw / 2} y1={318} x2={w - bw / 2} y2={318} stroke={C.line} strokeWidth={8} strokeLinecap="round" /><circle cx={lerp(bw / 2, w - bw / 2, Math.min(1, pulse))} cy={318} r={16} fill="#E31B23" stroke="#fff" strokeWidth={5} /></g>)}
    </svg>
  );
};

/* ===================== BRAINSTEM sagittal ===================== */
export const Brainstem: React.FC<{ w?: number; sez?: number; cvrg?: number; flow?: number; out?: number; k?: Record<string, number> }> = ({ w = 640, sez = 0, cvrg = 0, flow = 0, out = 0, k = {} }) => {
  const t = useT();
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <svg width={w} height={(w * 700) / 640} viewBox="0 0 640 700" style={{ overflow: "visible" }}>
      <path d="M 200 40 L 400 40 C 440 120, 450 200, 420 250 C 470 300, 440 340, 405 360 L 390 560 L 380 700 L 270 700 L 262 560 C 250 440, 255 380, 235 330 C 200 260, 200 150, 200 40 Z" fill={BSTEM} stroke="#B97887" strokeWidth={6} />
      <path d="M 235 330 L 405 360" stroke="#B97887" strokeWidth={3} strokeDasharray="10 8" />
      <text x={330} y={280} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.forest} opacity={0.7}>
        Pons
      </text>
      {/* dorsal = back (left), ventral = front (right) */}
      <rect x={252} y={400} width={46} height={150} rx={23} fill={HOT} stroke={C.forest} strokeWidth={5} opacity={0.35 + 0.65 * sez + 0.2 * sez * pulse} />
      <rect x={346} y={410} width={46} height={150} rx={23} fill="#FF6A00" stroke={C.forest} strokeWidth={5} opacity={0.35 + 0.65 * cvrg + 0.2 * cvrg * pulse} />
      <path d="M 275 400 L 275 330" stroke={C.forest} strokeWidth={5} opacity={0} />
      {/* trigeminal input */}
      <path d="M 10 300 C 100 300, 160 380, 252 430" fill="none" stroke={C.forest} strokeWidth={14} strokeLinecap="round" opacity={0.25} pathLength={1} />
      <path d="M 10 300 C 100 300, 160 380, 252 430" fill="none" stroke={HOT} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.min(1, flow * 2)} 2`} />
      {/* SEZ -> cVRG */}
      <path d="M 298 470 C 320 440, 330 440, 346 470" fill="none" stroke={C.forest} strokeWidth={14} strokeLinecap="round" opacity={0.25} pathLength={1} />
      <path d="M 298 470 C 320 440, 330 440, 346 470" fill="none" stroke="#FF6A00" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0, Math.min(1, flow * 2 - 1))} 2`} />
      {/* outputs */}
      {[
        { d: "M 392 500 C 470 500, 520 470, 600 440", l: "Soft palate" },
        { d: "M 392 540 C 470 560, 520 590, 600 600", l: "Breathing muscles" },
      ].map((o, i) => (
        <g key={i} opacity={out > 0 ? 1 : 0}>
          <path d={o.d} fill="none" stroke={C.forest} strokeWidth={14} strokeLinecap="round" opacity={0.25} pathLength={1} />
          <path d={o.d} fill="none" stroke="#FF6A00" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${out} 2`} />
        </g>
      ))}
      <Lab x={30} y={308} tx={20} ty={180} text="Trigeminal nerve in" k={k.in ?? 0} size={28} />
      <Lab x={275} y={470} tx={20} ty={560} text="Sneeze-evoking zone" k={k.sez ?? 0} size={28} />
      <Lab x={369} y={555} tx={400} ty={640} text="Caudal ventral resp. group" k={k.cvrg ?? 0} size={26} />
      <text x={250} y={690} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.matcha}>← dorsal (back)</text>
      <text x={400} y={690} textAnchor="start" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.matcha}>ventral (front) →</text>
      <text x={610} y={425} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.forest} opacity={out}>Soft palate</text>
      <text x={610} y={620} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.forest} opacity={out}>Breathing muscles</text>
      <text x={392} y={30} textAnchor="start" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.matcha} opacity={0}>
        ventral
      </text>
      <path d="M 440 395 L 452 395 L 452 600 L 440 600" fill="none" stroke={C.forest} strokeWidth={5} strokeLinecap="round" opacity={k.med ?? 0} />
      <text x={470} y={510} fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.forest} opacity={k.med ?? 0}>Medulla</text>
      <text x={330} y={150} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.forest} opacity={0.55}>Midbrain</text>
    </svg>
  );
};

/* ===================== TORSO: lungs + diaphragm ===================== */
export const Torso: React.FC<{ w?: number; br?: number; nerve?: number; k?: Record<string, number> }> = ({ w = 560, br = 0, nerve = 0, k = {} }) => {
  const t = useT();
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const dy = lerp(0, 46, br); // diaphragm descends and flattens
  const ls = lerp(0.9, 1.1, br);
  return (
    <svg width={w} height={(w * 700) / 560} viewBox="0 0 560 700" style={{ overflow: "visible" }}>
      <path d="M 120 20 C 30 60, 20 200, 40 340 C 52 440, 90 600, 120 680 L 440 680 C 470 600, 508 440, 520 340 C 540 200, 530 60, 440 20 Z" fill={SKIN} stroke={C.forest} strokeWidth={6} />
      {/* ribs */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M 280 ${60 + i * 52} C 170 ${60 + i * 52}, 80 ${88 + i * 52}, 74 ${150 + i * 48 + i * 4} M 280 ${60 + i * 52} C 390 ${60 + i * 52}, 480 ${88 + i * 52}, 486 ${150 + i * 48 + i * 4}`} fill="none" stroke="#EDE3C8" strokeWidth={14} strokeLinecap="round" opacity={0.9} />
      ))}
      {/* lungs */}
      <g transform={`translate(0 ${-8 * br})`}>
        <path d={`M 262 96 C 200 90, 110 130, 100 ${300 * ls - 20 * (ls - 1)} C 96 ${360 + 10 * ls}, 150 ${400 + dy * 0.8}, 262 ${410 + dy * 0.8} Z`} fill="#F5B6C0" stroke="#C47585" strokeWidth={5} />
        <path d={`M 298 96 C 360 90, 450 130, 460 ${300 * ls - 20 * (ls - 1)} C 464 ${360 + 10 * ls}, 410 ${400 + dy * 0.8}, 298 ${410 + dy * 0.8} Z`} fill="#F5B6C0" stroke="#C47585" strokeWidth={5} />
      </g>
      {/* diaphragm dome */}
      <path d={`M 62 430 C 120 ${380 + dy}, 220 ${360 + dy}, 280 ${360 + dy} C 340 ${360 + dy}, 440 ${380 + dy}, 498 430`} fill="none" stroke="#B5463C" strokeWidth={22} strokeLinecap="round" />
      <path d={`M 62 430 C 120 ${380 + dy}, 220 ${360 + dy}, 280 ${360 + dy} C 340 ${360 + dy}, 440 ${380 + dy}, 498 430`} fill="none" stroke={HOT} strokeWidth={22} strokeLinecap="round" opacity={k.dia ? 0.35 + 0.35 * pulse : 0} />
      {/* intercostals glow */}
      {k.ic ? [0, 1, 2, 3].map((i) => <ellipse key={i} cx={i % 2 ? 100 : 460} cy={170 + i * 60} rx={26} ry={12} fill={HOT} opacity={0.4 + 0.5 * pulse} stroke={C.forest} strokeWidth={3} />) : null}
      {/* phrenic nerves */}
      {nerve > 0 && (
        <g>
          {["M 250 0 C 210 120, 190 240, 200 " + (370 + dy), "M 310 0 C 350 120, 370 240, 360 " + (370 + dy)].map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke={C.forest} strokeWidth={12} strokeLinecap="round" opacity={0.25} pathLength={1} />
              <path d={d} fill="none" stroke="#FF6A00" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${nerve} 2`} />
            </g>
          ))}
        </g>
      )}
      <Lab x={280} y={364 + dy} tx={300} ty={600} text="Diaphragm" k={k.dia ?? 0} size={30} />
      <Lab x={100} y={230} tx={10} ty={300} text="Intercostals" k={k.ic ?? 0} size={30} />
      <Lab x={205} y={200} tx={30} ty={110} text="Phrenic nerve" k={k.ph ?? 0} size={28} />
    </svg>
  );
};

/* ===================== AIR GRAPH (schematic) ===================== */
export const AirGraph: React.FC<{ w?: number; p: number }> = ({ w = 1000, p }) => {
  const H0 = 460;
  // x positions: inhale 70..330, compress 330..560, exhale 560..940
  const inhale = "M 70 230 C 130 230, 150 330, 210 340 C 270 350, 300 300, 330 230";
  const comp = "M 330 230 L 560 230";
  const exh = "M 560 230 C 575 230, 590 60, 640 60 C 700 60, 720 200, 780 224 C 840 240, 900 230, 940 230";
  const seg = (d: string, a: number, b: number, col: string) => (
    <path d={d} fill="none" stroke={col} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${Math.max(0, Math.min(1, (p - a) / (b - a)))} 2`} />
  );
  return (
    <svg width={w} height={(w * H0) / 1000} viewBox={`0 0 1000 ${H0}`} style={{ overflow: "visible" }}>
      <rect x={20} y={10} width={960} height={430} rx={30} fill={C.card} stroke={C.line} strokeWidth={4} />
      <path d="M 70 230 L 960 230" stroke={C.forest} strokeWidth={3} strokeDasharray="8 8" />
      <path d="M 70 40 L 70 420" stroke={C.forest} strokeWidth={4} />
      <text x={90} y={52} fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.matcha}>air OUT</text>
      <text x={90} y={380} fontFamily={FONT} fontWeight={800} fontSize={26} fill="#1B6BFF">air IN</text>
      {[
        { a: 70, b: 330, n: "1 Inhale", c: "#1B6BFF" },
        { a: 330, b: 560, n: "2 Compress", c: "#F2A81D" },
        { a: 560, b: 940, n: "3 Explode", c: "#E31B23" },
      ].map((s, i) => (
        <g key={i} opacity={Math.min(1, Math.max(0, (p - i * 0.33) * 6))}>
          <rect x={s.a + 10} y={394} width={s.b - s.a - 20} height={0} />
          <text x={(s.a + s.b) / 2} y={424} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill={s.c}>
            {s.n}
          </text>
        </g>
      ))}
      {seg(inhale, 0, 0.33, "#1B6BFF")}
      {seg(comp, 0.33, 0.55, "#F2A81D")}
      {seg(exh, 0.55, 1, "#E31B23")}
      <g opacity={Math.min(1, Math.max(0, (p - 0.7) * 6))}>
        <text x={640} y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#E31B23">
          nearly 100 km/h
        </text>
      </g>
      <text x={960} y={34} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={20} fill={C.matchaDark} opacity={0.8}>
        schematic
      </text>
    </svg>
  );
};

/* ===================== SPEED DIAL ===================== */
export const SpeedDial: React.FC<{ w?: number; v: number }> = ({ w = 640, v }) => {
  const a = lerp(Math.PI, 0, v);
  const cx = 320, cy = 330, r = 250;
  return (
    <svg width={w} height={(w * 400) / 640} viewBox="0 0 640 400" style={{ overflow: "visible" }}>
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke={C.line} strokeWidth={46} strokeLinecap="round" />
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#E31B23" strokeWidth={46} strokeLinecap="round" pathLength={1} strokeDasharray={`${v} 2`} />
      <line x1={cx} y1={cy} x2={cx + Math.cos(a) * (r - 40)} y2={cy - Math.sin(a) * (r - 40)} stroke={C.forest} strokeWidth={14} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={24} fill={C.forest} />
      <text x={cx - r} y={cy + 46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.matcha}>0</text>
      <text x={cx + r} y={cy + 46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.matcha}>100</text>
      <text x={cx} y={cy - 70} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={86} fill={C.forest}>
        {Math.round(v * 99)}
      </text>
      <text x={cx} y={cy - 20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.matcha}>
        km/h
      </text>
    </svg>
  );
};

/* ===================== EYE with 6 muscles (front view, subject's left eye) ===================== */
export type EyeId = "sr" | "ir" | "mr" | "lr" | "so" | "io";
export const EyeMuscles: React.FC<{ w?: number; show?: EyeId[]; hl?: EyeId[]; q?: boolean; nolab?: boolean; k?: Partial<Record<EyeId, number>> }> = ({ w = 700, show = [], hl = [], q = false, nolab = false, k = {} }) => {
  const t = useT();
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  const col: Record<EyeId, string> = { sr: "#8FA86A", ir: "#8FA86A", mr: "#8FA86A", lr: "#E31B23", so: "#F2D14E", io: "#8FA86A" };
  const nm: Record<EyeId, string> = { sr: "Superior rectus", ir: "Inferior rectus", mr: "Medial rectus", lr: "Lateral rectus", so: "Superior oblique", io: "Inferior oblique" };
  const cx = 340, cy = 320;
  const m = (id: EyeId, d: string, lx: number, ly: number, anchor: "start" | "end" | "middle") => {
    const vis = show.includes(id) || hl.includes(id);
    const on = hl.includes(id);
    const p = k[id] ?? (vis ? 1 : 0);
    if (p <= 0.01) return null;
    return (
      <g key={id} opacity={p}>
        <path d={d} fill="none" stroke={C.forest} strokeWidth={on ? 46 : 38} strokeLinecap="round" />
        <path d={d} fill="none" stroke={on ? HOT : col[id]} strokeWidth={on ? 36 : 30} strokeLinecap="round" opacity={on ? 0.7 + 0.3 * pulse : 1} />
        {!nolab && (
          <text x={lx} y={ly} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={27} fill={C.forest}>
            {nm[id]}
          </text>
        )}
      </g>
    );
  };
  return (
    <svg width={w} height={(w * 640) / 700} viewBox="0 0 700 640" style={{ overflow: "visible" }}>
      <ellipse cx={cx} cy={cy} rx={310} ry={285} fill="#F7E3D2" stroke={C.forest} strokeWidth={5} opacity={0.6} />
      {m("sr", `M ${cx} ${cy - 120} L ${cx} ${cy - 235}`, cx, cy - 262, "middle")}
      {m("ir", `M ${cx} ${cy + 120} L ${cx} ${cy + 235}`, cx, cy + 275, "middle")}
      {m("mr", `M ${cx - 120} ${cy} L ${cx - 230} ${cy}`, cx - 295, cy - 40, "middle")}
      {m("lr", `M ${cx + 120} ${cy} L ${cx + 230} ${cy}`, cx + 295, cy - 40, "middle")}
      {m("so", `M ${cx - 150} ${cy - 150} C ${cx - 60} ${cy - 205}, ${cx + 30} ${cy - 175}, ${cx + 70} ${cy - 110}`, cx - 165, cy - 190, "end")}
      {m("io", `M ${cx - 150} ${cy + 150} C ${cx - 60} ${cy + 195}, ${cx + 30} ${cy + 165}, ${cx + 70} ${cy + 105}`, cx - 165, cy + 205, "end")}
      <circle cx={cx} cy={cy} r={125} fill="#fff" stroke={C.forest} strokeWidth={7} />
      <circle cx={cx} cy={cy} r={62} fill="#2E7BB5" stroke={C.forest} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={30} fill="#0b1a24" />
      <circle cx={cx - 16} cy={cy - 18} r={9} fill="#fff" opacity={0.9} />
      {q && (
        <text x={cx} y={cy + 28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={90} fill="#E31B23" stroke="#fff" strokeWidth={8} paintOrder="stroke">
          ?
        </text>
      )}
      <text x={cx + 300} y={cy + 90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.matcha} opacity={0.0}>
        lateral
      </text>
    </svg>
  );
};

/* ===================== droplets distance ruler ===================== */
export const Droplets: React.FC<{ w?: number; p: number }> = ({ w = 1000, p }) => {
  const t = useT();
  return (
    <svg width={w} height={(w * 300) / 1000} viewBox="0 0 1000 300" style={{ overflow: "visible" }}>
      <circle cx={70} cy={120} r={42} fill={SKIN} stroke={C.forest} strokeWidth={6} />
      <rect x={30} y={170} width={80} height={100} rx={30} fill="#9BB5D6" stroke={C.forest} strokeWidth={6} />
      <line x1={110} y1={250} x2={970} y2={250} stroke={C.forest} strokeWidth={6} />
      {[0, 2, 4, 6, 8].map((m, i) => (
        <g key={m}>
          <line x1={110 + m * 100} y1={240} x2={110 + m * 100} y2={262} stroke={C.forest} strokeWidth={5} />
          <text x={110 + m * 100} y={292} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.forest}>
            {m} m
          </text>
        </g>
      ))}
      {Array.from({ length: 40 }, (_, i) => {
        const r1 = ((i * 0.6180339) % 1);
        const reach = 0.25 + r1 * 0.75;
        const x = 112 + Math.min(1, p / reach) * reach * 780;
        const y = 120 + Math.sin(i * 2.1) * 70 * Math.min(1, p) + (p > reach ? Math.sin(t * 2 + i) * 4 : 0);
        return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#1B6BFF" opacity={0.85 * Math.min(1, p * 5)} />;
      })}
    </svg>
  );
};

export const Glottis: React.FC<{ w?: number; open: number }> = ({ w = 360, open }) => {
  const g = lerp(6, 62, open);
  return (
    <svg width={w} height={w} viewBox="0 0 360 360" style={{ overflow: "visible" }}>
      <circle cx={180} cy={180} r={168} fill="#F4A9A0" stroke={C.forest} strokeWidth={8} />
      <path d={`M 70 70 C 110 90, ${180 - g} 150, ${180 - g} 300 L 180 300 L 180 120 C 160 110, 110 100, 70 70 Z`} fill="#fff" stroke={C.forest} strokeWidth={5} opacity={0} />
      <path d={`M 120 60 L ${180 - g / 2} 285 L 180 300 L ${180 - g / 2 - 8} 280 Z`} fill="#fff" stroke="none" opacity={0} />
      <path d={`M 112 56 C 130 150, ${180 - g} 230, ${180 - g} 300 L 150 318 C 130 220, 100 130, 112 56 Z`} fill="#fff" stroke={C.forest} strokeWidth={5} />
      <path d={`M 248 56 C 230 150, ${180 + g} 230, ${180 + g} 300 L 210 318 C 230 220, 260 130, 248 56 Z`} fill="#fff" stroke={C.forest} strokeWidth={5} />
      <path d={`M ${180 - g} 300 L ${180 + g} 300 L 180 120 Z`} fill="#7A2E2E" opacity={open > 0.05 ? 1 : 0.0} />
      <text x={180} y={348} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={0} fill={C.forest}>.</text>
    </svg>
  );
};

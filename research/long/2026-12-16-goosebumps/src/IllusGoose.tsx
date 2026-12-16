import React from "react";
import { C, FONT } from "./kit";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const bez = (p0: number[], p1: number[], p2: number[], p3: number[], s: number): number[] => {
  const u = 1 - s;
  return [0, 1].map((i) => u * u * u * p0[i] + 3 * u * u * s * p1[i] + 3 * u * s * s * p2[i] + s * s * s * p3[i]);
};

export const COL = {
  epi: "#F2C79B", epiLine: "#D49A63", derm1: "#FBE6CF", derm2: "#F4D3AE", hypo: "#FBE9A8", hypoCell: "#F6D56B",
  folli: "#E9C39A", hair: "#4B3326", muscle: "#D64B3E", muscleDark: "#8F2A22", nerve: "#F2D14E", gland: "#F0AE3C", stem: "#3FAE5B", sky: "#4FA8FF", ink: "#1F2A14",
};

/** label pill with leader line (SVG user space) */
export const Tag: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; o?: number; bg?: string; color?: string; size?: number; anchor?: "start" | "end" }> = ({ x, y, tx, ty, text, o = 1, bg = C.forest, color = C.paper, size = 30, anchor = "start" }) => {
  if (o <= 0.01) return null;
  const w = text.length * size * 0.63 + 30, h = size + 18;
  const rx = anchor === "start" ? tx : tx - w;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={anchor === "start" ? tx + 14 : tx - 14} y2={ty} stroke={bg} strokeWidth={4} strokeLinecap="round" />
      <circle cx={x} cy={y} r={7} fill={bg} stroke={C.paper} strokeWidth={3} />
      <rect x={rx} y={ty - h / 2} width={w} height={h} rx={h / 2} fill={bg} />
      <text x={rx + w / 2} y={ty + size * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

export type SkinProps = {
  w?: number;
  erect?: number; // 0 relaxed .. 1 goosebump
  hl?: string; // highlight key
  lab?: Record<string, number>; // label opacities
  nerve?: number; // 0..1 glow
  pulse?: number; // 0..1 travelling signal along nerve (<0 none)
  stem?: number; // show stem cells at bulge (0..1)
  link?: number; // nerve→stem-cell link (0..1)
  muscleOn?: number; // 1 normal, 0 removed
  showNerve?: boolean;
  fiber?: boolean;
  layersDim?: string; // dim everything except this layer: epi|derm|hypo
  airAura?: number;
};

export const SkinSection: React.FC<SkinProps> = ({ w = 1000, erect = 0, hl = "", lab = {}, nerve = 0, pulse = -1, stem = 0, link = 0, muscleOn = 1, showNerve = true, layersDim = "", airAura = 0 }) => {
  const Y0 = 210, EX = 520, D = 210, EH = 26;
  const th = (lerp(50, 8, erect) * Math.PI) / 180;
  const bulbY = Y0 + 12 + D, bulbX = EX - D * Math.tan(th);
  const ux = EX - bulbX, uy = Y0 - bulbY, ul = Math.hypot(ux, uy);
  const dx = ux / ul, dy = uy / ul; // unit vector bulb→exit
  const tip = [EX + dx * 180, Y0 + dy * 180];
  const P = (f: number) => [EX - (EX - bulbX) * f, Y0 + (bulbY - Y0) * f]; // along follicle from exit (f=0) to bulb (f=1)
  const bulge = P(0.5);
  const A = [EX + 190, Y0 + 56];
  const prof = (x: number) => erect * (-27 * Math.exp(-Math.pow((x - EX) / 70, 2)) + 10 * Math.exp(-Math.pow((x - EX) / 11, 2)));
  const xs: number[] = [];
  for (let x = 0; x <= 1000; x += 8) xs.push(x);
  const top = xs.map((x) => `${x},${Y0 + prof(x)}`).join(" ");
  const epiBot = [...xs].reverse().map((x) => `${x},${Y0 + EH + prof(x) * 0.8}`).join(" ");
  const dermTop = xs.map((x) => `${x},${Y0 + EH + prof(x) * 0.8}`).join(" ");
  const o = (k: string) => (layersDim && layersDim !== k ? 0.28 : 1);
  // muscle ribbon
  const mx = A[0] - bulge[0], my = A[1] - bulge[1], ml = Math.hypot(mx, my);
  const nx = -my / ml, ny = mx / ml;
  const thick = lerp(15, 27, erect);
  const mp = (s: number) => [bulge[0] + mx * s, bulge[1] + my * s];
  const spindle = (() => {
    const pts: number[][] = [], pts2: number[][] = [];
    for (let i = 0; i <= 16; i++) {
      const s = i / 16, tt = Math.sin(Math.PI * Math.pow(s, 0.85)) * thick;
      const p = mp(s);
      pts.push([p[0] + nx * tt, p[1] + ny * tt]);
      pts2.push([p[0] - nx * tt, p[1] - ny * tt]);
    }
    return [...pts, ...pts2.reverse()].map((p) => p.join(",")).join(" ");
  })();
  // nerve path (cubic): from deep right up to muscle middle
  const mid = mp(0.55);
  const n0 = [900, 700], n1 = [880, 520], n2 = [mid[0] + 150, mid[1] + 140], n3 = [mid[0] + 4, mid[1] + 6];
  const nervePath = `M${n0[0]},${n0[1]} C${n1[0]},${n1[1]} ${n2[0]},${n2[1]} ${n3[0]},${n3[1]}`;
  const lk = [bulge[0] + 8, bulge[1] + 4];
  const linkPath = `M${n3[0]},${n3[1]} Q${(n3[0] + lk[0]) / 2 + 20},${(n3[1] + lk[1]) / 2 + 30} ${lk[0]},${lk[1]}`;
  const dots = Array.from({ length: 4 }, (_, i) => clamp(pulse - i * 0.07));
  const gl = lab;
  const lp = (k: string) => (gl[k] ?? 0);
  const sebC = [P(0.2)[0] + 52, P(0.2)[1] + 6];
  return (
    <svg width={w} height={(w * 700) / 1000} viewBox="0 0 1000 700" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id="mus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8675A" /><stop offset="1" stopColor={COL.muscleDark} /></linearGradient>
        <filter id="gl"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      {/* hypodermis */}
      <g opacity={o("hypo")}>
        <rect x={0} y={520} width={1000} height={180} fill={COL.hypo} />
        {Array.from({ length: 30 }, (_, i) => {
          const cx = 40 + (i % 10) * 100 + (Math.floor(i / 10) % 2) * 40, cy = 575 + Math.floor(i / 10) * 52;
          return <ellipse key={i} cx={cx} cy={cy} rx={42} ry={24} fill={COL.hypoCell} opacity={0.6} stroke="#E0B63B" strokeWidth={3} />;
        })}
        {hl === "hypo" && <rect x={0} y={520} width={1000} height={180} fill="none" stroke={C.red} strokeWidth={8} />}
      </g>
      {/* dermis */}
      <g opacity={o("derm")}>
        <rect x={0} y={Y0 + EH + 40} width={1000} height={520 - (Y0 + EH + 40)} fill={COL.derm2} />
        <polygon points={`${dermTop} 1000,${Y0 + EH + 90} 0,${Y0 + EH + 90}`} fill={COL.derm1} />
        {/* collagen fibres */}
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${-20 + i * 48},${Y0 + EH + 150 + (i % 4) * 46} q40,-18 90,0`} stroke="#E3B488" strokeWidth={4} fill="none" opacity={0.55} />
        ))}
        {/* capillary loops */}
        {[140, 380, 760].map((x, i) => (
          <path key={i} d={`M${x},${Y0 + EH + 70} v-26 q18,-26 36,0 v26`} stroke={C.redLight} strokeWidth={5} fill="none" opacity={0.8} />
        ))}
        {hl === "derm" && <rect x={0} y={Y0 + EH} width={1000} height={520 - Y0 - EH} fill="none" stroke={C.red} strokeWidth={8} />}
        {hl === "papillary" && <rect x={0} y={Y0 + EH} width={1000} height={85} fill="none" stroke={C.red} strokeWidth={8} />}
        {hl === "reticular" && <rect x={0} y={Y0 + EH + 90} width={1000} height={520 - Y0 - EH - 90} fill="none" stroke={C.red} strokeWidth={8} />}
      </g>
      {/* epidermis */}
      <g opacity={o("epi")}>
        <polygon points={`${top} ${epiBot}`} fill={COL.epi} stroke={COL.epiLine} strokeWidth={3} />
        <polyline points={xs.map((x) => `${x},${Y0 + prof(x) + 5}`).join(" ")} stroke="#B9794A" strokeWidth={4} fill="none" opacity={0.75} />
        {hl === "epi" && <polygon points={`${top} ${epiBot}`} fill="none" stroke={C.red} strokeWidth={8} />}
      </g>
      {/* air aura around hair */}
      {airAura > 0 && <ellipse cx={EX + 6} cy={Y0 - 40} rx={110} ry={90} fill={COL.sky} opacity={0.25 * airAura} />}
      {/* sebaceous gland */}
      <g opacity={o("derm")}>
        {[[0, 0, 30, 22], [26, 14, 26, 20], [-8, 26, 24, 18]].map(([ox, oy, rx, ry], i) => (
          <ellipse key={i} cx={sebC[0] + ox} cy={sebC[1] + oy} rx={rx} ry={ry} fill={COL.gland} stroke="#C98A1E" strokeWidth={3} transform={`rotate(-20 ${sebC[0]} ${sebC[1]})`} />
        ))}
        {hl === "sebaceous" && <circle cx={sebC[0] + 8} cy={sebC[1] + 12} r={52} fill="none" stroke={C.red} strokeWidth={8} />}
      </g>
      {/* follicle sheath */}
      <g opacity={o("derm")}>
        <line x1={EX} y1={Y0 - 2} x2={bulbX} y2={bulbY} stroke="#A9744A" strokeWidth={46} strokeLinecap="round" />
        <line x1={EX} y1={Y0 - 2} x2={bulbX} y2={bulbY} stroke={COL.folli} strokeWidth={34} strokeLinecap="round" />
        <circle cx={bulbX} cy={bulbY} r={42} fill={COL.folli} stroke="#A9744A" strokeWidth={6} />
        <circle cx={bulbX} cy={bulbY} r={36} fill="none" stroke={C.banana} strokeWidth={0} />
        <ellipse cx={bulbX} cy={bulbY + 10} rx={15} ry={18} fill={C.banana} stroke={C.bananaDark} strokeWidth={3} />
        {hl === "bulb" && <circle cx={bulbX} cy={bulbY} r={52} fill="none" stroke={C.red} strokeWidth={8} />}
        {hl === "follicle" && <line x1={EX} y1={Y0} x2={bulbX} y2={bulbY} stroke={C.red} strokeWidth={46} strokeLinecap="round" opacity={0.28} />}
      </g>
      {/* hair */}
      <line x1={bulbX} y1={bulbY - 10} x2={tip[0]} y2={tip[1]} stroke={COL.hair} strokeWidth={12} strokeLinecap="round" />
      {/* stem cells at bulge */}
      {stem > 0 && (
        <g opacity={stem}>
          {[[-26, -6], [-30, 14], [24, -14], [28, 10], [-22, 30], [22, 30]].map(([ox, oy], i) => (
            <circle key={i} cx={bulge[0] + ox} cy={bulge[1] + oy} r={11} fill={COL.stem} stroke="#fff" strokeWidth={3} />
          ))}
        </g>
      )}
      {hl === "bulge" && <circle cx={bulge[0]} cy={bulge[1]} r={58} fill="none" stroke={C.red} strokeWidth={8} />}
      {/* muscle */}
      <g opacity={muscleOn}>
        <line x1={A[0]} y1={A[1]} x2={A[0] + 26} y2={A[1] - 10} stroke={COL.muscleDark} strokeWidth={6} strokeLinecap="round" />
        <polygon points={spindle} fill="url(#mus)" stroke={COL.muscleDark} strokeWidth={4} strokeLinejoin="round" />
        {[-0.5, 0, 0.5].map((k, i) => (
          <line key={i} x1={mp(0.12)[0] + nx * thick * k} y1={mp(0.12)[1] + ny * thick * k} x2={mp(0.88)[0] + nx * thick * k * 0.5} y2={mp(0.88)[1] + ny * thick * k * 0.5} stroke="#F6A094" strokeWidth={3} opacity={0.55} />
        ))}
        {hl === "muscle" && <polygon points={spindle} fill="none" stroke={C.banana} strokeWidth={9} strokeLinejoin="round" />}
      </g>
      {/* nerve */}
      {showNerve && (
        <g>
          {nerve > 0 && <path d={nervePath} stroke={C.banana} strokeWidth={26} fill="none" opacity={0.7 * nerve} filter="url(#gl)" />}
          <path d={nervePath} stroke="#B58B00" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={nervePath} stroke={C.banana} strokeWidth={8} fill="none" strokeLinecap="round" />
          <circle cx={n3[0]} cy={n3[1]} r={13} fill={C.banana} stroke="#B58B00" strokeWidth={4} />
          {link > 0 && <path d={linkPath} stroke={COL.stem} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="14 10" opacity={link} />}
          {pulse >= 0 && dots.map((s, i) => {
            const p = bez(n0, n1, n2, n3, s);
            return <circle key={i} cx={p[0]} cy={p[1]} r={14 - i * 2.4} fill="#fff" stroke={C.red} strokeWidth={4} opacity={s > 0 && s < 1 ? 1 - i * 0.2 : 0} />;
          })}
        </g>
      )}
      {/* labels */}
      <Tag x={120} y={Y0 + 6} tx={36} ty={Y0 - 56} text="EPIDERMIS" o={lp("epi")} bg={COL.epiLine} color="#fff" />
      <Tag x={120} y={Y0 + 190} tx={36} ty={Y0 + 150} text="DERMIS" o={lp("derm")} bg="#B3693B" />
      <Tag x={120} y={600} tx={36} ty={640} text="HYPODERMIS" o={lp("hypo")} bg="#B8941C" />
      <Tag x={bulbX} y={bulbY + 34} tx={bulbX - 270} ty={bulbY + 78} text="HAIR BULB" o={lp("bulb")} />
      <Tag x={bulbX} y={bulbY + 14} tx={bulbX - 300} ty={bulbY - 10} text="PAPILLA" o={lp("papilla")} bg={C.matcha} />
      <Tag x={sebC[0] + 10} y={sebC[1] + 12} tx={sebC[0] + 170} ty={sebC[1] - 52} text="SEBACEOUS GLAND" o={lp("sebaceous")} bg="#C98A1E" />
      <Tag x={mp(0.6)[0]} y={mp(0.6)[1]} tx={A[0] + 64} ty={A[1] + 96} text="ARRECTOR PILI" o={lp("muscle")} bg={COL.muscleDark} />
      <Tag x={bulge[0] - 26} y={bulge[1]} tx={bulge[0] - 300} ty={bulge[1] - 56} text="BULGE" o={lp("bulge")} bg={COL.stem} />
      <Tag x={bulge[0] - 20} y={bulge[1] + 24} tx={bulge[0] - 330} ty={bulge[1] + 36} text="STEM CELLS" o={lp("stem")} bg={COL.stem} />
      <Tag x={tip[0]} y={tip[1]} tx={tip[0] + 36} ty={tip[1] - 8} text="HAIR SHAFT" o={lp("shaft")} bg={COL.hair} />
      <Tag x={bez(n0, n1, n2, n3, 0.3)[0]} y={bez(n0, n1, n2, n3, 0.3)[1]} tx={bez(n0, n1, n2, n3, 0.3)[0] - 44} ty={bez(n0, n1, n2, n3, 0.3)[1] - 6} text="SYMPATHETIC NERVE" anchor="end" o={lp("nerve")} bg="#B58B00" color="#fff" />
      <Tag x={EX + 20} y={Y0 + 52} tx={EX + 330} ty={Y0 - 30} text="FOLLICLE" o={lp("follicle")} bg="#B3693B" />
    </svg>
  );
};

/** top-down skin patch with hairs: lying → standing + bumps */
const seeded = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const SkinPatch: React.FC<{ w?: number; erect?: number; cold?: number; n?: number; ring?: number }> = ({ w = 600, erect = 0, cold = 0, n = 70, ring = 0 }) => {
  const R = 270;
  const pts = Array.from({ length: n }, (_, i) => {
    const r = Math.sqrt(seeded(i, 1)) * (R - 40), a = seeded(i, 2) * Math.PI * 2;
    return { x: 300 + Math.cos(a) * r, y: 300 + Math.sin(a) * r, ang: -20 + seeded(i, 3) * 40, len: 38 + seeded(i, 4) * 14, d: seeded(i, 5) };
  });
  return (
    <svg width={w} height={w} viewBox="0 0 600 600" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <radialGradient id="pskin" cx="45%" cy="40%"><stop offset="0" stopColor="#F9D8B5" /><stop offset="1" stopColor="#E9B78B" /></radialGradient>
        <radialGradient id="bmp" cx="40%" cy="35%"><stop offset="0" stopColor="#FFF4E4" /><stop offset="0.5" stopColor="#F3CBA0" /><stop offset="0.85" stopColor="#DDA574" /><stop offset="1" stopColor="#B97E52" /></radialGradient>
      </defs>
      <circle cx={300} cy={300} r={R} fill="url(#pskin)" stroke={COL.epiLine} strokeWidth={8} />
      {ring > 0 && <circle cx={300} cy={300} r={R + 22} fill="none" stroke="#E31B23" strokeWidth={14} opacity={ring} />}
      {pts.map((p, i) => {
        const e = clamp(erect * 1.3 - p.d * 0.3);
        const len = lerp(p.len, 7, e);
        const a = ((p.ang + 90) * Math.PI) / 180;
        const x2 = p.x + Math.cos(a) * len * (1 - e * 0.2), y2 = p.y + Math.sin(a) * len * (1 - e * 0.2);
        return (
          <g key={i}>
            {e > 0.05 && <circle cx={p.x} cy={p.y} r={lerp(6, 25, e)} fill="url(#bmp)" opacity={e} stroke="#B97E52" strokeWidth={e > 0.5 ? 2 : 0} />}
            <line x1={p.x} y1={p.y} x2={x2} y2={y2} stroke={COL.hair} strokeWidth={lerp(4, 6, e)} strokeLinecap="round" />
            {e > 0.5 && <circle cx={p.x} cy={p.y} r={3.5} fill={COL.hair} />}
          </g>
        );
      })}
      {cold > 0 && (
        <g opacity={cold} transform="translate(500 100)">
          <circle r={64} fill="#fff" stroke={COL.sky} strokeWidth={8} />
          {[0, 60, 120].map((r) => <line key={r} x1={0} y1={-44} x2={0} y2={44} stroke={COL.sky} strokeWidth={9} strokeLinecap="round" transform={`rotate(${r})`} />)}
        </g>
      )}
    </svg>
  );
};

/** five layers of thick-skin epidermis, outside-in, with mnemonic words */
export const EpiLayers: React.FC<{ w?: number; p?: number; mn?: number }> = ({ w = 900, p = 5, mn = 0 }) => {
  const L = [
    { n: "Stratum corneum", m: "Come", c: "#F7DDBE", d: "dead, flat, keratin-filled cells" },
    { n: "Stratum lucidum", m: "Let's", c: "#F3CFA4", d: "thick skin only (palms, soles)" },
    { n: "Stratum granulosum", m: "Get", c: "#EDBF8B", d: "" },
    { n: "Stratum spinosum", m: "Sun", c: "#E7AF76", d: "" },
    { n: "Stratum basale", m: "Burned", c: "#D99A5D", d: "deepest, sits on the dermis" },
  ];
  return (
    <svg width={w} height={w * 0.62} viewBox="0 0 900 560" style={{ display: "block", overflow: "visible" }}>
      {L.map((l, i) => {
        const a = clamp(p - i);
        const y = 20 + i * 104;
        return (
          <g key={i} opacity={a} transform={`translate(${(1 - a) * -60} 0)`}>
            <rect x={0} y={y} width={520} height={92} rx={22} fill={l.c} stroke="#B9794A" strokeWidth={5} />
            <text x={30} y={y + 58} fontFamily={FONT} fontWeight={800} fontSize={42} fill={C.forest}>{l.n}</text>
            <g opacity={clamp(mn - i * 0.6)} >
              <rect x={560} y={y + 6} width={320} height={80} rx={40} fill={C.forest} />
              <text x={720} y={y + 62} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={C.banana}>{l.m}</text>
            </g>
          </g>
        );
      })}
      <rect x={0} y={540} width={520} height={20} rx={10} fill={COL.derm1} opacity={clamp(p - 4.2)} />
    </svg>
  );
};

/** spinal outflow bar: cranial / thoracic / lumbar / sacral */
export const Outflow: React.FC<{ w?: number; sym?: number; para?: number }> = ({ w = 760, sym = 0, para = 0 }) => {
  const seg = [
    { n: "CRANIAL", h: 110, k: "p" },
    { n: "THORACIC", h: 250, k: "s" },
    { n: "LUMBAR", h: 130, k: "s2" },
    { n: "SACRAL", h: 110, k: "p2" },
  ];
  let y = 10;
  return (
    <svg width={w} height={w * 1.12} viewBox="0 0 760 850" style={{ display: "block", overflow: "visible" }}>
      {seg.map((s, i) => {
        const yy = y;
        y += s.h + 8;
        const isS = s.k.startsWith("s"), isP = s.k.startsWith("p");
        const on = isS ? sym : para;
        const col = isS ? C.red : C.matcha;
        return (
          <g key={i}>
            <rect x={140} y={yy} width={230} height={s.h} rx={26} fill={C.line} stroke={C.forest} strokeWidth={5} />
            <rect x={140} y={yy} width={230} height={s.h} rx={26} fill={col} opacity={on} stroke={C.forest} strokeWidth={5} />
            <text x={255} y={yy + s.h / 2 + 12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={on > 0.5 ? "#fff" : C.forest}>{s.n}</text>
            {isS && i === 1 && <g opacity={sym}><line x1={370} y1={yy + s.h / 2} x2={420} y2={yy + s.h / 2} stroke={C.red} strokeWidth={6} /><text x={430} y={yy + s.h / 2 + 14} fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.red}>SYMPATHETIC</text></g>}
            {isP && i === 0 && <g opacity={para}><line x1={370} y1={yy + s.h / 2} x2={420} y2={yy + s.h / 2} stroke={C.matcha} strokeWidth={6} /><text x={430} y={yy + s.h / 2 + 14} fontFamily={FONT} fontWeight={800} fontSize={42} fill={C.matchaDark}>PARASYMPATHETIC</text></g>}
          </g>
        );
      })}
      <g opacity={sym}><text x={430} y={410} fontFamily={FONT} fontWeight={800} fontSize={48} fill={C.red}>= thoracolumbar</text></g>
      <g opacity={para}><text x={430} y={760} fontFamily={FONT} fontWeight={800} fontSize={48} fill={C.matchaDark}>= craniosacral</text></g>
    </svg>
  );
};

/** side-view body pathway: skin → brain → cord → chain → skin */
export const BodyPath: React.FC<{ w?: number; s?: number; step?: number }> = ({ w = 1000, s = 0, step = 0 }) => {
  // s: pulse position along the whole route 0..1 (afferent then efferent); step highlights nodes
  const N: Record<string, number[]> = { skin: [120, 520], brain: [330, 90], cord: [330, 330], chain: [440, 380], post: [700, 470], muscle: [880, 520] };
  const route = [N.skin, [200, 300], N.brain, [330, 200], N.cord, N.chain, [560, 430], N.post, N.muscle];
  const seglen = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
  const total = seglen.reduce((a, b) => a + b, 0);
  const posAt = (u: number) => {
    let d = u * total, i = 0;
    while (i < seglen.length - 1 && d > seglen[i]) { d -= seglen[i]; i++; }
    const f = clamp(d / seglen[i]);
    return [lerp(route[i][0], route[i + 1][0], f), lerp(route[i][1], route[i + 1][1], f)];
  };
  const pp = posAt(clamp(s));
  const nodeOn = (k: number) => (step >= k ? 1 : 0.18);
  const Node: React.FC<{ id: string; k: number; r?: number; fill: string; label: string; lx?: number; ly?: number }> = ({ id, k, r = 26, fill, label, lx = 0, ly = 56 }) => (
    <g opacity={nodeOn(k)}>
      <circle cx={N[id][0]} cy={N[id][1]} r={r} fill={fill} stroke={C.forest} strokeWidth={5} />
      <text x={N[id][0] + lx} y={N[id][1] + ly} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.forest}>{label}</text>
    </g>
  );
  return (
    <svg width={w} height={w * 0.66} viewBox="0 0 1000 660" style={{ display: "block", overflow: "visible" }}>
      {/* head + spine */}
      <ellipse cx={330} cy={110} rx={150} ry={100} fill="#F6CFC8" stroke={C.forest} strokeWidth={5} opacity={0.9} />
      <rect x={306} y={190} width={48} height={330} rx={24} fill={C.line} stroke={C.forest} strokeWidth={5} />
      {/* chain along the cord */}
      {[250, 300, 350, 400, 450].map((y, i) => <circle key={i} cx={410} cy={y + 20} r={11} fill={C.banana} stroke={C.forest} strokeWidth={3} opacity={step >= 5 ? 1 : 0.2} />)}
      <line x1={410} y1={250} x2={410} y2={470} stroke={C.forest} strokeWidth={4} opacity={step >= 5 ? 0.6 : 0.15} />
      {/* skin strip */}
      <rect x={20} y={560} width={960} height={60} rx={20} fill={COL.epi} stroke={COL.epiLine} strokeWidth={5} />
      {/* route */}
      <polyline points={route.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.forest} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" opacity={0.4} />
      <Node id="skin" k={1} fill={COL.sky} label="1 · SENSORS" ly={-42} />
      <Node id="brain" k={3} r={30} fill={C.redLight} label="3 · HYPOTHALAMUS" lx={235} ly={10} />
      <Node id="cord" k={4} fill={C.matchaLight} label="4 · CORD" lx={-100} ly={10} />
      <Node id="chain" k={5} fill={C.banana} label="5 · CHAIN" lx={86} ly={8} />
      <Node id="post" k={6} r={20} fill={C.banana} label="6 · FIBER" ly={-34} />
      <Node id="muscle" k={7} r={34} fill={COL.muscle} label="7 · MUSCLE" ly={-48} />
      {s > 0 && s < 1 && <circle cx={pp[0]} cy={pp[1]} r={18} fill="#fff" stroke={C.red} strokeWidth={6} />}
    </svg>
  );
};

/** cartoon cat, puff 0..1 */
export const Cat: React.FC<{ w?: number; puff?: number }> = ({ w = 520, puff = 0 }) => {
  const body = "M110,330 C130,170 330,120 430,300";
  const spikes = Array.from({ length: 22 }, (_, i) => {
    const s = i / 21, p = bez([110, 330], [130, 170], [330, 120], [430, 300], s);
    const q = bez([110, 330], [130, 170], [330, 120], [430, 300], Math.min(1, s + 0.01));
    const ang = Math.atan2(q[1] - p[1], q[0] - p[0]) - Math.PI / 2;
    const L = 8 + 36 * puff;
    return <line key={i} x1={p[0]} y1={p[1]} x2={p[0] + Math.cos(ang) * L} y2={p[1] + Math.sin(ang) * L} stroke="#2B2B2B" strokeWidth={7} strokeLinecap="round" />;
  });
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 520 416" style={{ display: "block", overflow: "visible" }}>
      <path d={body} stroke="#2B2B2B" strokeWidth={70 + 22 * puff} fill="none" strokeLinecap="round" />
      {spikes}
      {[[150, 340], [190, 340], [370, 330], [410, 330]].map(([x, y], i) => <line key={i} x1={x} y1={y - 20} x2={x - (i % 2 ? -6 : 6)} y2={y + 70} stroke="#2B2B2B" strokeWidth={22} strokeLinecap="round" />)}
      <path d={`M440,300 C500,260 500,150 ${470 - 20 * puff},${80 - 10 * puff}`} stroke="#2B2B2B" strokeWidth={26 + 24 * puff} fill="none" strokeLinecap="round" />
      <circle cx={95} cy={250} r={52} fill="#2B2B2B" />
      <polygon points="52,214 60,160 92,200" fill="#2B2B2B" /><polygon points="104,198 136,160 142,224" fill="#2B2B2B" />
      <circle cx={78} cy={246} r={9} fill={C.banana} /><circle cx={112} cy={246} r={9} fill={C.banana} />
      <ellipse cx={78} cy={246} rx={3} ry={8} fill="#000" /><ellipse cx={112} cy={246} rx={3} ry={8} fill="#000" />
    </svg>
  );
};

/** fur cross-section: relaxed vs erect with trapped air + heat arrows */
export const FurAir: React.FC<{ w?: number; erect?: number }> = ({ w = 900, erect = 0 }) => {
  const hairs = Array.from({ length: 9 }, (_, i) => i);
  const base = 470;
  return (
    <svg width={w} height={w * 0.66} viewBox="0 0 900 600" style={{ display: "block", overflow: "visible" }}>
      <rect x={0} y={base} width={900} height={130} fill={COL.epi} stroke={COL.epiLine} strokeWidth={5} />
      <rect x={0} y={base + 36} width={900} height={94} fill={COL.derm1} />
      <rect x={60} y={base - 250 * erect - 20} width={780} height={250 * erect + 20} rx={30} fill={COL.sky} opacity={0.2 * erect} />
      {hairs.map((i) => {
        const x = 70 + i * 90, ang = lerp(64 + (i % 3) * 8, 6 + (i % 2) * 5, erect) * Math.PI / 180, L = 250;
        return <line key={i} x1={x} y1={base + 4} x2={x + Math.sin(ang) * L} y2={base - Math.cos(ang) * L} stroke={COL.hair} strokeWidth={9} strokeLinecap="round" />;
      })}
      {/* heat arrows: escaping when relaxed, blocked when erect */}
      {[200, 450, 700].map((x, i) => {
        const up = 1 - erect * 0.85;
        return <g key={i} opacity={0.95}>
          <line x1={x} y1={base - 10} x2={x} y2={base - 10 - 190 * up} stroke={C.red} strokeWidth={14} strokeLinecap="round" />
          <polygon points={`${x - 24},${base - 10 - 190 * up} ${x + 24},${base - 10 - 190 * up} ${x},${base - 50 - 190 * up}`} fill={C.red} />
        </g>;
      })}
    </svg>
  );
};

/** nerve → muscle → stem cells chain (mouse study) */
export const Bridge: React.FC<{ w?: number; p?: number; cut?: number; cold?: number; out?: number }> = ({ w = 1100, p = 3, cut = 0, cold = 0, out = 0 }) => {
  const box = (x: number, fill: string, label: string, sub: string, a: number, textColor = "#fff") => (
    <g opacity={a} transform={`translate(${x} 0)`}>
      <rect x={0} y={120} width={280} height={250} rx={40} fill={fill} stroke={C.forest} strokeWidth={6} />
      <text x={140} y={225} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={label.length > 8 ? 38 : 46} fill={textColor}>{label}</text>
      <text x={140} y={285} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={textColor}>{sub}</text>
    </g>
  );
  const link = (x1: number, x2: number, a: number, broken: number) => (
    <g opacity={a}>
      <line x1={x1} y1={245} x2={broken ? (x1 + x2) / 2 - 24 : x2} y2={245} stroke={C.forest} strokeWidth={14} strokeLinecap="round" strokeDasharray={broken ? "0" : "0"} />
      {!broken && <polygon points={`${x2},245 ${x2 - 30},225 ${x2 - 30},265`} fill={C.forest} />}
      {broken > 0 && <line x1={(x1 + x2) / 2 + 24} y1={245} x2={x2} y2={245} stroke={C.forest} strokeWidth={14} strokeLinecap="round" opacity={0.25} />}
      {broken > 0 && <text x={(x1 + x2) / 2} y={262} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill={C.red}>✕</text>}
    </g>
  );
  return (
    <svg width={w} height={w * 0.55} viewBox="0 0 1100 600" style={{ display: "block", overflow: "visible" }}>
      {box(0, "#B58B00", "NERVE", "sympathetic", clamp(p), "#fff")}
      {link(280, 410, clamp(p - 0.6), 0)}
      <g opacity={1 - 0.8 * cut}>{box(410, COL.muscle, "MUSCLE", "arrector pili", clamp(p - 1))}</g>
      {link(690, 820, clamp(p - 1.6), cut)}
      {box(820, COL.stem, "STEM CELLS", "in the bulge", clamp(p - 2))}
      {cut > 0.5 && <g transform="translate(410 0)" opacity={clamp(cut * 2 - 1)}><rect x={0} y={120} width={280} height={250} rx={40} fill="none" stroke={C.red} strokeWidth={10} strokeDasharray="22 14" /></g>}
      <g opacity={cold} transform="translate(140 40)">
        {[0, 60, 120].map((r) => <line key={r} x1={0} y1={-34} x2={0} y2={34} stroke={COL.sky} strokeWidth={9} strokeLinecap="round" transform={`rotate(${r})`} />)}
      </g>
      <g opacity={out}>
        <rect x={20} y={430} width={470} height={130} rx={34} fill={C.forest} />
        <text x={255} y={480} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.banana}>RIGHT AWAY</text>
        <text x={255} y={535} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.paper}>goosebumps</text>
        <rect x={610} y={430} width={470} height={130} rx={34} fill={C.forest} />
        <text x={845} y={480} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.banana}>OVER TIME</text>
        <text x={845} y={535} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.paper}>new hair growth</text>
      </g>
    </svg>
  );
};

/** hair growth cycle: A C T E */
export const HairCycle: React.FC<{ w?: number; p?: number; active?: number; nm?: number }> = ({ w = 640, p = 4, active = -1, nm = 4 }) => {
  const ph = [
    { l: "A", n: "Anagen", d: "growth", col: C.matcha },
    { l: "C", n: "Catagen", d: "regression", col: C.bananaDark },
    { l: "T", n: "Telogen", d: "rest", col: COL.sky },
    { l: "E", n: "Exogen", d: "shedding", col: C.red },
  ];
  const arc = (i: number) => {
    const a0 = (-90 + i * 90 + 6) * (Math.PI / 180), a1 = (-90 + (i + 1) * 90 - 6) * (Math.PI / 180), R = 220, cx = 320, cy = 320;
    return `M${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} A${R},${R} 0 0 1 ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`;
  };
  return (
    <svg width={w} height={w} viewBox="0 0 640 640" style={{ display: "block", overflow: "visible" }}>
      {ph.map((x, i) => {
        const a = clamp(p - i);
        const m = (-90 + i * 90 + 45) * (Math.PI / 180);
        const hl = active === i;
        return (
          <g key={i} opacity={a}>
            <path d={arc(i)} stroke={x.col} strokeWidth={hl ? 62 : 46} fill="none" strokeLinecap="round" />
            <circle cx={320 + Math.cos(m) * 220} cy={320 + Math.sin(m) * 220} r={44} fill={C.forest} />
            <text x={320 + Math.cos(m) * 220} y={320 + Math.sin(m) * 220 + 20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={C.banana}>{x.l}</text>
            <g opacity={clamp(nm - i)}><text x={320 + Math.cos(m) * 120} y={320 + Math.sin(m) * 120 - 4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.forest}>{x.n}</text>
            <text x={320 + Math.cos(m) * 120} y={320 + Math.sin(m) * 120 + 34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.matchaDark}>{x.d}</text></g>
          </g>
        );
      })}
    </svg>
  );
};

export const Ring: React.FC<{ size?: number; p: number; label: string; color?: string }> = ({ size = 260, p, label, color = C.red }) => (
  <svg width={size} height={size} viewBox="0 0 260 260" style={{ display: "block" }}>
    <circle cx={130} cy={130} r={108} fill={C.card} stroke={C.line} strokeWidth={20} />
    <circle cx={130} cy={130} r={108} fill="none" stroke={color} strokeWidth={20} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 108}`} strokeDashoffset={2 * Math.PI * 108 * (1 - p)} transform="rotate(-90 130 130)" />
    <text x={130} y={170} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120} fill={C.forest}>{label}</text>
  </svg>
);

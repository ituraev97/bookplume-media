import React from "react";
import { C, FONT } from "./kit";
export { Head, Ring, Thermo, Tag, COL } from "./IllusYawn";
import { Tag, COL } from "./IllusYawn";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/* ---------- chili pepper ---------- */
export const Chili: React.FC<{ w?: number; rot?: number }> = ({ w = 300, rot = 0 }) => (
  <svg width={w} height={w} viewBox="0 0 300 300" style={{ transform: `rotate(${rot}deg)` }}>
    <path d="M70 60 C130 40 240 90 262 200 C268 238 244 256 222 248 C190 236 190 190 150 150 C120 120 80 110 70 60 Z" fill="#D92B2B" stroke="#8F1414" strokeWidth={8} strokeLinejoin="round" />
    <path d="M110 76 C170 80 230 130 244 200" fill="none" stroke="#FF8A7A" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
    <path d="M70 60 C60 36 80 22 100 18 C96 34 100 46 112 54 Z" fill="#3E8A2E" stroke="#1F5A16" strokeWidth={6} strokeLinejoin="round" />
    <path d="M84 40 C60 20 40 26 30 44" fill="none" stroke="#3E8A2E" strokeWidth={10} strokeLinecap="round" />
  </svg>
);

/* ---------- tongue, top view, papillae + nerve zones ---------- */
export const TongueTop: React.FC<{
  w?: number;
  zones?: { v7?: number; v9?: number; v10?: number; lingual?: number };
  pap?: { fili?: number; fungi?: number; vall?: number };
  lab?: Record<string, number>;
}> = ({ w = 640, zones = {}, pap = { fili: 1, fungi: 1, vall: 1 }, lab = {} }) => {
  const rnd = (i: number) => {
    const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const dots: [number, number][] = [];
  for (let i = 0; i < 260; i++) {
    const x = 120 + rnd(i) * 360, y = 270 + rnd(i + 999) * 440;
    const nx = (x - 300) / 215, ny = (y - 500) / 235;
    if (nx * nx + ny * ny < 0.86) dots.push([x, y]);
  }
  const fungi: [number, number][] = [[250, 640], [340, 660], [200, 560], [400, 590], [300, 560], [160, 470], [440, 480], [300, 700], [225, 360 + 90], [380, 400 + 40], [140, 600], [460, 600]];
  const vall: [number, number][] = [[185, 345], [225, 315], [270, 292], [300, 286], [330, 292], [375, 315], [415, 345]];
  const z = (k: keyof NonNullable<typeof zones>) => zones[k] ?? 0;
  return (
    <svg width={w} height={w * 1.25} viewBox="0 0 600 760" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id="tg"><path d="M300 36 C455 36 524 200 514 400 C504 600 424 722 300 726 C176 722 96 600 86 400 C76 200 145 36 300 36 Z" /></clipPath>
      </defs>
      <path d="M300 36 C455 36 524 200 514 400 C504 600 424 722 300 726 C176 722 96 600 86 400 C76 200 145 36 300 36 Z" fill="#EE8A95" stroke="#B94A5A" strokeWidth={8} />
      <g clipPath="url(#tg)">
        {/* back third (IX) / front two thirds (VII) / throat (X) zones */}
        <rect x={0} y={0} width={600} height={120} fill="#7C4DC4" opacity={0.55 * z("v10")} />
        <path d="M0 120 L600 120 L600 280 L300 252 L0 280 Z" fill="#2E8F52" opacity={0.55 * z("v9")} />
        <path d="M0 280 L300 252 L600 280 L600 760 L0 760 Z" fill="#F2D14E" opacity={0.6 * z("v7")} />
        <rect x={0} y={0} width={600} height={760} fill="none" />
        {z("lingual") > 0 && <path d="M0 280 L300 252 L600 280 L600 760 L0 760 Z" fill="#2F7BEA" opacity={0.45 * z("lingual")} />}
      </g>
      {/* median groove */}
      <path d="M300 300 L300 700" stroke="#B94A5A" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
      {/* sulcus terminalis (V) */}
      <path d="M150 380 L300 252 L450 380" fill="none" stroke="#8F2A3A" strokeWidth={7} strokeDasharray="4 12" strokeLinecap="round" />
      {/* filiform */}
      {dots.map((d, i) => (
        <circle key={i} cx={d[0]} cy={d[1]} r={3.2} fill="#FFD3D8" opacity={0.85 * (pap.fili ?? 0)} />
      ))}
      {/* fungiform */}
      {fungi.map((d, i) => (
        <circle key={i} cx={d[0]} cy={d[1]} r={11} fill="#D92B2B" stroke="#fff" strokeWidth={3} opacity={pap.fungi ?? 0} />
      ))}
      {/* vallate */}
      {vall.map((d, i) => (
        <g key={i} opacity={pap.vall ?? 0}>
          <circle cx={d[0]} cy={d[1]} r={19} fill="#B3343F" stroke="#fff" strokeWidth={4} />
          <circle cx={d[0]} cy={d[1]} r={9} fill="#8F2030" />
        </g>
      ))}
      <Tag x={300} y={80} tx={560} ty={60} text="Epiglottis side · X" o={lab.x ?? 0} bg="#7C4DC4" size={26} anchor="end" />
      <Tag x={300} y={200} tx={560} ty={170} text="Back third · IX" o={lab.ix ?? 0} bg="#2E8F52" size={26} anchor="end" />
      <Tag x={300} y={520} tx={560} ty={510} text="Front two thirds · VII" o={lab.vii ?? 0} bg="#9A7A10" size={26} anchor="end" />
      <Tag x={415} y={345} tx={575} ty={310} text="Vallate" o={lab.vall ?? 0} bg="#B3343F" size={26} anchor="end" />
      <Tag x={340} y={660} tx={575} ty={690} text="Fungiform" o={lab.fungi ?? 0} bg="#D92B2B" size={26} anchor="end" />
      <Tag x={180} y={520} tx={25} ty={560} text="Filiform" o={lab.fili ?? 0} bg={C.forest} size={26} />
      <Tag x={225} y={470} tx={25} ty={420} text="Lingual · V₃" o={lab.lingual ?? 0} bg="#2F7BEA" size={26} />
    </svg>
  );
};

/* ---------- nerve ending, TRPV1 gate ---------- */
export const Gate: React.FC<{ w?: number; cap?: number; open?: number; heat?: number; t?: number; lab?: Record<string, number> }> = ({ w = 820, cap = 0, open = 0, heat = 0, t = 0, lab = {} }) => {
  const o = clamp(open), c = clamp(cap);
  const ions = Array.from({ length: 9 }, (_, i) => {
    const k = (t * 0.55 + i / 9) % 1;
    const x = 450 + Math.sin(i * 2.3) * 28 + (k > 0.5 ? Math.sin(i * 1.7) * 90 * (k - 0.5) : 0);
    const y = 150 + k * 350;
    return { x, y, ca: i % 3 === 0, v: clamp((k < 0.85 ? 1 : (1 - k) / 0.15)) };
  });
  const mols = Array.from({ length: 5 }, (_, i) => {
    const sx = 140 + i * 150, sy = 40 + (i % 2) * 40;
    const tx = 450 + (i - 2) * 22, ty = 258 - (i % 2) * 6;
    const e = c;
    return { x: sx + (tx - sx) * e + Math.sin(t * 2 + i) * 6 * (1 - e), y: sy + (ty - sy) * e + Math.cos(t * 2 + i) * 6 * (1 - e) };
  });
  return (
    <svg width={w} height={w * 0.86} viewBox="0 0 900 780" style={{ overflow: "visible" }}>
      {/* outside (mouth) */}
      <rect x={0} y={0} width={900} height={280} rx={30} fill="#FBD5D8" />
      {/* inside (nerve ending) */}
      <rect x={0} y={340} width={900} height={440} rx={30} fill="#FFF3C4" />
      {/* membrane */}
      <rect x={0} y={280} width={380} height={60} fill="#E9B44C" stroke="#B8821E" strokeWidth={5} />
      <rect x={520} y={280} width={380} height={60} fill="#E9B44C" stroke="#B8821E" strokeWidth={5} />
      {/* channel protein */}
      <path d="M380 262 L330 262 L330 358 L380 358 Z" fill={heat > 0.5 ? "#FF7A59" : "#7C4DC4"} opacity={0.0} />
      <rect x={350} y={252} width={50} height={116} rx={16} fill={heat > 0.5 ? "#FF7A59" : "#9B6DE0"} stroke="#5B35A0" strokeWidth={5} />
      <rect x={500} y={252} width={50} height={116} rx={16} fill={heat > 0.5 ? "#FF7A59" : "#9B6DE0"} stroke="#5B35A0" strokeWidth={5} />
      {/* gate */}
      <rect x={400 + o * -4} y={296} width={100} height={28} rx={10} fill="#4A2A8A" opacity={1 - o} />
      <g opacity={o}>
        <rect x={398} y={296} width={102} height={28} rx={10} fill={C.banana} opacity={0.25} />
      </g>
      {/* ions through the open gate */}
      {o > 0.5 && ions.map((p, i) => (
        <g key={i} opacity={p.v}>
          <circle cx={p.x} cy={p.y} r={p.ca ? 22 : 17} fill={p.ca ? "#C24BD6" : "#2F7BEA"} stroke="#fff" strokeWidth={3} />
          <text x={p.x} y={p.y + 7} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={p.ca ? 20 : 16} fill="#fff">{p.ca ? "Ca" : "Na"}</text>
        </g>
      ))}
      {/* capsaicin molecules */}
      {mols.map((m, i) => (
        <g key={i} transform={`translate(${m.x} ${m.y})`} opacity={c > 0.01 ? 1 : 0}>
          <polygon points="0,-18 16,-9 16,9 0,18 -16,9 -16,-9" fill="#FF8A1F" stroke="#B35400" strokeWidth={4} />
          <path d="M16 0 q 22 6 34 -4" fill="none" stroke="#B35400" strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
      {/* heat waves for 43C mode */}
      {heat > 0 && [0, 1, 2].map((i) => (
        <path key={i} d={`M${200 + i * 250} 200 q 14 -28 0 -56 q -14 -28 0 -56`} fill="none" stroke="#FF5A3C" strokeWidth={8} strokeLinecap="round" opacity={heat * (0.6 + 0.4 * Math.sin(t * 5 + i))} />
      ))}
      {/* zigzag signal along the nerve */}
      {o > 0.5 && <path d={`M40 700 L${120 + Math.sin(t * 6) * 6} 660 L200 720 L280 650 L360 710 L440 650 L520 710 L600 650 L680 710 L760 660 L860 700`} fill="none" stroke="#F2A81D" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" opacity={clamp((o - 0.5) * 2)} />}
      <Tag x={450} y={310} tx={640} ty={150} text="TRPV1 gate" o={lab.gate ?? 0} bg="#4A2A8A" size={32} />
      <Tag x={300} y={310} tx={60} ty={230} text="Membrane" o={lab.mem ?? 0} bg="#B8821E" size={30} />
      <Tag x={450} y={30} tx={30} ty={40} text="Mouth side (outside)" o={lab.out ?? 0} bg={C.forest} size={28} />
      <Tag x={150} y={500} tx={30} ty={560} text="Inside the nerve ending" o={lab.inn ?? 0} bg={C.forest} size={28} />
      <Tag x={500} y={720} tx={660} ty={600} text="Signal fires" o={lab.fire ?? 0} bg="#C98A1B" size={30} />
    </svg>
  );
};

/* ---------- signal pathway ---------- */
export const Path5: React.FC<{ w?: number; p?: number; lab?: number }> = ({ w = 900, p = 0, lab = 1 }) => {
  const N = [
    { x: 90, y: 560, t: "Mouth", c: "#E7737F" },
    { x: 250, y: 400, t: "Trigeminal ganglion", c: "#F2D14E" },
    { x: 440, y: 480, t: "Brainstem · spinal trigeminal nucleus", c: "#EE97A9" },
    { x: 620, y: 300, t: "Thalamus", c: "#F0AE3C" },
    { x: 800, y: 130, t: "Sensory cortex", c: "#F4A9B8" },
  ];
  const segs = N.slice(0, -1).map((a, i) => [a, N[i + 1]]);
  const tot = segs.length;
  const pp = clamp(p) * tot;
  const idx = Math.min(tot - 1, Math.floor(pp));
  const f = pp - idx;
  const [a, b] = segs[idx];
  return (
    <svg width={w} height={w * 0.75} viewBox="0 0 900 675" style={{ overflow: "visible" }}>
      {segs.map(([s, e], i) => (
        <line key={i} x1={s.x} y1={s.y} x2={e.x} y2={e.y} stroke={i < pp ? "#F2A81D" : C.line} strokeWidth={14} strokeLinecap="round" />
      ))}
      {N.map((n, i) => (
        <g key={i} opacity={clamp(lab * 1.5 - i * 0.2)}>
          <circle cx={n.x} cy={n.y} r={34} fill={n.c} stroke={C.forest} strokeWidth={6} />
          <text x={n.x + (i === 4 ? -20 : 0)} y={n.y + (i === 0 || i === 2 ? 74 : -50)} textAnchor={i === 4 ? "end" : "middle"} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.forest}>{n.t}</text>
        </g>
      ))}
      {p > 0 && p < 1 && <circle cx={a.x + (b.x - a.x) * f} cy={a.y + (b.y - a.y) * f} r={20} fill="#FF3B2F" stroke="#fff" strokeWidth={6} />}
    </svg>
  );
};

/* ---------- face, front view, with trigeminal zones ---------- */
export const FaceFront: React.FC<{ w?: number; z?: { v1?: number; v2?: number; v3?: number }; react?: number; t?: number; lab?: Record<string, number> }> = ({ w = 560, z = {}, react = 0, t = 0, lab = {} }) => {
  const r = clamp(react);
  return (
    <svg width={w} height={w * 1.2} viewBox="0 0 600 720" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id="ff"><ellipse cx={300} cy={370} rx={210} ry={310} /></clipPath>
      </defs>
      <ellipse cx={300} cy={370} rx={210} ry={310} fill={r > 0 ? "#F2B08F" : "#F2C79B"} stroke="#D49A63" strokeWidth={8} />
      <g clipPath="url(#ff)">
        <rect x={0} y={0} width={600} height={290} fill="#F2A81D" opacity={0.6 * (z.v1 ?? 0)} />
        <rect x={0} y={290} width={600} height={190} fill="#2E8F52" opacity={0.55 * (z.v2 ?? 0)} />
        <rect x={0} y={480} width={600} height={260} fill="#2F7BEA" opacity={0.5 * (z.v3 ?? 0)} />
        {r > 0 && <><circle cx={190} cy={440} r={55} fill="#E8503C" opacity={0.45 * r} /><circle cx={410} cy={440} r={55} fill="#E8503C" opacity={0.45 * r} /></>}
      </g>
      <ellipse cx={225} cy={290} rx={34} ry={r > 0.4 ? 16 : 20} fill="#fff" stroke="#1F2A14" strokeWidth={5} />
      <ellipse cx={375} cy={290} rx={34} ry={r > 0.4 ? 16 : 20} fill="#fff" stroke="#1F2A14" strokeWidth={5} />
      <circle cx={225} cy={292} r={11} fill="#1F2A14" /><circle cx={375} cy={292} r={11} fill="#1F2A14" />
      <path d="M180 240 q 45 -22 90 0 M330 240 q 45 -22 90 0" fill="none" stroke="#6B4423" strokeWidth={10} strokeLinecap="round" />
      <path d="M300 300 q -22 80 -8 112 q 16 14 32 0" fill="none" stroke="#D49A63" strokeWidth={7} strokeLinecap="round" />
      <path d={`M225 ${530} q 75 ${r > 0.4 ? 50 : 30} 150 0`} fill="#7A2E3A" stroke="#1F2A14" strokeWidth={6} />
      {/* reactions */}
      {r > 0.2 && <path d={`M${286} 412 q -4 ${30 + 30 * r} 6 ${46 + 24 * Math.min(1, (t * 0.5) % 1)} q 10 -${16} 6 -${46 + 24 * Math.min(1, (t * 0.5) % 1)}`} fill="#7ED0FF" stroke="#2F7BEA" strokeWidth={3} opacity={clamp(r * 2 - 0.4)} />}
      {r > 0.4 && [225, 375].map((x, i) => <path key={i} d={`M${x} ${322} q -10 ${26 + ((t * 40 + i * 20) % 50)} 0 ${40 + ((t * 40 + i * 20) % 50)}`} fill="none" stroke="#58B2FF" strokeWidth={9} strokeLinecap="round" opacity={clamp(r * 2 - 0.8)} />)}
      {r > 0.6 && [[150, 190], [450, 210], [300, 120], [210, 130], [400, 140]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} q 12 22 0 34 q -12 -12 0 -34 z`} fill="#8FD8FF" stroke="#2F7BEA" strokeWidth={3} opacity={clamp(r * 2 - 1.1) * (0.6 + 0.4 * Math.sin(t * 3 + i))} transform={`translate(0 ${((t * 20 + i * 15) % 30)})`} />
      ))}
      <Tag x={300} y={140} tx={600} ty={60} text="V₁ ophthalmic" o={lab.v1 ?? 0} bg="#B97A06" size={30} anchor="end" />
      <Tag x={400} y={400} tx={610} ty={380} text="V₂ maxillary" o={lab.v2 ?? 0} bg="#2E8F52" size={30} anchor="end" />
      <Tag x={380} y={600} tx={600} ty={650} text="V₃ mandibular" o={lab.v3 ?? 0} bg="#2F7BEA" size={30} anchor="end" />
      <Tag x={290} y={450} tx={20} ty={470} text="Runny nose" o={lab.nose ?? 0} bg="#2F7BEA" size={28} />
      <Tag x={225} y={340} tx={20} ty={300} text="Watery eyes" o={lab.eyes ?? 0} bg="#2F7BEA" size={28} />
      <Tag x={200} y={160} tx={20} ty={120} text="Sweat" o={lab.sweat ?? 0} bg="#2F7BEA" size={28} />
      <Tag x={180} y={445} tx={20} ty={560} text="Flush" o={lab.flush ?? 0} bg="#C9483C" size={28} />
    </svg>
  );
};

/* ---------- oil vs water vs milk ---------- */
export const OilWater: React.FC<{ w?: number; mode?: "water" | "milk"; p?: number; t?: number; note?: string }> = ({ w = 760, mode = "water", p = 0, t = 0, note }) => {
  const drops = Array.from({ length: 12 }, (_, i) => ({ x: 120 + (i % 6) * 120, y: 380 + Math.floor(i / 6) * 110 }));
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 760 608" style={{ overflow: "visible" }}>
      <rect x={10} y={30} width={740} height={560} rx={40} fill={mode === "milk" ? "#F7F6F0" : "#DDEFFF"} stroke={C.forest} strokeWidth={6} />
      {/* oily capsaicin blob */}
      <ellipse cx={380} cy={190} rx={150 - 40 * (mode === "milk" ? p : 0)} ry={90 - 25 * (mode === "milk" ? p : 0)} fill="#FF8A1F" stroke="#B35400" strokeWidth={6} />
      <text x={380} y={200} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#fff">capsaicin</text>
      {mode === "water" && drops.map((d, i) => (
        <g key={i} transform={`translate(${d.x + Math.sin(t * 2 + i) * 6} ${d.y + Math.cos(t * 2 + i) * 6})`}>
          <path d="M0 -26 q 26 34 0 52 q -26 -18 0 -52 z" fill="#58B2FF" stroke="#2F7BEA" strokeWidth={4} />
        </g>
      ))}
      {mode === "water" && <text x={380} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.red}>{note ?? "water slides past ✕"}</text>}
      {mode === "milk" && [0, 1, 2, 3, 4, 5].map((i) => {
        const ang = (i / 6) * Math.PI * 2, rr = 190 - 50 * p;
        return (
          <g key={i} transform={`translate(${380 + Math.cos(ang) * rr} ${190 + Math.sin(ang) * rr * 0.62})`}>
            <circle r={26} fill="#fff" stroke="#8FA86A" strokeWidth={6} />
            <text y={9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.forest}>C</text>
          </g>
        );
      })}
      {mode === "milk" && <text x={380} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.matchaDark}>casein grabs it ✓</text>}
    </svg>
  );
};

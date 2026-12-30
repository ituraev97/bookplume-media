import React from "react";
import { C, FONT } from "./kit";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const COL = {
  skin: "#F2C79B", skinLine: "#D49A63", bone: "#F7F0DC", boneLine: "#CDBB91", gland: "#F0AE3C", glandDark: "#B97A06",
  water: "#7ED0FF", waterDark: "#2F7BEA", mucin: "#7DBF6A", mucinDark: "#3E8A2E", lipid: "#F2D14E", lipidDark: "#B8821E",
  nerve: "#F2D14E", para: "#2F7BEA", symp: "#F0AE3C", sens: "#2E8F52", mucosa: "#E7737F", mucosaDark: "#B8485A", ink: "#1F2A14",
};

export const Tag: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; o?: number; bg?: string; color?: string; size?: number; anchor?: "start" | "end" }> = ({ x, y, tx, ty, text, o = 1, bg = C.forest, color = C.paper, size = 30, anchor = "start" }) => {
  if (o <= 0.01) return null;
  const w = text.length * size * 0.58 + 34, h = size + 18;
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

export const Ring: React.FC<{ size?: number; p: number; label: string }> = ({ size = 280, p, label }) => {
  const r = size / 2 - 18, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.line} strokeWidth={22} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.red} strokeWidth={22} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x={size / 2} y={size / 2 + size * 0.17} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size * 0.5} fill={C.forest}>{label}</text>
    </svg>
  );
};

/* ---------- tear drop ---------- */
export const Drop: React.FC<{ w?: number; fill?: string; o?: number }> = ({ w = 120, fill = "#7ED0FF", o = 1 }) => (
  <svg width={w} height={w * 1.25} viewBox="0 0 100 125" style={{ opacity: o, overflow: "visible" }}>
    <path d="M50 6 C50 6 92 58 92 84 C92 107 73 120 50 120 C27 120 8 107 8 84 C8 58 50 6 50 6 Z" fill={fill} stroke={COL.waterDark} strokeWidth={6} strokeLinejoin="round" />
    <path d="M28 82 C28 94 36 102 46 104" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
  </svg>
);

/* ---------- onion ---------- */
export const Onion: React.FC<{ w?: number; cut?: number; t?: number }> = ({ w = 360, cut = 0, t = 0 }) => (
  <svg width={w} height={w} viewBox="0 0 360 360" style={{ overflow: "visible" }}>
    <path d="M180 20 C190 50 200 66 210 80" fill="none" stroke="#7DBF6A" strokeWidth={14} strokeLinecap="round" />
    <path d="M180 60 C260 70 330 150 330 220 C330 290 270 330 180 330 C90 330 30 290 30 220 C30 150 100 70 180 60 Z" fill="#E7B7E8" stroke="#8E4C98" strokeWidth={8} />
    {[0.78, 0.56, 0.34].map((s, i) => (
      <path key={i} d="M180 60 C260 70 330 150 330 220 C330 290 270 330 180 330 C90 330 30 290 30 220 C30 150 100 70 180 60 Z" fill="none" stroke="#B974C2" strokeWidth={5} transform={`translate(${180 * (1 - s)} ${200 * (1 - s) + 6}) scale(${s})`} />
    ))}
    {cut > 0 && <path d="M60 140 L300 330" stroke="#F7F6EC" strokeWidth={10} strokeLinecap="round" opacity={cut} />}
    {cut > 0.5 && [0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={150 + i * 28 + Math.sin(t * 2 + i) * 10} cy={110 - ((t * 60 + i * 30) % 120)} r={9 + (i % 3) * 3} fill="#CFE8FF" opacity={0.7 * (1 - ((t * 60 + i * 30) % 120) / 120)} />
    ))}
  </svg>
);

/* ---------- face front, right eye: gland + drain (viewBox 1080 x 740) ---------- */
type DM = {
  w?: number; t?: number;
  gland?: number;      // 0..1 show gland (see-through)
  lobes?: number;      // levator split + lobe labels
  drain?: number;      // 0..1 draws puncta -> canaliculi -> sac -> duct
  flow?: number;       // animated drops along the drain
  spill?: number;      // tears over lid margin
  glandHot?: number;   // highlight gland
  lab?: Record<string, number>;
  basal?: number;      // thin tear film drops
};
export const DrainMap: React.FC<DM> = ({ w = 900, t = 0, gland = 0, lobes = 0, drain = 0, flow = 0, spill = 0, glandHot = 0, lab = {}, basal = 0 }) => {
  const g = clamp(gland), lb = clamp(lobes), d = clamp(drain);
  const seg = (a: number, b: number) => clamp((d - a) / (b - a));
  const duct = seg(0.6, 1);
  const ductPath = "M690 402 C694 480 700 560 704 690";
  // droplet positions along the drain (parametric by hand)
  const path = [
    [583, 290], [600, 300], [640, 318], [676, 336], [690, 352], [690, 400], [694, 480], [700, 560], [704, 690],
  ];
  const at = (u: number) => {
    const n = path.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), k = f - i;
    return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
  };
  return (
    <svg width={w} height={(w * 740) / 1080} viewBox="0 0 1080 740" style={{ overflow: "visible" }}>
      <rect x={10} y={10} width={800} height={720} rx={80} fill={COL.skin} stroke={COL.skinLine} strokeWidth={8} />
      {/* brow */}
      <path d="M120 210 Q 400 20 700 210" fill="none" stroke="#6B4423" strokeWidth={22} strokeLinecap="round" opacity={0.85} />
      {/* nose bridge hint */}
      <path d="M790 250 Q 770 420 800 560" fill="none" stroke={COL.skinLine} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      {/* eye */}
      <defs><clipPath id="almond"><path d="M170 330 Q 400 130 640 330 Q 400 480 170 330 Z" /></clipPath></defs>
      <path d="M150 330 Q 400 100 660 330" fill="none" stroke={COL.skinLine} strokeWidth={8} strokeLinecap="round" />
      <path d="M170 330 Q 400 130 640 330 Q 400 480 170 330 Z" fill="#fff" stroke={C.forest} strokeWidth={7} />
      <g clipPath="url(#almond)">
        <circle cx={400} cy={322} r={96} fill="#8A6A2E" stroke="#5A431C" strokeWidth={6} />
        <circle cx={400} cy={322} r={40} fill="#14210C" />
        <circle cx={376} cy={296} r={14} fill="#fff" opacity={0.9} />
        {basal > 0 && <path d="M170 330 Q 400 150 640 330" fill="none" stroke={COL.water} strokeWidth={10} opacity={0.5 * basal} />}
      </g>
      {/* spill drops over lower lid */}
      {spill > 0 && [0, 1, 2].map((i) => {
        const k = ((t * 0.5 + i / 3) % 1);
        const x = 300 + i * 100 + Math.sin(i) * 10, y0 = 410, y = y0 + k * 270;
        return <g key={i} transform={`translate(${x} ${y})`} opacity={clamp(spill) * (1 - k * 0.7)}><path d="M0 -26 C0 -26 18 0 18 14 C18 24 10 30 0 30 C-10 30 -18 24 -18 14 C-18 0 0 -26 0 -26 Z" fill={COL.water} stroke={COL.waterDark} strokeWidth={3} /></g>;
      })}
      {/* gland (see-through) */}
      {g > 0 && (
        <g opacity={g}>
          <ellipse cx={245} cy={135} rx={125} ry={48} transform="rotate(-8 245 135)" fill={COL.gland} stroke={COL.glandDark} strokeWidth={7} opacity={0.95} />
          <ellipse cx={288} cy={226} rx={64} ry={21} transform="rotate(-4 288 226)" fill="#F6C463" stroke={COL.glandDark} strokeWidth={7} opacity={0.95} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={248 + i * 17} y1={246} x2={252 + i * 17} y2={262} stroke={COL.glandDark} strokeWidth={4} strokeLinecap="round" />)}
          {glandHot > 0 && <ellipse cx={265} cy={170} rx={190} ry={100} fill="none" stroke={C.red} strokeWidth={10} strokeDasharray="22 14" opacity={glandHot} />}
          {lb > 0 && (
            <g opacity={lb}>
              <path d="M110 192 Q 280 170 470 196" fill="none" stroke="#F7F0DC" strokeWidth={20} strokeLinecap="round" />
              <path d="M110 192 Q 280 170 470 196" fill="none" stroke={COL.boneLine} strokeWidth={4} strokeLinecap="round" strokeDasharray="2 14" />
            </g>
          )}
        </g>
      )}
      {/* drain */}
      {d > 0 && (
        <g>
          {/* canaliculi */}
          {seg(0.15, 0.45) > 0 && (
            <g opacity={seg(0.15, 0.45)}>
              <path d="M583 292 C 600 300 640 318 680 338" fill="none" stroke={COL.waterDark} strokeWidth={13} strokeLinecap="round" />
              <path d="M583 360 C 600 352 640 346 680 342" fill="none" stroke={COL.waterDark} strokeWidth={13} strokeLinecap="round" />
            </g>
          )}
          {/* puncta */}
          <g opacity={seg(0, 0.2)}>
            <circle cx={583} cy={290} r={11} fill="#fff" stroke={C.red} strokeWidth={6} />
            <circle cx={583} cy={361} r={11} fill="#fff" stroke={C.red} strokeWidth={6} />
          </g>
          {/* sac */}
          <g opacity={seg(0.4, 0.62)}>
            <ellipse cx={692} cy={352} rx={27} ry={52} fill={COL.water} stroke={COL.waterDark} strokeWidth={7} />
          </g>
          {/* duct */}
          {duct > 0 && <path d={ductPath} fill="none" stroke={COL.waterDark} strokeWidth={17} strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - duct)} />}
          {duct > 0 && <path d={ductPath} fill="none" stroke={COL.water} strokeWidth={7} strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - duct)} />}
        </g>
      )}
      {flow > 0 && [0, 1, 2, 3].map((i) => {
        const u = ((t * 0.28 + i / 4) % 1);
        const [x, y] = at(u);
        return <circle key={i} cx={x} cy={y} r={11} fill="#fff" stroke={COL.waterDark} strokeWidth={5} opacity={clamp(flow)} />;
      })}
      {/* labels */}
      <Tag x={245} y={110} tx={20} ty={40} text="Orbital lobe (larger)" o={lab.orb ?? 0} bg={COL.glandDark} size={28} />
      <Tag x={290} y={232} tx={20} ty={286} text="Palpebral lobe" o={lab.pal ?? 0} bg={COL.glandDark} size={28} />
      <Tag x={470} y={196} tx={830} ty={90} text="Levator tendon splits it" o={lab.lev ?? 0} bg="#8F7A3A" size={28} />
      <Tag x={190} y={150} tx={20} ty={100} text="Lacrimal gland" o={lab.gland ?? 0} bg={COL.glandDark} size={32} />
      <Tag x={583} y={290} tx={830} ty={180} text="Upper punctum" o={lab.pu ?? 0} bg={C.red} size={28} />
      <Tag x={583} y={361} tx={830} ty={250} text="Lower punctum" o={lab.pl ?? 0} bg={C.red} size={28} />
      <Tag x={630} y={327} tx={830} ty={330} text="Canaliculi" o={lab.can ?? 0} bg={COL.waterDark} size={28} />
      <Tag x={700} y={352} tx={830} ty={420} text="Lacrimal sac" o={lab.sac ?? 0} bg={COL.waterDark} size={28} />
      <Tag x={700} y={560} tx={830} ty={560} text="Nasolacrimal duct" o={lab.duct ?? 0} bg={COL.waterDark} size={28} />
      <Tag x={210} y={128} tx={20} ty={60} text="Up and out = factory" o={lab.up ?? 0} bg={COL.glandDark} size={28} />
      <Tag x={640} y={640} tx={400} ty={690} text="Down and in = drain" o={lab.down ?? 0} bg={COL.waterDark} size={28} />
    </svg>
  );
};

/* ---------- lateral nasal wall with the duct opening (viewBox 800 x 720) ---------- */
export const NoseSide: React.FC<{ w?: number; t?: number; p?: number; flow?: number; lab?: Record<string, number>; drops?: number }> = ({ w = 700, t = 0, p = 1, flow = 0, lab = {}, drops = 0 }) => {
  const ductD = "M170 70 C176 200 186 330 200 540";
  return (
    <svg width={w} height={(w * 720) / 800} viewBox="0 0 800 720" style={{ overflow: "visible" }}>
      <defs><clipPath id="cav"><path d="M70 140 C70 90 150 80 250 90 L700 120 C740 150 740 200 720 260 L720 600 L80 600 C60 540 60 300 70 140 Z" /></clipPath></defs>
      <path d="M70 140 C70 90 150 80 250 90 L700 120 C740 150 740 200 720 260 L720 600 L80 600 C60 540 60 300 70 140 Z" fill="#FBE3D7" stroke={COL.skinLine} strokeWidth={8} />
      <g clipPath="url(#cav)">
        {/* conchae */}
        <path d="M260 196 C400 160 560 172 700 230 C580 252 400 252 260 220 Z" fill={COL.mucosa} stroke={COL.mucosaDark} strokeWidth={6} />
        <path d="M260 316 C400 272 560 284 710 350 C590 376 420 372 260 342 Z" fill={COL.mucosa} stroke={COL.mucosaDark} strokeWidth={6} />
        <path d="M250 436 C400 384 570 396 700 470 C560 504 400 500 250 466 Z" fill={COL.mucosa} stroke={COL.mucosaDark} strokeWidth={6} />
        {/* floor */}
        <rect x={60} y={560} width={680} height={50} fill="#F7F0DC" stroke={COL.boneLine} strokeWidth={5} />
        {/* inferior meatus glow */}
        <path d="M250 466 C400 500 560 504 700 470 L700 560 L120 560 Z" fill={COL.water} opacity={0.25 * (lab.meatusGlow ?? 0)} />
      </g>
      {/* duct */}
      <g opacity={clamp(p)}>
        <path d={ductD} fill="none" stroke={COL.waterDark} strokeWidth={22} strokeLinecap="round" strokeDasharray={520} strokeDashoffset={520 * (1 - clamp(p))} />
        <path d={ductD} fill="none" stroke={COL.water} strokeWidth={9} strokeLinecap="round" strokeDasharray={520} strokeDashoffset={520 * (1 - clamp(p))} />
        <ellipse cx={170} cy={62} rx={42} ry={30} fill={COL.water} stroke={COL.waterDark} strokeWidth={7} />
        {/* valve of Hasner flap */}
        <path d="M188 536 C226 534 238 556 222 572 C214 550 200 546 188 548 Z" fill={COL.mucosaDark} />
      </g>
      {flow > 0 && [0, 1, 2].map((i) => {
        const u = ((t * 0.3 + i / 3) % 1);
        const y = 62 + u * 480, x = 170 + (y - 62) * 0.06;
        return <circle key={i} cx={x} cy={y} r={13} fill="#fff" stroke={COL.waterDark} strokeWidth={5} opacity={clamp(flow)} />;
      })}
      {drops > 0 && [0, 1, 2].map((i) => {
        const k = ((t * 0.7 + i / 3) % 1);
        return <circle key={i} cx={212 + i * 6} cy={560 + k * 90} r={11 - k * 4} fill={COL.water} stroke={COL.waterDark} strokeWidth={4} opacity={clamp(drops) * (1 - k * 0.6)} />;
      })}
      <text x={40} y={640} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.forest} opacity={0.0}>nostril</text>
      <Tag x={170} y={62} tx={290} ty={46} text="Lacrimal sac" o={lab.sac ?? 0} bg={COL.waterDark} size={28} />
      <Tag x={176} y={200} tx={290} ty={150} text="Nasolacrimal duct ≈ 17 mm" o={lab.duct ?? 0} bg={COL.waterDark} size={28} />
      <Tag x={520} y={470} tx={330} ty={640} text="Inferior concha" o={lab.conch ?? 0} bg={COL.mucosaDark} size={28} />
      <Tag x={420} y={530} tx={470} ty={690} text="Inferior meatus" o={lab.meat ?? 0} bg={COL.waterDark} size={28} />
      <Tag x={220} y={552} tx={440} ty={575} text="Valve of Hasner" o={lab.valve ?? 0} bg={C.red} size={26} />
      
    </svg>
  );
};

/* ---------- tear film cross-section (viewBox 900 x 560) ---------- */
export const TearFilmX: React.FC<{ w?: number; t?: number; p?: number; lab?: Record<string, number> }> = ({ w = 880, t = 0, p = 1, lab = {} }) => {
  const a = clamp(p * 3), b = clamp(p * 3 - 1), c = clamp(p * 3 - 2);
  return (
    <svg width={w} height={(w * 560) / 900} viewBox="0 0 900 560" style={{ overflow: "visible" }}>
      <rect x={20} y={300 + 150} width={860} height={100} rx={18} fill="#F4C9C0" stroke="#C9887A" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={36 + i * 70} y={460} width={60} height={70} rx={12} fill="#F7DAD2" stroke="#C9887A" strokeWidth={3} />)}
      {/* mucin */}
      <g opacity={a}>
        <rect x={20} y={410} width={860} height={40} fill={COL.mucin} stroke={COL.mucinDark} strokeWidth={5} />
        {[90, 270, 480, 700].map((x, i) => <path key={i} d={`M${x} 450 q 0 -50 30 -50 q 30 0 30 50 z`} fill="#A5D894" stroke={COL.mucinDark} strokeWidth={4} />)}
      </g>
      {/* aqueous */}
      <g opacity={b}>
        <rect x={20} y={230} width={860} height={180} fill={COL.water} stroke={COL.waterDark} strokeWidth={5} opacity={0.85} />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={100 + i * 135 + Math.sin(t * 1.5 + i) * 14} cy={290 + (i % 3) * 40 + Math.cos(t * 1.2 + i) * 8} r={10} fill="#fff" opacity={0.55} />)}
      </g>
      {/* lipid */}
      <g opacity={c}>
        <rect x={20} y={196} width={860} height={34} fill={COL.lipid} stroke={COL.lipidDark} strokeWidth={5} />
        {[120, 300, 520, 740].map((x, i) => <ellipse key={i} cx={x} cy={214} rx={26} ry={9} fill="#FFF3B0" opacity={0.9} />)}
      </g>
      <Tag x={800} y={214} tx={880} ty={110} text="Lipid · 50–100 nm" o={(lab.lip ?? 0) * c} bg={COL.lipidDark} size={30} anchor="end" />
      <Tag x={600} y={320} tx={880} ty={190} text="Aqueous" o={(lab.aq ?? 0) * b} bg={COL.waterDark} size={30} anchor="end" />
      <Tag x={440} y={430} tx={880} ty={280} text="Mucin" o={(lab.muc ?? 0) * a} bg={COL.mucinDark} size={30} anchor="end" />
      <Tag x={520} y={500} tx={880} ty={380} text="Cornea" o={lab.cor ?? 0} bg="#B05A4A" size={30} anchor="end" />
      <text x={30} y={150} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.forest} opacity={lab.air ?? 0}>air</text>
    </svg>
  );
};

/* ---------- node chain for the nerve pathway ---------- */
export type Node = { id: string; title: string; sub?: string; kind: "para" | "sens" | "mix" | "end" };
const KC: Record<string, string> = { para: COL.para, sens: COL.sens, mix: "#8F6FD0", end: COL.glandDark };
export const NodeBox: React.FC<{ x: number; y: number; w?: number; h?: number; n: Node; o: number; hot?: boolean; fs?: number }> = ({ x, y, w = 400, h = 130, n, o, hot, fs = 32 }) => {
  const lines = n.title.split("\n");
  const total = lines.length + (n.sub ? 0.85 : 0);
  const y0 = h / 2 - (total * fs * 1.15) / 2 + fs * 0.95;
  return (
    <g opacity={o} transform={`translate(${x} ${y + (1 - o) * 24})`}>
      <rect width={w} height={h} rx={28} fill={hot ? KC[n.kind] : C.card} stroke={KC[n.kind]} strokeWidth={hot ? 0 : 6} />
      {lines.map((l, i) => <text key={i} x={w / 2} y={y0 + i * fs * 1.15} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={hot ? "#fff" : C.forest}>{l}</text>)}
      {n.sub && <text x={w / 2} y={y0 + lines.length * fs * 1.15 - 2} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={fs * 0.72} fill={hot ? "#EAF3FF" : KC[n.kind]}>{n.sub}</text>}
    </g>
  );
};
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; o: number; color?: string }> = ({ x1, y1, x2, y2, o, color = C.forest }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={8} strokeLinecap="round" />
      <path d={`M${x2} ${y2} l ${-26 * Math.cos(a - 0.5)} ${-26 * Math.sin(a - 0.5)} M${x2} ${y2} l ${-26 * Math.cos(a + 0.5)} ${-26 * Math.sin(a + 0.5)}`} stroke={color} strokeWidth={8} strokeLinecap="round" fill="none" />
    </g>
  );
};

/* ---------- sobbing breath trace ---------- */
export const Sob: React.FC<{ w?: number; t?: number; p?: number }> = ({ w = 820, t = 0, p = 1 }) => {
  const pts: string[] = [];
  const N = 240;
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = 30 + u * 740;
    const hold = u > 0.52 && u < 0.64;
    const ph = (u * 9) % 1; // jerky inhale: quick rise in steps, slow fall
    const saw = ph < 0.5 ? Math.floor(ph * 6) / 3 * (0.6 + 0.4 * Math.sin(u * 40)) : 1 - (ph - 0.5) * 2;
    const y = hold ? 150 - 52 : 150 - saw * 78;
    pts.push(`${x},${y}`);
  }
  return (
    <svg width={w} height={w * 0.3} viewBox="0 0 800 240" style={{ overflow: "visible" }}>
      <rect x={0} y={0} width={800} height={240} rx={30} fill={C.card} stroke={C.line} strokeWidth={4} />
      <clipPath id="sobc"><rect x={0} y={0} width={800 * clamp(p)} height={240} /></clipPath>
      <line x1={30} y1={150} x2={770} y2={150} stroke={C.line} strokeWidth={3} strokeDasharray="8 10" />
      <polyline clipPath="url(#sobc)" points={pts.join(" ")} fill="none" stroke={COL.waterDark} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
      <text x={400} y={212} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.matchaDark}>breathing while sobbing: jerky in, brief hold</text>
    </svg>
  );
};

/* ---------- three tear-type icons ---------- */
export const Heart: React.FC<{ w?: number }> = ({ w = 200 }) => (
  <svg width={w} height={w} viewBox="0 0 200 200"><path d="M100 176 C20 120 12 70 48 50 C74 36 94 52 100 70 C106 52 126 36 152 50 C188 70 180 120 100 176 Z" fill="#E8503C" stroke="#8F2A22" strokeWidth={8} strokeLinejoin="round" /></svg>
);
export const Speck: React.FC<{ w?: number }> = ({ w = 200 }) => (
  <svg width={w} height={w} viewBox="0 0 200 200"><circle cx={100} cy={100} r={26} fill="#6B5A4A" />{[[40, 50], [160, 60], [60, 150], [150, 150], [100, 24]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#9B8A78" />)}</svg>
);

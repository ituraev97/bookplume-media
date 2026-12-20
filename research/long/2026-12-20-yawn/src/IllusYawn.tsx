import React from "react";
import { C, FONT } from "./kit";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const COL = {
  skin: "#F2C79B", skinLine: "#D49A63", bone: "#F7F0DC", boneLine: "#CDBB91", brain: "#F4A9B8", brainLine: "#D9778C",
  cav: "#7A2E3A", tongue: "#E7737F", air: "#CFE8FF", airLine: "#6FA8DC", musc: "#D64B3E", muscDark: "#8F2A22",
  nerve: "#F2D14E", hyp: "#F0AE3C", cart: "#C9D6E8", ink: "#1F2A14", teeth: "#FFFDF2", blue: "#2F7BEA",
};

export const Tag: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; o?: number; bg?: string; color?: string; size?: number; anchor?: "start" | "end" }> = ({ x, y, tx, ty, text, o = 1, bg = C.forest, color = C.paper, size = 30, anchor = "start" }) => {
  if (o <= 0.01) return null;
  const w = text.length * size * 0.6 + 34, h = size + 18;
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

const PIV = [365, 450];
const rot = (x: number, y: number, a: number): [number, number] => {
  const r = (a * Math.PI) / 180, dx = x - PIV[0], dy = y - PIV[1];
  return [PIV[0] + dx * Math.cos(r) - dy * Math.sin(r), PIV[1] + dx * Math.sin(r) + dy * Math.cos(r)];
};
const pts = (a: [number, number][]) => a.map((p) => p.join(",")).join(" ");

export type HeadProps = {
  w?: number;
  open?: number; // 0..1 jaw / yawn amount
  lab?: Record<string, number>; // label opacities
  hl?: string; // highlight key: lat, mas, tem, med, brain, hyp, stem, tube, tongue, pharynx, condyle, larynx, tmj
  mus?: Record<string, number>; // muscle visibility 0..1
  nerves?: number; // 0..1 draw nerve lines
  air?: number; // 0..1 airflow arrows
  tube?: number; // 0..1 eustachian tube open
  tears?: number; // 0..1
  brain?: number; // 1 show brain
  pulse?: number; // -1 none, 0..1 signal travelling down brainstem
  slip?: number; // 0..1 dislocation slip
  t?: number;
};

export const Head: React.FC<HeadProps> = ({ w = 800, open = 0, lab = {}, hl = "", mus = {}, nerves = 0, air = 0, tube = 0, tears = 0, brain = 1, pulse = -1, slip = 0, t = 0 }) => {
  const o = clamp(open);
  const ang = o * 27 + slip * 12;
  const wid = 46 + 66 * o;
  const dy = o * 38;
  const M = (k: string) => (mus[k] ?? 0);
  const hot = (k: string, base: string, on: string) => (hl === k ? on : base);
  const pa = (x: number, y: number) => rot(x, y, ang);
  const cond = pa(372, 448);
  const slide = o * 16 + slip * 40;
  return (
    <svg width={w * 1.25} height={w} viewBox="-200 0 1000 800" style={{ overflow: "visible" }}>
      {/* neck */}
      <path d="M255 520 L262 800 L535 800 L505 655 L430 610 Z" fill={COL.skin} stroke={COL.skinLine} strokeWidth={5} />
      <rect x={340} y={560} width={26} height={240} rx={13} fill="#F1B7C0" opacity={0.0} />
      {/* skin head silhouette (upper) */}
      <path d="M210 560 C115 470 105 300 190 190 C270 90 450 55 560 125 C640 175 655 270 652 330 L670 372 C692 395 714 420 708 436 C702 452 686 454 674 454 L674 484 L430 484 L380 470 L300 490 L262 560 Z" fill={COL.skin} stroke={COL.skinLine} strokeWidth={6} strokeLinejoin="round" />
      {/* skull bone */}
      <path d="M222 405 C172 250 235 115 400 102 C540 100 622 190 620 320 L600 346 L560 382 L480 402 L400 402 C340 412 262 424 222 405 Z" fill={COL.bone} stroke={COL.boneLine} strokeWidth={5} />
      {/* maxilla + upper teeth */}
      <path d="M560 382 L640 392 L668 440 L670 484 L470 484 L420 470 L440 410 Z" fill={COL.bone} stroke={COL.boneLine} strokeWidth={5} strokeLinejoin="round" />
      <rect x={530} y={478} width={142} height={20} rx={8} fill={COL.teeth} stroke={COL.boneLine} strokeWidth={3} />
      {/* brain */}
      {brain > 0 && (
        <g opacity={brain * (Object.values(mus).some((v) => v > 0) ? 0.28 : 1)}>
          <path d="M255 322 C235 222 300 142 410 137 C520 137 585 217 572 300 C565 345 520 362 470 360 C440 358 400 360 330 350 C285 345 262 340 255 322 Z" fill={hot("brain", COL.brain, "#FF8FA6")} stroke={COL.brainLine} strokeWidth={5} />
          <path d="M300 250 C330 200 380 190 420 215 M420 215 C460 190 520 200 540 250 M330 300 C380 270 430 290 470 270" fill="none" stroke={COL.brainLine} strokeWidth={4} opacity={0.6} strokeLinecap="round" />
          <ellipse cx={320} cy={376} rx={58} ry={34} fill="#EE97A9" stroke={COL.brainLine} strokeWidth={4} />
          <path d="M372 352 L408 352 L402 470 L376 470 Z" fill={hot("stem", "#EE97A9", "#FF6F8E")} stroke={COL.brainLine} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={452} cy={346} r={hl === "hyp" ? 19 : 13} fill={COL.hyp} stroke={hl === "hyp" ? "#fff" : "#B87A12"} strokeWidth={hl === "hyp" ? 5 : 3} />
          {pulse >= 0 && <circle cx={390} cy={352 + pulse * 118} r={13} fill={COL.nerve} stroke="#fff" strokeWidth={4} />}
        </g>
      )}
      {/* airway cavity (pharynx column) */}
      <rect x={372} y={412} width={wid} height={250} rx={18} fill={hl === "pharynx" ? "#9FD0FF" : COL.air} stroke={COL.airLine} strokeWidth={5} />
      <rect x={374} y={660} width={44} height={140} fill={COL.air} stroke={COL.airLine} strokeWidth={5} />
      {/* soft palate */}
      <path d={`M470 486 C430 482 400 ${462 - o * 22} 376 ${436 - o * 26}`} fill="none" stroke="#E98E96" strokeWidth={22} strokeLinecap="round" />
      {/* mouth cavity */}
      <polygon points={`${674},484 ${430},486 ${372 + wid},560 ${372 + wid},${600 + dy * 0.6} ${670},${640 + dy}`} fill={COL.cav} opacity={0.0} />
      <path d={`M674 484 L${440} 488 L${372 + wid} 520 L${372 + wid} ${650 + dy * 0.2} L${690} ${560 + o * 90} Z`} fill={COL.cav} opacity={o > 0.02 ? 1 : 0} />
      {/* hyoid + larynx */}
      <g transform={`translate(0 ${dy})`}>
        <path d="M412 586 q 22 16 44 0" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
        <path d="M412 586 q 22 16 44 0" fill="none" stroke={hot("larynx", COL.boneLine, "#E3A12B")} strokeWidth={7} strokeLinecap="round" />
        <rect x={396} y={620} width={52} height={64} rx={14} fill={hot("larynx", COL.cart, "#F6C86B")} stroke={COL.airLine} strokeWidth={4} />
      </g>
      {/* eustachian tube + ear */}
      <g>
        <circle cx={338} cy={398} r={22} fill="#FFFDF2" stroke={COL.boneLine} strokeWidth={4} />
        <path d="M356 404 L388 430" stroke={tube > 0.5 || hl === "tube" ? "#2F7BEA" : "#9AA9BE"} strokeWidth={tube > 0.5 || hl === "tube" ? 13 : 5} strokeLinecap="round" strokeDasharray={tube > 0.5 ? `${10} ${8}` : "none"} strokeDashoffset={-t * 30} />
      </g>
      {/* mandible group */}
      <g transform={`rotate(${ang} ${PIV[0]} ${PIV[1]})`}>
        <path d="M365 440 C330 450 322 520 340 575 L400 612 C480 642 580 642 640 612 C672 596 692 560 688 520 L678 486 L440 490 L400 470 C385 455 380 445 365 440 Z" fill={hl === "tmj" ? "#FFE9A8" : COL.skin} stroke={COL.skinLine} strokeWidth={6} strokeLinejoin="round" />
        <path d="M368 436 C345 450 338 520 352 570 L402 596 C480 624 575 626 628 598 C660 582 676 556 672 524 L664 496 L450 498 L405 474 C390 458 385 446 368 436 Z" fill={COL.bone} stroke={COL.boneLine} strokeWidth={4} opacity={0.96} />
        <rect x={520} y={486} width={150} height={20} rx={8} fill={COL.teeth} stroke={COL.boneLine} strokeWidth={3} />
        <ellipse cx={560 - o * 36} cy={472 + o * 8} rx={86} ry={32 - o * 8} fill={hl === "tongue" ? "#FF8A96" : COL.tongue} stroke="#B94A5A" strokeWidth={4} />
      </g>
      {/* condyle dot */}
      <circle cx={cond[0] + slide} cy={cond[1]} r={hl === "condyle" || hl === "tmj" ? 17 : 11} fill={hl === "condyle" || hl === "tmj" ? "#FFD84A" : COL.bone} stroke={hl === "condyle" || hl === "tmj" ? "#fff" : COL.boneLine} strokeWidth={hl === "condyle" || hl === "tmj" ? 5 : 3} />
      {/* muscles */}
      {M("tem") > 0 && <polygon points={pts([[392, 250], [520, 262], [506, 340], pa(410, 452), [396, 352]])} fill={COL.musc} stroke={COL.muscDark} strokeWidth={4} opacity={M("tem") * 0.9} />}
      {M("mas") > 0 && <polygon points={pts([[430, 430], [486, 434], pa(392, 590), pa(336, 570)])} fill={"#E0584B"} stroke={COL.muscDark} strokeWidth={4} opacity={M("mas") * 0.9} />}
      {M("med") > 0 && <line x1={448} y1={470} x2={pa(362, 556)[0]} y2={pa(362, 556)[1]} stroke="#B33A30" strokeWidth={20} strokeLinecap="round" strokeDasharray="26 12" opacity={M("med")} />}
      {M("lat") > 0 && <line x1={cond[0] + slide + 10} y1={cond[1] + 4} x2={462} y2={474} stroke={hl === "lat" ? "#FF3B2F" : COL.musc} strokeWidth={hl === "lat" ? 26 : 20} strokeLinecap="round" opacity={M("lat")} />}
      {/* eye */}
      <g>
        <ellipse cx={590} cy={298} rx={26} ry={Math.max(3, 18 * (1 - o * 0.85))} fill="#fff" stroke={COL.ink} strokeWidth={4} />
        {o < 0.7 && <circle cx={598} cy={298} r={9} fill={COL.ink} />}
        {tears > 0 && <path d={`M590 ${330 + (1 - tears) * 6} q 10 18 0 28 q -10 -10 0 -28 z`} fill="#58B2FF" opacity={tears} />}
      </g>
      {/* nerves */}
      {nerves > 0 && (
        <g opacity={nerves} fill="none" stroke={COL.nerve} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M396 420 C420 460 440 470 470 478" stroke="#E8A92B" />
          <path d="M385 410 C470 380 540 340 586 316" />
          <path d="M386 440 C390 520 400 580 420 625" stroke="#59C27A" />
          <path d="M392 452 C450 500 500 500 560 478" stroke="#B782F0" />
        </g>
      )}
      {/* airflow arrows */}
      {air > 0 && [0, 1, 2].map((i) => {
        const k = ((t * 0.9 + i / 3) % 1);
        const x = 780 - k * 330, y = 520 + k * 60 + i * 6;
        return <path key={i} d={`M${x} ${y} l -34 -16 l 0 32 z`} fill={COL.blue} opacity={air * (1 - Math.abs(k - 0.5) * 1.4)} />;
      })}
      {/* labels */}
      <Tag x={470} y={346} tx={530} ty={104} text="Hypothalamus" o={lab.hyp ?? 0} bg="#B87A12" size={28} />
      <Tag x={392} y={440} tx={430} ty={738} text="Brainstem" o={lab.stem ?? 0} bg="#D9778C" size={28} />
      <Tag x={cond[0] + slide} y={cond[1]} tx={150} ty={450} text="Condyle" o={lab.condyle ?? 0} bg={C.forest} size={28} anchor="end" />
      <Tag x={cond[0] + slide} y={cond[1]} tx={150} ty={410} text="TMJ" o={lab.tmj ?? 0} bg="#C9962B" size={28} anchor="end" />
      <Tag x={560} y={600 + dy * 0.8} tx={560} ty={770} text="Mandible" o={lab.mand ?? 0} bg={C.forest} size={28} />
      <Tag x={430} y={462} tx={130} ty={540} text="Lateral pterygoid" o={lab.lat ?? 0} bg={COL.muscDark} size={28} anchor="end" />
      <Tag x={500} y={500 + o * 6} tx={690} ty={650} text="Tongue" o={lab.tongue ?? 0} bg="#B94A5A" size={28} />
      <Tag x={432} y={600 + dy} tx={560} ty={768} text="Larynx" o={lab.larynx ?? 0} bg="#C9962B" size={28} />
      <Tag x={434} y={586 + dy} tx={150} ty={640} text="Hyoid bone" o={lab.hyoid ?? 0} bg={C.forest} size={28} anchor="end" />
      <Tag x={372 + wid * 0.5} y={520} tx={130} ty={540} text="Pharynx" o={lab.pharynx ?? 0} bg={COL.blue} size={28} anchor="end" />
      <Tag x={380} y={420} tx={130} ty={330} text="Eustachian tube" o={lab.tube ?? 0} bg={COL.blue} size={28} anchor="end" />
      <Tag x={338} y={398} tx={150} ty={250} text="Middle ear" o={lab.ear ?? 0} bg={C.forest} size={28} anchor="end" />
      <Tag x={590} y={300} tx={470} ty={50} text="Eye muscles squeeze" o={lab.eye ?? 0} bg={C.forest} size={28} />
      <Tag x={440} y={520} tx={130} ty={640} text="Masseter" o={lab.mas ?? 0} bg={COL.muscDark} size={28} anchor="end" />
      <Tag x={470} y={290} tx={560} ty={30} text="Temporalis" o={lab.tem ?? 0} bg={COL.muscDark} size={28} />
      <Tag x={420} y={500} tx={130} ty={740} text="Medial pterygoid" o={lab.med ?? 0} bg={COL.muscDark} size={28} anchor="end" />
      <Tag x={560} y={330} tx={680} ty={190} text="VII" o={lab.n7 ?? 0} bg="#9A7A10" size={30} />
      <Tag x={470} y={478} tx={690} ty={560} text="V" o={lab.n5 ?? 0} bg="#C98A1B" size={30} />
      <Tag x={410} y={560} tx={150} ty={560} text="IX · X" o={lab.n910 ?? 0} bg="#2E8F52" size={30} anchor="end" />
      <Tag x={540} y={490} tx={690} ty={620} text="XII" o={lab.n12 ?? 0} bg="#7C4DC4" size={30} />
    </svg>
  );
};

/* ------------- brain schematic (sagittal) ------------- */
export const BrainSag: React.FC<{ w?: number; hl?: string; lab?: Record<string, number>; pulse?: number; heat?: number }> = ({ w = 800, hl = "", lab = {}, pulse = -1, heat = 0 }) => (
  <svg width={w} height={w * 0.85} viewBox="0 0 800 680" style={{ overflow: "visible" }}>
    <path d="M110 330 C80 160 230 50 400 50 C590 50 720 160 700 320 C690 400 620 420 560 410 L470 410 C420 430 330 430 270 410 C170 400 120 380 110 330 Z" fill={hl === "cortex" ? "#FF8FA6" : COL.brain} stroke={COL.brainLine} strokeWidth={6} />
    <path d="M190 220 C240 150 330 140 380 190 M420 170 C480 120 590 130 630 210 M220 320 C300 270 380 290 430 250 M460 300 C520 260 600 290 640 330" fill="none" stroke={COL.brainLine} strokeWidth={5} opacity={0.55} strokeLinecap="round" />
    <ellipse cx={380} cy={300} rx={64} ry={42} fill="#F8C6D0" stroke={COL.brainLine} strokeWidth={4} />
    <circle cx={400} cy={372} r={hl === "hyp" ? 30 : 22} fill={COL.hyp} stroke={hl === "hyp" ? "#fff" : "#B87A12"} strokeWidth={hl === "hyp" ? 7 : 4} />
    <ellipse cx={560} cy={470} rx={110} ry={62} fill="#EE97A9" stroke={COL.brainLine} strokeWidth={5} />
    <path d="M390 395 L470 395 L452 560 L520 640 L452 660 L400 580 Z" fill={hl === "stem" ? "#FF6F8E" : "#EE97A9"} stroke={COL.brainLine} strokeWidth={5} strokeLinejoin="round" />
    <path d="M452 660 L470 760" stroke={COL.brainLine} strokeWidth={30} strokeLinecap="round" opacity={0.0} />
    {heat > 0 && <circle cx={380} cy={220} r={160} fill="#FF5A3C" opacity={0.22 * heat} />}
    {pulse >= 0 && <circle cx={430 + pulse * 20} cy={400 + pulse * 190} r={16} fill={COL.nerve} stroke="#fff" strokeWidth={5} />}
    <Tag x={400} y={372} tx={40} ty={420} text="Hypothalamus" o={lab.hyp ?? 0} bg="#B87A12" size={32} />
    <Tag x={380} y={300} tx={40} ty={230} text="Thalamus" o={lab.thal ?? 0} bg={C.forest} size={32} />
    <Tag x={430} y={500} tx={40} ty={600} text="Brainstem" o={lab.stem ?? 0} bg="#D9778C" size={32} />
    <Tag x={600} y={480} tx={560} ty={600} text="Cerebellum" o={lab.cer ?? 0} bg={C.forest} size={32} />
  </svg>
);

/* ------------- chest: breath ------------- */
export const Chest: React.FC<{ w?: number; p?: number; lab?: Record<string, number> }> = ({ w = 700, p = 0, lab = {} }) => {
  const dome = 410 - 90 * (1 - p) + 60 * p;
  return (
    <svg width={w} height={w * 0.95} viewBox="0 0 700 665" style={{ overflow: "visible" }}>
      <path d="M350 40 L350 170" stroke={COL.airLine} strokeWidth={26} strokeLinecap="round" />
      <g transform={`translate(350 ${290}) scale(${1 + 0.1 * p} ${1 + 0.12 * p}) translate(-350 -290)`}>
        <path d="M330 170 C250 160 130 230 120 360 C115 450 190 470 330 460 Z" fill={COL.air} stroke={COL.airLine} strokeWidth={7} />
        <path d="M370 170 C450 160 570 230 580 360 C585 450 510 470 370 460 Z" fill={COL.air} stroke={COL.airLine} strokeWidth={7} />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${90 - i * 6 - p * 14} ${190 + i * 62} C${150} ${150 + i * 62} ${250} ${170 + i * 62} ${340} ${220 + i * 62}`} fill="none" stroke={COL.boneLine} strokeWidth={14} strokeLinecap="round" opacity={0.9} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <path key={"r" + i} d={`M${610 + i * 6 + p * 14} ${190 + i * 62} C${550} ${150 + i * 62} ${450} ${170 + i * 62} ${360} ${220 + i * 62}`} fill="none" stroke={COL.boneLine} strokeWidth={14} strokeLinecap="round" opacity={0.9} />
      ))}
      <path d={`M80 ${dome + 90} C 200 ${dome - 30 + 40 * p} 500 ${dome - 30 + 40 * p} 620 ${dome + 90} L620 ${dome + 130} L80 ${dome + 130} Z`} fill={COL.musc} stroke={COL.muscDark} strokeWidth={6} />
      <Tag x={350} y={dome + 40} tx={410} ty={630} text="Diaphragm flattens" o={lab.dia ?? 0} bg={COL.muscDark} size={30} />
      <Tag x={90} y={260} tx={20} ty={60} text="Rib muscles lift ribs" o={lab.rib ?? 0} bg={C.forest} size={30} />
      <Tag x={350} y={120} tx={400} ty={60} text="Trachea" o={lab.tra ?? 0} bg={COL.blue} size={30} />
    </svg>
  );
};

/* ------------- faces ------------- */
export const Face: React.FC<{ w?: number; yawn?: number; tone?: string; ring?: boolean }> = ({ w = 160, yawn = 0, tone = "#F2C79B", ring = false }) => (
  <svg width={w} height={w} viewBox="0 0 160 160" style={{ overflow: "visible" }}>
    <circle cx={80} cy={80} r={64} fill={tone} stroke={COL.skinLine} strokeWidth={5} />
    {ring && <circle cx={80} cy={80} r={74} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="10 9" />}
    <ellipse cx={56} cy={62} rx={9} ry={Math.max(2, 9 * (1 - yawn))} fill={COL.ink} />
    <ellipse cx={104} cy={62} rx={9} ry={Math.max(2, 9 * (1 - yawn))} fill={COL.ink} />
    <ellipse cx={80} cy={112} rx={16 + 10 * yawn} ry={6 + 26 * yawn} fill={COL.cav} stroke={COL.ink} strokeWidth={4} />
  </svg>
);

/* ------------- hypothesis icons ------------- */
export const Thermo: React.FC<{ w?: number; p?: number }> = ({ w = 300, p = 0 }) => (
  <svg width={w} height={w} viewBox="0 0 300 300">
    <rect x={120} y={20} width={60} height={190} rx={30} fill="#fff" stroke={C.forest} strokeWidth={8} />
    <circle cx={150} cy={232} r={44} fill="#fff" stroke={C.forest} strokeWidth={8} />
    <rect x={136} y={40 + 130 * p} width={28} height={175 - 130 * p} rx={14} fill={p > 0.5 ? COL.blue : C.red} />
    <circle cx={150} cy={232} r={32} fill={p > 0.5 ? COL.blue : C.red} />
  </svg>
);
export const Sun: React.FC<{ w?: number; p?: number }> = ({ w = 300, p = 0 }) => (
  <svg width={w} height={w} viewBox="0 0 300 300">
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={150 + Math.cos((i / 12) * 6.283) * (96 + 6 * p)} y1={150 + Math.sin((i / 12) * 6.283) * (96 + 6 * p)} x2={150 + Math.cos((i / 12) * 6.283) * (130 + 12 * p)} y2={150 + Math.sin((i / 12) * 6.283) * (130 + 12 * p)} stroke={C.bananaDark} strokeWidth={14} strokeLinecap="round" />
    ))}
    <circle cx={150} cy={150} r={78} fill={C.banana} stroke={C.bananaDark} strokeWidth={8} />
  </svg>
);
export const Bubbles: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <svg width={w} height={w} viewBox="0 0 300 300">
    <rect x={20} y={40} width={170} height={110} rx={40} fill={C.matcha} /><path d="M60 150 l-10 40 l50 -40 z" fill={C.matcha} />
    <rect x={110} y={140} width={170} height={110} rx={40} fill={C.banana} /><path d="M240 250 l10 38 l-50 -38 z" fill={C.banana} />
  </svg>
);

/* ------------- countdown ring ------------- */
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

/* ------------- heart-rate sketch ------------- */
export const HR: React.FC<{ w?: number; p?: number }> = ({ w = 900, p = 0 }) => {
  const N = 60, pts2: string[] = [];
  for (let i = 0; i <= N; i++) {
    const x = (i / N) * 860 + 20;
    const bump = Math.exp(-Math.pow((i - 24) / 7, 2)) * 120 + Math.exp(-Math.pow((i - 38) / 12, 2)) * 40;
    const y = 250 - bump * clamp(p * 1.0);
    pts2.push(`${x},${y - 6 * Math.sin(i * 0.9) * 0.4}`);
  }
  const shown = Math.floor(N * clamp(p * 1.15));
  return (
    <svg width={w} height={w * 0.4} viewBox="0 0 900 360">
      <rect x={4} y={4} width={892} height={352} rx={30} fill={C.card} stroke={C.line} strokeWidth={5} />
      <line x1={20} y1={250} x2={880} y2={250} stroke={C.line} strokeWidth={4} strokeDasharray="10 10" />
      <polyline points={pts2.slice(0, shown + 1).join(" ")} fill="none" stroke={C.red} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <text x={30} y={60} fontFamily={FONT} fontWeight={800} fontSize={38} fill={C.forest}>Heart rate around a yawn</text>
      <text x={730} y={330} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.matcha}>~10–15 s</text>
    </svg>
  );
};

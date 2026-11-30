import React from "react";
import { AbsoluteFill, Composition, Img, staticFile } from "remotion";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { C, FONT } from "./kit";
import { EP } from "./ep";
import { Chip } from "./ScenesP";
import { LogoMark } from "./Illus10";
import type { EpId, Shape } from "./epTypes";

const ell = (s: Shape, extra: React.SVGProps<SVGEllipseElement>) => <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot ?? 0} ${s.cx} ${s.cy})`} {...extra} />;
const PlateMany: React.FC<{ w: number; many: EpId[] }> = ({ w, many }) => {
  const h = (w * EP.plateH) / EP.plateW;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <Img src={staticFile(EP.plate)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      <svg width={w} height={h} viewBox={`0 0 ${EP.plateW} ${EP.plateH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {many.map((e) => (
          <g key={e.id}>
            {e.shapes.map((s, i) => ell(s, { key: i, fill: e.color, fillOpacity: 0.22, stroke: "#fff", strokeWidth: EP.stroke + 10 }))}
            {e.shapes.map((s, i) => ell(s, { key: `b${i}`, fill: "none", stroke: e.color, strokeWidth: EP.stroke }))}
            <circle cx={e.badge[0]} cy={e.badge[1]} r={EP.badgeR} fill={e.color} stroke={C.forest} strokeWidth={EP.stroke * 0.5} />
            <text x={e.badge[0]} y={e.badge[1] + EP.badgeR * 0.38} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={EP.badgeR * 1.2} fill={C.paper}>{e.letter}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};
const get = (...ids: string[]) => ids.map((i) => EP.ids.find((e) => e.id === i)!);
const SL: { title: string; items: { id: string; text: string }[] }[] = [
  { title: "", items: [] },
  { title: "UPPER FACE", items: [
    { id: "TE", text: "Temporal: up over the temple to the forehead. Raises the eyebrows." },
    { id: "ZY", text: "Zygomatic: across the cheek toward the eye. Closes the eyes." } ] },
  { title: "LOWER FACE", items: [
    { id: "BU", text: "Buccal: to the cheek and the muscles around the mouth." },
    { id: "MM", text: "Marginal mandibular: along the jaw. Moves the lower lip." } ] },
  { title: "NECK", items: [
    { id: "CE", text: "Cervical: the only one that goes down into the neck. Supplies the platysma." } ] },
  { title: "", items: [] },
  { title: "", items: [] },
];
const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: C.paper, fontFamily: FONT }}>{children}</AbsoluteFill>;
const Slide: React.FC<{ n: number }> = ({ n }) => {
  const s = SL[n];
  if (n === 0) return (
    <Frame>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 50, textAlign: "center", fontWeight: 800, fontSize: 96, color: C.forest, lineHeight: 1 }}>Facial nerve<br />cheat sheet 🧠</div>
      <div style={{ position: "absolute", left: 60, top: 260, width: 440, borderRadius: 24, overflow: "hidden", border: `6px solid ${C.forest}`, background: C.paper }}><PlateMany w={428} many={EP.ids} /></div>
      <div style={{ position: "absolute", left: 540, top: 300, width: 500 }}>
        {EP.mnemonic.split(" ").map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, height: 120 }}>
            <Chip e={EP.ids[i]} size={84} />
            <div style={{ fontWeight: 800, fontSize: 60, color: C.forest }}><span style={{ color: EP.ids[i].color }}>{w[0]}</span>{w.slice(1)}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1235, textAlign: "center", fontWeight: 800, fontSize: 50, color: C.matcha }}>Swipe →</div>
    </Frame>
  );
  if (n === 4) return (
    <Frame>
      <div style={{ position: "absolute", left: 60, top: 50, fontWeight: 800, fontSize: 70, color: C.forest }}>The order to remember</div>
      <div style={{ position: "absolute", left: 60, top: 150, fontWeight: 700, fontSize: 38, color: C.matcha }}>top of the face → down to the neck</div>
      <div style={{ position: "absolute", left: 60, top: 250, width: 960 }}>
        {EP.ids.map((e, i) => (
          <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 24, height: 150, borderBottom: `3px solid ${C.line}` }}>
            <Chip e={e} size={100} />
            <div style={{ fontWeight: 800, fontSize: 56, color: C.forest }}>{EP.mnemonic.split(" ")[i]}</div>
            <div style={{ fontWeight: 700, fontSize: 40, color: C.matcha, marginLeft: "auto" }}>{e.name}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
  if (n === 5) return (
    <Frame>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 200, textAlign: "center", fontWeight: 800, fontSize: 130, color: C.forest, lineHeight: 1.05 }}>SAVE THIS 📌</div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 400, textAlign: "center", fontWeight: 800, fontSize: 58, color: C.matcha }}>for your next anatomy exam</div>
      <div style={{ position: "absolute", left: 90, top: 560, width: 900, borderRadius: 40, background: C.forest, padding: 50, boxSizing: "border-box" }}>
        <div style={{ fontWeight: 800, fontSize: 56, color: C.banana, textAlign: "center", lineHeight: 1.2 }}>{EP.mnemonic}</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 40 }}>{EP.ids.map((e) => <Chip key={e.id} e={e} size={100} />)}</div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1090, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
        <div style={{ width: 90, height: 90, borderRadius: 45, background: C.matcha, display: "flex", alignItems: "center", justifyContent: "center" }}><LogoMark size={70} /></div>
        <div style={{ fontWeight: 800, fontSize: 56, color: C.forest }}>Book Plume</div>
      </div>
    </Frame>
  );
  const many = get(...s.items.map((i) => i.id));
  return (
    <Frame>
      <div style={{ position: "absolute", left: 60, top: 40, fontWeight: 800, fontSize: 64, color: C.red, letterSpacing: 2 }}>{s.title}</div>
      <div style={{ position: "absolute", left: 40, top: 150, width: 560, borderRadius: 24, overflow: "hidden", border: `6px solid ${C.forest}`, background: C.paper }}><PlateMany w={548} many={many} /></div>
      <div style={{ position: "absolute", left: 640, top: 160, width: 400 }}>
        {s.items.map((it) => {
          const e = EP.ids.find((x) => x.id === it.id)!;
          return (
            <div key={it.id} style={{ marginBottom: 40, display: "flex", gap: 16, alignItems: "flex-start" }}>
              <Chip e={e} size={72} />
              <div style={{ fontWeight: 700, fontSize: 33, lineHeight: 1.22, color: C.forest }}>{it.text}</div>
            </div>
          );
        })}
      </div>
    </Frame>
  );
};
export const CarouselComp = () => (
  <>
    {[0, 1, 2, 3, 4, 5].map((n) => <Composition key={n} id={`Slide${n + 1}`} component={Slide} durationInFrames={1} fps={30} width={1080} height={1350} defaultProps={{ n }} />)}
  </>
);

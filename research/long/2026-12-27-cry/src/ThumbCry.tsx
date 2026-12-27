import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT } from "./kit";
import { Arrow, DrainMap, NodeBox, TearFilmX } from "./IllusCry";

export type TP = { c1: string; c2: string; focal: "drain" | "film" | "wire"; l1: string; l2: string; sticker: string; stickerBg: string };
const outline: React.CSSProperties = { WebkitTextStroke: "16px #000", paintOrder: "stroke fill" as any, textShadow: "0 8px 0 #000" };

export const ThumbCry: React.FC<TP> = ({ c1, c2, focal, l1, l2, sticker, stickerBg }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 50%, ${c1} 0%, ${c2} 75%)` }}>
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 18 }, (_, i) => {
        const a0 = (i / 18) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / 36;
        const cx = 900, cy = 360, R = 1400;
        return <polygon key={i} points={`${cx},${cy} ${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} fill="#FFFFFF" opacity={0.16} />;
      })}
    </svg>
    {focal === "drain" && <>
      <div style={{ position: "absolute", left: 360, top: 20, filter: "contrast(1.1) saturate(1.4) drop-shadow(0 14px 0 rgba(0,0,0,0.55))" }}><DrainMap w={1000} t={0.6} drain={1} flow={1} basal={1} spill={1} /></div>
      <div style={{ position: "absolute", left: 790, top: 150, width: 300, height: 400, borderRadius: 150, border: "18px solid #E31B23", boxShadow: "0 0 0 8px #fff, 0 0 0 14px #000" }} />
    </>}
    {focal === "film" && <>
      <div style={{ position: "absolute", left: 470, top: 215, filter: "contrast(1.1) saturate(1.4) drop-shadow(0 14px 0 rgba(0,0,0,0.55))" }}><TearFilmX w={760} t={0.6} p={1} lab={{}} /></div>
      <div style={{ position: "absolute", left: 480, top: 330, width: 780, height: 120, borderRadius: 60, border: "18px solid #E31B23", boxShadow: "0 0 0 8px #fff, 0 0 0 14px #000" }} />
    </>}
    {focal === "wire" && <>
      <div style={{ position: "absolute", left: 640, top: 70, filter: "contrast(1.1) saturate(1.4) drop-shadow(0 14px 0 rgba(0,0,0,0.55))" }}>
        <svg width={600} height={600} viewBox="0 0 900 900">
          <NodeBox x={40} y={20} w={820} h={250} fs={78} n={{ id: "a", title: "Trigeminal V1", sub: "FEELS", kind: "sens" }} o={1} hot />
          <Arrow x1={450} y1={290} x2={450} y2={440} o={1} color="#fff" />
          <NodeBox x={40} y={470} w={820} h={250} fs={78} n={{ id: "b", title: "Facial VII", sub: "FIRES", kind: "para" }} o={1} hot />
        </svg>
      </div>
      <div style={{ position: "absolute", left: 650, top: 360, width: 590, height: 250, borderRadius: 60, border: "18px solid #E31B23", boxShadow: "0 0 0 8px #fff, 0 0 0 14px #000" }} />
    </>}
    <div style={{ position: "absolute", left: 40, top: 50, fontFamily: FONT, fontWeight: 800, color: "#fff", lineHeight: 0.98, letterSpacing: -3 }}>
      <div style={{ fontSize: 132, ...outline }}>{l1}</div>
      <div style={{ fontSize: 112, marginTop: 14 }}>
        <span style={{ background: "#E31B23", padding: "0 22px 8px", borderRadius: 22, border: "12px solid #000", display: "inline-block" }}>{l2}</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 50, transform: "rotate(-6deg)", background: stickerBg, border: "10px solid #000", borderRadius: 26, padding: "6px 34px 12px", fontFamily: FONT, fontWeight: 800, fontSize: sticker.length > 8 ? 84 : 120, color: "#fff", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>{sticker}</div>
  </AbsoluteFill>
);

export const THUMBS: Record<"A" | "B" | "C", TP> = {
  A: { c1: "#FFE24A", c2: "#FF9A1F", focal: "drain", l1: "NOSE =", l2: "THE DRAIN", sticker: "WHY?", stickerBg: "#1B6BFF" },
  B: { c1: "#FF5A4A", c2: "#B3121C", focal: "film", l1: "5 CRYING", l2: "MIX-UPS?", sticker: "EXAM", stickerBg: "#111" },
  C: { c1: "#4FA8FF", c2: "#0B3FBF", focal: "wire", l1: "TEARS", l2: "EXPLAINED", sticker: "VII", stickerBg: "#E31B23" },
};

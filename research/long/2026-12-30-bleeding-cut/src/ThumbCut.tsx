import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT } from "./kit";
import { ConvertX, FibrinX, VesselX } from "./IllusCut";

export type TP = { c1: string; c2: string; focal: "plug" | "mesh" | "path"; l1: string; l2: string; sticker: string; stickerBg: string };
const outline: React.CSSProperties = { WebkitTextStroke: "16px #000", paintOrder: "stroke fill" as any, textShadow: "0 8px 0 #000" };
const ring = (l: number, t: number, w: number, h: number, r: number): React.CSSProperties => ({ position: "absolute", left: l, top: t, width: w, height: h, borderRadius: r, border: "18px solid #E31B23", boxShadow: "0 0 0 8px #fff, 0 0 0 14px #000" });

export const ThumbCut: React.FC<TP> = ({ c1, c2, focal, l1, l2, sticker, stickerBg }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 50%, ${c1} 0%, ${c2} 75%)` }}>
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 18 }, (_, i) => {
        const a0 = (i / 18) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / 36;
        const cx = 900, cy = 360, R = 1400;
        return <polygon key={i} points={`${cx},${cy} ${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} fill="#FFFFFF" opacity={0.16} />;
      })}
    </svg>
    {focal === "plug" && <>
      <div style={{ position: "absolute", left: 290, top: 110, filter: "contrast(1.1) saturate(1.45) drop-shadow(0 14px 0 rgba(0,0,0,0.55))" }}><VesselX w={1060} t={0.2} spasm={1} plat={1} adhere={1} leak={0.15} /></div>
      <div style={ring(650, 335, 340, 240, 110)} />
    </>}
    {focal === "mesh" && <>
      <div style={{ position: "absolute", left: 400, top: 60, filter: "contrast(1.1) saturate(1.45) drop-shadow(0 14px 0 rgba(0,0,0,0.55))" }}><FibrinX w={880} t={0.2} mesh={1} /></div>
      <div style={ring(690, 220, 330, 300, 150)} />
    </>}
    {focal === "path" && <>
      <div style={{ position: "absolute", left: 470, top: 330, width: 290, height: 200, borderRadius: 30, background: "#F2A900", border: "10px solid #000", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 46, color: "#1d2a14", boxShadow: "0 12px 0 rgba(0,0,0,0.5)", textAlign: "center", lineHeight: 1 }}>FIBRI-<br />NOGEN</div>
      <div style={{ position: "absolute", left: 770, top: 400, fontFamily: FONT, fontWeight: 800, fontSize: 90, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill" as any }}>→</div>
      <div style={{ position: "absolute", left: 900, top: 330, width: 330, height: 200, borderRadius: 30, background: "#A66A00", border: "10px solid #000", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 76, color: "#fff", boxShadow: "0 12px 0 rgba(0,0,0,0.5)" }}>FIBRIN</div>
      <div style={ring(880, 310, 370, 240, 50)} />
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
  A: { c1: "#FFE24A", c2: "#FF9A1F", focal: "plug", l1: "CLOT", l2: "COMES 3RD", sticker: "WHY?", stickerBg: "#1B6BFF" },
  B: { c1: "#FF5A4A", c2: "#B3121C", focal: "mesh", l1: "5 CUT", l2: "MIX-UPS?", sticker: "EXAM", stickerBg: "#111" },
  C: { c1: "#4FA8FF", c2: "#0B3FBF", focal: "path", l1: "CLOTTING", l2: "EXPLAINED", sticker: "3+7=10", stickerBg: "#E31B23" },
};

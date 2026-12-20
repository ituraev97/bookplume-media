import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { C, FONT } from "./kit";
import { ChapterCard, Grid16, Header16, Subs16 } from "./Chrome16";
import { END } from "./timeline";
import { SIntro, SJaw, SMix, SPeak, SQuiz, SSpread, SThroat, STrigger, SWhy } from "./ScenesYawn";
import { Face, Head } from "./IllusYawn";

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Grid16 />
    <SIntro />
    <STrigger />
    <SJaw />
    <SThroat />
    <SPeak />
    <SWhy />
    <SSpread />
    <SMix />
    <SQuiz />
    <ChapterCard />
    <Header16 />
    <Subs16 />
  </AbsoluteFill>
);

type TP = { c1: string; c2: string; focal: "mouth" | "lat" | "nerves"; l1: string; l2: string; sticker: string; stickerBg: string };
const outline: React.CSSProperties = { WebkitTextStroke: "16px #000", paintOrder: "stroke fill" as any, textShadow: "0 8px 0 #000" };

export const Thumb: React.FC<TP> = ({ c1, c2, focal, l1, l2, sticker, stickerBg }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 50%, ${c1} 0%, ${c2} 75%)` }}>
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 18 }, (_, i) => {
        const a0 = (i / 18) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / 36;
        const cx = 900, cy = 360, R = 1400;
        return <polygon key={i} points={`${cx},${cy} ${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} ${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}`} fill="#FFFFFF" opacity={0.16} />;
      })}
    </svg>
    <div style={{ position: "absolute", left: 287, top: -20, transform: "rotate(-2deg)", filter: "contrast(1.1) saturate(1.4) drop-shadow(0 14px 0 rgba(0,0,0,0.55))" }}>
      {focal === "mouth" && <Head w={820} open={1} brain={0} />}
      {focal === "lat" && <Head w={820} open={0.9} brain={0.6} hl="lat" mus={{ lat: 1, mas: 0.5, tem: 0.5 }} />}
      {focal === "nerves" && <Head w={820} open={0.9} nerves={1} />}
    </div>
    {focal === "mouth" && <div style={{ position: "absolute", left: 905, top: 400, width: 330, height: 260, borderRadius: 150, border: "18px solid #E31B23", boxShadow: "0 0 0 8px #fff, 0 0 0 14px #000" }} />}
    {focal === "lat" && <div style={{ position: "absolute", left: 808, top: 355, width: 250, height: 200, borderRadius: 95, border: "18px solid #E31B23", boxShadow: "0 0 0 8px #fff, 0 0 0 14px #000" }} />}
    <div style={{ position: "absolute", left: 40, top: 50, fontFamily: FONT, fontWeight: 800, color: "#fff", lineHeight: 0.98, letterSpacing: -3 }}>
      <div style={{ fontSize: 132, ...outline }}>{l1}</div>
      <div style={{ fontSize: 112, marginTop: 14 }}>
        <span style={{ background: "#E31B23", padding: "0 22px 8px", borderRadius: 22, border: "12px solid #000", display: "inline-block" }}>{l2}</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 50, transform: "rotate(-6deg)", background: stickerBg, border: "10px solid #000", borderRadius: 26, padding: "6px 34px 12px", fontFamily: FONT, fontWeight: 800, fontSize: sticker.length > 8 ? 84 : 120, color: "#fff", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>{sticker}</div>
  </AbsoluteFill>
);

const A: TP = { c1: "#FFE24A", c2: "#FF9A1F", focal: "mouth", l1: "NOT", l2: "OXYGEN?", sticker: "4–7 SEC", stickerBg: "#1B6BFF" };
const B: TP = { c1: "#FF5A4A", c2: "#B3121C", focal: "lat", l1: "4 YAWN", l2: "MIX-UPS?", sticker: "EXAM", stickerBg: "#111" };
const Cc: TP = { c1: "#4FA8FF", c2: "#0B3FBF", focal: "nerves", l1: "5 NERVES", l2: "1 YAWN", sticker: "V·VII·IX·X·XII", stickerBg: "#E31B23" };

export const MyComposition = () => (
  <>
    <Composition id="Main" component={Video} durationInFrames={Math.ceil(END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="ThumbA" component={Thumb} defaultProps={A} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbB" component={Thumb} defaultProps={B} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbC" component={Thumb} defaultProps={Cc} durationInFrames={1} fps={30} width={1280} height={720} />
  </>
);

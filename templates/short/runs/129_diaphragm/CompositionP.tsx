import React from "react";
import { AbsoluteFill, Composition, Img, staticFile } from "remotion";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { C, FONT, useT } from "./kit";
import { Header, Subtitles } from "./ChromeP";
import { Burst, Loud } from "./Scenes93";
import { Chip, END_CLEAN, END_TRIAL, PdfSticker, V1, V2, V3, V4, V5, V6, V7, V7T } from "./ScenesP";
import { EP } from "./ep";

const Dots: React.FC<{ w: number; h: number; o?: number }> = ({ w, h, o = 0 }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <pattern id={`grid${w}`} width={54} height={54} patternUnits="userSpaceOnUse" patternTransform={`translate(${o} ${o * 0.5})`}>
        <circle cx={27} cy={27} r={2.2} fill={C.matcha} opacity={0.13} />
      </pattern>
    </defs>
    <rect width={w} height={h} fill={`url(#grid${w})`} />
  </svg>
);

/* Cover 1080x1920 BEAST style: all text in y 280–1640, x 60–1020; real plate with a red circle */
const Cover: React.FC = () => {
  const side = EP.layout === "side";
  const k = (x: number) => x; // placeholder
  const r = EP.coverRing;
  const ring = { cx: (r.cx - EP.ox) * EP.sc, cy: (r.cy - EP.oy) * EP.sc, rx: r.rx * EP.sc, ry: r.ry * EP.sc };
  const win = { w: 840, h: 774 };
  const scale = side ? 0.774 : win.w / EP.plateW;
  const pw = EP.plateW * scale, ph = EP.plateH * scale;
  const offX = (win.w - pw) / 2;
  const offY = -(EP.coverY ?? 0) * scale;
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Burst w={1080} h={1920} cy={0.5} rot={4} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 300, display: "flex", justifyContent: "center" }}><Loud size={170}>{EP.nameAll}</Loud></div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 490, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "#E5251A", border: "9px solid #111", borderRadius: 22, padding: "2px 34px 14px", transform: "rotate(-2deg)", boxShadow: "0 10px 0 #111" }}><Loud size={74}>{EP.coverWords}</Loud></div>
      </div>
      <div style={{ position: "absolute", left: 110, top: 720, width: 860, height: 792, overflow: "hidden", borderRadius: 36, border: "10px solid #111", boxShadow: "0 0 0 6px #fff, 0 14px 0 #111", transform: "rotate(-3deg)", background: "#F7F6EC" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: win.w, height: win.h, overflow: "hidden", filter: "saturate(1.4) contrast(1.05)" }}>
          <Img src={staticFile(EP.plate)} style={{ position: "absolute", left: offX, top: offY, width: pw, height: ph }} />
          <svg width={win.w} height={win.h} style={{ position: "absolute", left: 0, top: 0 }}>
            <ellipse cx={offX + ring.cx * scale} cy={offY + ring.cy * scale} rx={ring.rx * scale} ry={ring.ry * scale} fill="none" stroke="#fff" strokeWidth={26} />
            <ellipse cx={offX + ring.cx * scale} cy={offY + ring.cy * scale} rx={ring.rx * scale} ry={ring.ry * scale} fill="none" stroke="#E5251A" strokeWidth={16} />
          </svg>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 1545, display: "flex", justifyContent: "center", gap: 10, alignItems: "center" }}>
        {EP.ids.map((e) => <React.Fragment key={e.id}><Chip e={e} size={EP.ids.length > 5 ? 104 : 150} /></React.Fragment>)}
      </div>
    </AbsoluteFill>
  );
};

const Grid: React.FC = () => {
  const t = useT();
  return <Dots w={1080} h={1920} o={(t * 40) % 54} />;
};

export const Video: React.FC<{ mask?: boolean; variant?: "clean" | "reel" | "trial" }> = ({ mask, variant = "clean" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Grid />
    <V1 />
    <V2 />
    <V3 />
    <V4 />
    <V5 />
    <V6 />
    {variant === "trial" ? <V7T /> : <V7 />}
    <Header />
    <Subtitles />
    {variant !== "clean" && <PdfSticker t0={EP.stickerAt} text={EP.stickerText} />}
    {mask && (
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <rect x={0} y={0} width={1080} height={270} fill="red" opacity={0.3} />
        <rect x={940} y={700} width={140} height={1000} fill="red" opacity={0.3} />
        <rect x={0} y={1536} width={1080} height={384} fill="red" opacity={0.3} />
        <rect x={70} y={540} width={860} height={940} fill="none" stroke="blue" strokeWidth={3} />
      </svg>
    )}
  </AbsoluteFill>
);

export const MyComposition = () => (
  <>
    <Composition id="Main" component={Video} durationInFrames={Math.ceil(END_CLEAN * 30)} fps={30} width={1080} height={1920} defaultProps={{ mask: false, variant: "clean" as const }} />
    <Composition id="Trial" component={Video} durationInFrames={Math.ceil(END_TRIAL * 30)} fps={30} width={1080} height={1920} defaultProps={{ mask: false, variant: "trial" as const }} />
    <Composition id="Mask" component={Video} durationInFrames={Math.ceil(END_TRIAL * 30)} fps={30} width={1080} height={1920} defaultProps={{ mask: true, variant: "trial" as const }} />
    <Composition id="Cover" component={Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
);

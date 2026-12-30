import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { C } from "./kit";
import { ChapterCard, Grid16, Header16, Subs16 } from "./Chrome16";
import { END } from "./timeline";
import { SClean, SCut, SGlue, SIntro, SMix, SPlug, SQuiz, SRebuild, SSeal, SSqueeze } from "./ScenesCut";
import { ThumbCut, THUMBS } from "./ThumbCut";

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Grid16 />
    <SIntro />
    <SCut />
    <SSqueeze />
    <SPlug />
    <SGlue />
    <SSeal />
    <SClean />
    <SRebuild />
    <SMix />
    <SQuiz />
    <ChapterCard />
    <Header16 />
    <Subs16 />
  </AbsoluteFill>
);

export const MyComposition = () => (
  <>
    <Composition id="Main" component={Video} durationInFrames={Math.ceil(END * 30)} fps={30} width={1920} height={1080} />
    <Composition id="ThumbA" component={ThumbCut} defaultProps={THUMBS.A} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbB" component={ThumbCut} defaultProps={THUMBS.B} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbC" component={ThumbCut} defaultProps={THUMBS.C} durationInFrames={1} fps={30} width={1280} height={720} />
  </>
);

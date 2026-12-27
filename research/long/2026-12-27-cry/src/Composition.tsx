import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { C } from "./kit";
import { ChapterCard, Grid16, Header16, Subs16 } from "./Chrome16";
import { END } from "./timeline";
import { SBasal, SBody, SDrain, SFactory, SIntro, SMix, SQuiz, STrigger, SWire } from "./ScenesCry";
import { ThumbCry, THUMBS } from "./ThumbCry";

export const Video: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Grid16 />
    <SIntro />
    <SBasal />
    <STrigger />
    <SFactory />
    <SWire />
    <SDrain />
    <SBody />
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
    <Composition id="ThumbA" component={ThumbCry} defaultProps={THUMBS.A} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbB" component={ThumbCry} defaultProps={THUMBS.B} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbC" component={ThumbCry} defaultProps={THUMBS.C} durationInFrames={1} fps={30} width={1280} height={720} />
  </>
);

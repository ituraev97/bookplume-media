export type Shape = { cx: number; cy: number; rx: number; ry: number; rot?: number };
export type EpId = { id: string; letter: string; color: string; name: string; sub: string; tf: number; mt: number; shapes: Shape[]; badge: [number, number] };
export type Ep = {
  slug: string;
  nameAll: string; // "NAME ALL 7"
  topicCaps: string; // "TARSAL BONES"
  pill: string; // "tarsal bones · mnemonic"
  headerSub: string; // "tarsal bones mnemonic"
  cardTitle: string; // "TARSAL BONES · 7 BONES"
  chapter3: string; // "7 Bones"
  mnemonic: string;
  mnemLines: number[][]; // indices of words per line
  mnemCode: string; // "T-C-N-M-I-L-C · 7 bones"
  ids: EpId[];
  plate: string; plateW: number; plateH: number; layout: "side" | "top";
  sc: number; ox: number; oy: number; // display->plate px
  stroke: number; badgeR: number;
  qBefore: string; qKey: string; qAfter: string; // quick test sentence
  ansId: string; ansText: string; ansSub1: string; ansSub2: string;
  keyWords: string;
  tHold: number; tAns: number; tSave: number; tEnd: number; endClean: number; endTrial: number;
  cd: [number, number][];
  tStart3: number; tChap2: number;
  stickerAt: number; stickerText: string;
  hookW?: number; mw?: number[]; sideW?: number; rowH?: number; chipS?: number; topW?: number; coverY?: number; coverRing: Shape; coverWords: string; coverSub: string;
};

import { Ep } from "./epTypes";
const sc = 2.161, ox = 0, oy = 0;
const conv = (x: any) => ({ ...x, shapes: x.shapes.map((s: any) => ({ cx: (s.cx - ox) * sc, cy: (s.cy - oy) * sc, rx: s.rx * sc, ry: s.ry * sc, rot: s.rot ?? 0 })), badge: [(x.badge[0] - ox) * sc, (x.badge[1] - oy) * sc] as [number, number] });
export const EP: Ep = {
  slug: "brachialplexus",
  nameAll: "NAME ALL 5",
  topicCaps: "BRACHIAL PLEXUS",
  pill: "brachial plexus · mnemonic",
  headerSub: "brachial plexus mnemonic",
  cardTitle: "BRACHIAL PLEXUS · 5 PARTS",
  chapter3: "5 Parts",
  mnemonic: "Rugby Teams Drink Cold Beers",
  mnemLines: [[0, 1], [2, 3, 4]],
  mnemCode: "R-T-D-C-B · 5 parts",
  ids: [
    { id: "RO", letter: "R", color: "#2F6B8F", name: "Roots", sub: "5 · C5 to T1", tf: 4.7, mt: 2.75, shapes: [{ cx: 718, cy: 295, rx: 70, ry: 215 }], badge: [902, 285] },
    { id: "TR", letter: "T", color: "#C9483C", name: "Trunks", sub: "3 · upper, middle, lower", tf: 7.34, mt: 3.02, shapes: [{ cx: 600, cy: 215, rx: 85, ry: 30, rot: -20 }, { cx: 650, cy: 312, rx: 95, ry: 28, rot: -8 }, { cx: 665, cy: 415, rx: 95, ry: 30, rot: -12 }], badge: [596, 122] },
    { id: "DV", letter: "D", color: "#D9772B", name: "Divisions", sub: "6 · 3 front + 3 back", tf: 9.49, mt: 3.36, shapes: [{ cx: 470, cy: 345, rx: 112, ry: 118, rot: -30 }], badge: [505, 195] },
    { id: "CO", letter: "C", color: "#7B4A9A", name: "Cords", sub: "3 · lateral, posterior, medial", tf: 11.92, mt: 3.61, shapes: [{ cx: 290, cy: 410, rx: 150, ry: 26, rot: -42 }, { cx: 330, cy: 505, rx: 105, ry: 24, rot: -33 }, { cx: 270, cy: 600, rx: 155, ry: 26, rot: -24 }], badge: [118, 392] },
    { id: "BR", letter: "B", color: "#1F7A6D", name: "Branches", sub: "5 terminal nerves", tf: 14.86, mt: 3.94, shapes: [{ cx: 133, cy: 510, rx: 30, ry: 22 }, { cx: 234, cy: 516, rx: 28, ry: 22 }, { cx: 245, cy: 570, rx: 34, ry: 26 }, { cx: 94, cy: 682, rx: 34, ry: 30 }, { cx: 135, cy: 716, rx: 28, ry: 24 }], badge: [190, 650] },
  ].map(conv),
  plate: "plates/plateB.png", plateW: 2107, plateH: 1728, layout: "top",
  sc, ox, oy, stroke: 26, badgeR: 68,
  qBefore: "Which part has", qKey: "SIX", qAfter: "pieces?",
  ansId: "DV", ansText: "DIVISIONS", ansSub1: "3 front + 3 back", ansSub2: "the other four parts are 5, 3, 3, 5",
  keyWords: "five brachial plexus mnemonic roots trunks divisions cords branches six save",
  tHold: 17.2, tAns: 21.45, tSave: 22.53, tEnd: 24.73, endClean: 26.18, endTrial: 27.93,
  cd: [[19.59, 3], [20.24, 2], [20.87, 1]],
  tStart3: 4.35, tChap2: 2.7,
  stickerAt: 13.0, stickerText: "10 more like this in the free PDF",
  coverRing: { cx: 470, cy: 345, rx: 190, ry: 190 },
  coverWords: "BRACHIAL PLEXUS?", coverSub: "NAME ALL 5",
};

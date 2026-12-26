import { Cfg } from "./Ep";
import { WORDS } from "./words_A";
export const CFG_A: Cfg = {
  key: "A", layout: "tall",
  nameAll: "NAME EVERY", hookSub: "INTRINSIC SOLE MUSCLE", pill: "sole of the foot · mnemonic", headerSub: "sole of the foot muscles mnemonic",
  cardHead: "SOLE OF THE FOOT · 4 LAYERS", cardSub: "skin → bone · Quad = quadratus plantae", cardBadge: "LAYERS 1 · 2 · 3 · 4", cardFont: 62,
  mn: [
    [["Abs,", 2.89, 0], ["flex,", 3.21, 0], ["abs.", 3.54, 0]],
    [["Quad,", 3.92, 0], ["lumb.", 4.27, 0]],
    [["Flex,", 4.62, 0], ["add,", 4.97, 0], ["flex.", 5.25, 0]],
    [["Four", 5.97, -1], ["DAB,", 6.2, 0], ["three", 6.72, -1], ["PAD.", 7.01, 0]],
  ],
  mnTop: [330, 440, 550, 660],
  items: [
    { id: "L1", abbr: "1", col: "#C9483C", name: "Abs · Flex · Abs", sub: "abductor hallucis, flexor digitorum brevis, abductor digiti minimi", short: "abductor hallucis, flexor digitorum brevis, abductor digiti", tf: 7.93, mt: 2.89, plate: "plates/sole_L1.png",
      rings: [[320, 860, 70, 330, 10], [524, 1120, 110, 480, 0], [760, 880, 80, 430, -12]] },
    { id: "L2", abbr: "2", col: "#2F6B8F", name: "Quad · Lumb", sub: "quadratus plantae + the lumbricals", tf: 12.72, mt: 3.92, plate: "plates/sole_L2.png",
      rings: [[530, 800, 130, 300, 0], [580, 1390, 300, 210, 0]] },
    { id: "L3", abbr: "3", col: "#D9772B", name: "Flex · Add · Flex", sub: "flexor hallucis brevis, adductor hallucis, flexor digiti minimi", short: "flexor hallucis brevis, adductor hallucis, flexor digiti", tf: 14.98, mt: 4.62, plate: "plates/sole_L3.png",
      rings: [[320, 1340, 115, 230, 25], [650, 1290, 105, 250, 28], [640, 1485, 240, 42, -10], [850, 1200, 42, 245, 0]] },
    { id: "L4", abbr: "4", col: "#7B4A9A", name: "4 DAB · 3 PAD", sub: "4 dorsal interossei abduct, 3 plantar interossei adduct", short: "4 dorsal interossei + 3 plantar interossei", tf: 19.23, mt: 5.97, plate: "plates/sole_L4.png",
      rings: [[560, 370, 190, 250, 0], [410, 1490, 150, 280, 0]] },
  ],
  plate: "plates/sole_L1.png", pw: 1000, ph: 2200, sw: 22,
  chapters: [{ n: 1, title: "Challenge", s: 0 }, { n: 2, title: "Mnemonic", s: 2.89 }, { n: 3, title: "4 Layers", s: 7.89 }, { n: 4, title: "Quick Test", s: 22.09 }, { n: 5, title: "Answer", s: 26.62 }, { n: 6, title: "Save It", s: 28.43 }],
  key_words: "abs flex quad lumb add layer interossei dorsal plantar test save one two three four dab pad",
  t_mn: 2.89, t_v3: 7.89, t_hold: 22.09, cd: [[24.64, 3], [25.3, 2], [25.93, 1]], t_ans: 26.62, t_save: 28.43, t_end: 30.69, end_clean: 32.24, end_trial: 33.99,
  qa: ["Which layer holds the ", "INTEROSSEI", "?"], ansBig: "LAYER FOUR", ansFont: 60, ansSub: "the interossei · 4 DAB, 3 PAD<br/>dorsal abduct · plantar adduct", ansId: "L4",
  saveLine: "Abs Flex Abs · Quad Lumb · Flex Add Flex", saveNote: "nerves: medial + lateral plantar",
  tall_note: "all supplied by the plantar nerves",
  words: WORDS, pdf_t0: 13.0, pdf_text: "10 more like this in the free PDF",
  cover: { big: "NAME EVERY", bigSize: 136, red: "FOOT MUSCLE?", redSize: 84, crop: [0.5, 0.45, 1.15], circle: [0.524, 0.509, 230] },
};

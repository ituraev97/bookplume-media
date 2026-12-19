import { Cfg } from "./Ep";
import { WORDS } from "./words_A";
export const CFG_A: Cfg = {
  key: "A", layout: "tall",
  nameAll: "NAME ALL 5", hookSub: "DEEP FOREARM EXTENSORS", pill: "deep extensors · mnemonic", headerSub: "deep forearm extensors mnemonic",
  cardHead: "DEEP EXTENSORS · 5 MUSCLES", cardSub: "every name has a P", cardBadge: "SUP · APL · EPB · EPL · EIP", cardFont: 84,
  mn: [[["If", 2.69, -1], ["it", 2.79, -1], ["has", 2.85, -1], ["a", 2.99, -1], ["P,", 3.04, 0]], [["it's", 3.36, -1], ["deep.", 3.56, -1]]],
  mnTop: [350, 480],
  items: [
    { id: "SUP", abbr: "SUP", hl: "P", col: "#C9483C", name: "Supinator", sub: "turns the palm up", tf: 4.24, mt: 3.04, rings: [[620, 690, 200, 340, -21]] },
    { id: "APL", abbr: "APL", hl: "P", col: "#2F6B8F", name: "Abductor pollicis longus", sub: "thumb out: abducts + extends", tf: 6.02, mt: 3.2, rings: [[536, 1380, 72, 430, 16]] },
    { id: "EPB", abbr: "EPB", hl: "P", col: "#D9772B", name: "Extensor pollicis brevis", sub: "extends the thumb at the MCP joint", tf: 8.75, mt: 3.36, rings: [[480, 1760, 56, 132, 18]] },
    { id: "EPL", abbr: "EPL", hl: "P", col: "#5C7A2F", name: "Extensor pollicis longus", sub: "extends the thumb, incl. the IP joint", tf: 12.63, mt: 3.56, rings: [[600, 1720, 56, 210, 14]] },
    { id: "EIP", abbr: "EIP", hl: "P", col: "#7B4A9A", name: "Extensor indicis proprius", sub: "extends the index finger", tf: 16.44, mt: 3.72, rings: [[664, 1810, 48, 176, 10]] },
  ],
  plate: "plates/ep_a.png", pw: 1214, ph: 3006, sw: 26,
  chapters: [{ n: 1, title: "Challenge", s: 0 }, { n: 2, title: "Mnemonic", s: 2.62 }, { n: 3, title: "5 Muscles", s: 4.2 }, { n: 4, title: "Quick Test", s: 20.1 }, { n: 5, title: "Answer", s: 25.15 }, { n: 6, title: "Save It", s: 27.01 }],
  key_words: "deep extensors forearm supinator pollicis indicis proprius abductor longus brevis index test save extensor p",
  t_mn: 2.62, t_v3: 4.2, t_hold: 20.1, cd: [[23.15, 3], [23.8, 2], [24.44, 1]], t_ans: 25.15, t_save: 27.01, t_end: 29.6, end_clean: 31.05, end_trial: 32.8,
  qa: ["Which one extends only the ", "INDEX FINGER", "?"], ansBig: "EXTENSOR INDICIS PROPRIUS", ansFont: 46, ansSub: "EIP · the index finger's own extensor<br/>the other four move the thumb or palm", ansId: "EIP",
  saveLine: "If it has a P, it's deep", saveNote: "nerve: deep branch of the radial nerve (PIN)",
  tall_note: "all five: deep radial nerve branch (PIN)",
  words: WORDS, pdf_t0: 13.0, pdf_text: "10 more like this in the free PDF",
  cover: { big: "NAME ALL 5", red: "DEEP EXTENSORS?", redSize: 80, crop: [0.5, 0.56, 0.95], circle: [0.547, 0.602, 250] },
};

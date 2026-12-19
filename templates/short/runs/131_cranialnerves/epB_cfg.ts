import { Cfg } from "./Ep";
import { WORDS } from "./words_B";
export const CFG_B: Cfg = {
  key: "B", layout: "wide",
  nameAll: "NAME ALL 8", hookSub: "CRANIAL NERVES V–XII", pill: "pons + medulla · mnemonic", headerSub: "cranial nerves V–XII mnemonic",
  cardHead: "CRANIAL NERVES V–XII · 8 NERVES", cardSub: "B = both · M = motor · S = sensory", cardBadge: "B-M-B-S-B-B-M-M · CN V to XII", cardFont: 64,
  mn: [[["But", 3.04, 0], ["My", 3.13, 0], ["Brother", 3.28, 0], ["Says", 3.5, 0]], [["Big", 3.86, 0], ["Brains", 4.14, 0], ["Matter", 4.54, 0], ["More.", 4.82, 0]]],
  mnTop: [350, 470],
  items: [
    { id: "V", abbr: "B", col: "#C9483C", name: "CN V · Trigeminal", sub: "both · face sensation + chewing muscles", tf: 5.45, mt: 3.04, rings: [[200, 150, 105, 120, 0]], frame: [180, 120, 64, 64] },
    { id: "VI", abbr: "M", col: "#2F6B8F", name: "CN VI · Abducens", sub: "motor · moves the eye outward", tf: 6.92, mt: 3.13, rings: [[380, 330, 70, 160, -18]], frame: [345, 365, 64, 64] },
    { id: "VII", abbr: "B", col: "#D9772B", name: "CN VII · Facial", sub: "both · facial expression + taste", tf: 8.35, mt: 3.28, rings: [[240, 470, 95, 32, 38]], frame: [138, 398, 64, 64] },
    { id: "VIII", abbr: "S", col: "#7B4A9A", name: "CN VIII · Vestibulocochlear", sub: "sensory · hearing + balance", tf: 9.51, mt: 3.5, rings: [[210, 525, 95, 30, 36]], frame: [100, 450, 64, 64] },
    { id: "IX", abbr: "B", col: "#5C7A2F", name: "CN IX · Glossopharyngeal", sub: "both · taste, swallowing, throat", tf: 11.53, mt: 3.86, rings: [[200, 575, 90, 18, 25]], frame: [67, 562, 64, 64] },
    { id: "X", abbr: "B", col: "#1F7A6D", name: "CN X · Vagus", sub: "both · heart, lungs, gut", tf: 13.36, mt: 4.14, rings: [[200, 625, 100, 40, 28]], frame: [70, 615, 64, 64] },
    { id: "XI", abbr: "M", col: "#B03A78", name: "CN XI · Accessory", sub: "motor · trapezius + SCM", tf: 14.52, mt: 4.54, rings: [[285, 930, 290, 50, 56]], frame: [52, 685, 64, 64] },
    { id: "XII", abbr: "M", col: "#8A6D12", name: "CN XII · Hypoglossal", sub: "motor · moves the tongue", tf: 15.86, mt: 4.82, rings: [[390, 650, 90, 60, -5], [425, 805, 90, 60, 15]], frame: [275, 712, 64, 64] },
  ],
  plate: "plates/ep_b.png", pw: 1170, ph: 1220, sw: 15, hookCrop: [50, 40],
  chapters: [{ n: 1, title: "Challenge", s: 0 }, { n: 2, title: "Mnemonic", s: 3.0 }, { n: 3, title: "8 Nerves", s: 5.4 }, { n: 4, title: "Quick Test", s: 21.67 }, { n: 5, title: "Answer", s: 25.94 }, { n: 6, title: "Save It", s: 27.4 }],
  key_words: "cranial nerves pons medulla trigeminal abducens facial vestibulocochlear glossopharyngeal vagus accessory hypoglossal sensory both motor rule four nuclei test save eight",
  t_mn: 3.0, t_v3: 5.4, t_hold: 21.67, cd: [[23.95, 3], [24.6, 2], [25.24, 1]], t_ans: 25.94, t_save: 27.4, t_end: 29.96, end_clean: 31.41, end_trial: 33.16,
  qa: ["Which one is purely ", "SENSORY", "?"], ansBig: "VESTIBULOCOCHLEAR", ansFont: 52, ansSub: "CN VIII · hearing + balance<br/>the only purely sensory nerve in V–XII", ansId: "VIII",
  saveLine: "But My Brother Says Big Brains Matter More", saveNote: "rule of 4 (nuclei): V–VIII pons · IX–XII medulla",
  rule: { t0: 17.45, t1: 21.6, title: "RULE OF 4 · NUCLEI", sub: "V–VIII in the pons · IX–XII in the medulla" },
  words: WORDS, pdf_t0: 13.0, pdf_text: "10 more like this in the free PDF",
  cover: { big: "NAME ALL 8", red: "CRANIAL NERVES?", redSize: 80, crop: [0.42, 0.5, 0.85], circle: [0.18, 0.43, 230] },
};

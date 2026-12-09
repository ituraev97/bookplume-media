import { SEGS } from "./segs";
import { WORDS } from "./words";

/** start time (s) of the sentence that begins with `prefix` */
export const ts = (prefix: string): number => {
  const x = SEGS.find((s) => s.text.startsWith(prefix));
  if (!x) throw new Error("cue not found: " + prefix);
  return x.s;
};
/** end time (s) of that sentence */
export const te = (prefix: string): number => {
  const x = SEGS.find((s) => s.text.startsWith(prefix));
  if (!x) throw new Error("cue not found: " + prefix);
  return x.e;
};
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
/** start time of the first word `word` spoken at or after `from` seconds */
export const tw = (word: string, from = 0): number => {
  const k = norm(word);
  const x = WORDS.find((w) => w.s >= from - 0.01 && norm(w.w) === k);
  if (!x) throw new Error("word not found: " + word + " after " + from);
  return x.s;
};

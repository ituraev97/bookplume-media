import { SEGS } from "./segs";
import { WORDS } from "./words";

export const ts = (prefix: string, n = 1): number => {
  const xs = SEGS.filter((s) => s.text.startsWith(prefix));
  const x = xs[n - 1];
  if (!x) throw new Error("cue not found: " + prefix + " #" + n);
  return x.s;
};
export const te = (prefix: string, n = 1): number => {
  const xs = SEGS.filter((s) => s.text.startsWith(prefix));
  const x = xs[n - 1];
  if (!x) throw new Error("cue not found: " + prefix + " #" + n);
  return x.e;
};
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
export const tw = (word: string, from = 0): number => {
  const k = norm(word);
  const x = WORDS.find((w) => w.s >= from - 0.45 && norm(w.w) === k);
  if (!x) throw new Error("word not found: " + word + " after " + from);
  return x.s;
};

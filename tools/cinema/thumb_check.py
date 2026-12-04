#!/usr/bin/env python3
"""Thumbnail vs. the WINNERS of the niche (owner 2026-12-04: "check 1000 thumbnails of channels that take off and learn to make them").
Benchmarks = medians of ~100 winning long-video thumbnails per niche (collect/thumb_study.py, YouTube API), file thumb_bench.json next to this script.
  thumb_check.py IMAGE --channel hotfix|coldwarrant|sworn|lastcontact|reel41|keptalive|nmtk|megaplans|howmade|bookplume|books
  -> JSON {pass, problems[], m{...}, bench{...}}; exit 1 on FAIL. No LLM."""
import json, sys, os
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
ALIAS = {"bookplume": "anatomy", "releasedinfull": "nmtk", "megaplans": "megaplans", "howmade": "howmade"}
def measure(path):
    im = Image.open(path).convert("RGB").resize((320, 180))
    a = np.asarray(im).astype(float)
    hsv = np.asarray(im.convert("HSV")).astype(float)
    h, s, v = hsv[..., 0] * 180 / 255, hsv[..., 1], hsv[..., 2]
    g = a.mean(axis=2)
    gx, gy = np.abs(np.diff(g, axis=1))[:-1, :], np.abs(np.diff(g, axis=0))[:, :-1]
    sat = (s > 140) & (v > 140)
    return {"bright": float(v.mean()), "sat": float(s.mean()), "dark": float((v < 60).mean()),
            "detail": float(((gx + gy) > 40).mean()),
            "yellow": float((sat & (h > 20) & (h < 35)).mean()), "red": float((sat & ((h < 8) | (h > 172))).mean())}
def judge(m, b):
    p = []
    if m["bright"] < b["bright_min"]:
        p.append(f"too dark: brightness {m['bright']:.0f}; winners in this niche are typically {b['bright']:.0f} and almost never below {b['bright_min']:.0f}. Use a daylight / bright scene as the background, not black or dark grey")
    if m["dark"] > b["dark_max"]:
        p.append(f"{m['dark']*100:.0f}% of the picture is near-black (winners typically {b['dark']*100:.0f}%, max {b['dark_max']*100:.0f}%)")
    if m["sat"] > b["sat_max"]:
        p.append(f"neon / oversaturated (saturation {m['sat']:.0f}, winners {b['sat']:.0f}): winners look like a real photo or painting, not a graphic poster")
    if m["detail"] < b["detail_min"]:
        p.append(f"empty picture (detail {m['detail']:.2f}, winners {b['detail']:.2f}): mostly flat background + text. Fill the frame with the real subject: people, faces, the object")
    if m["yellow"] + m["red"] > b["paint_max"]:
        p.append("too much yellow/red paint (text blocks, badges). Winners use 2-3 white words, sometimes ONE small red or yellow box/arrow")
    return (len(p) < 2 and not any(x.startswith(("too dark", "empty")) for x in p)), p


def check(path, channel):
    B = json.load(open(os.path.join(HERE, "thumb_bench.json")))
    b = B.get(ALIAS.get(channel, channel)) or B["_all"]
    m = measure(path); ok, p = judge(m, b)
    return {"pass": ok, "problems": p, "m": {k: round(x, 3) for k, x in m.items()}, "bench": b}


if __name__ == "__main__":
    ch = sys.argv[sys.argv.index("--channel") + 1] if "--channel" in sys.argv else "_all"
    r = check(sys.argv[1], ch); print(json.dumps(r)); sys.exit(0 if r["pass"] else 1)

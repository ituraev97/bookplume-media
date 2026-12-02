#!/usr/bin/env python3
"""Automatic repair of a video that FAILED qa_gate.py, when every fail is an audio problem a machine can fix
(owner 2026-12-02: "agents must fix and release, not just hold").

  autofix.py VIDEO --qa QA.json --out FIXED.mp4   -> one JSON line {fixed, actions, out, reason}

Fixable (picture is copied, only the audio track is re-encoded):
  mix    "music too loud: voice only X dB over the background" with X >= 7.5 -> gentle downward expander: the bed is
         pulled down in the pauses between sentences (where the ear hears it as "loud music"), speech is untouched.
  audio  "loudness N LUFS" -> loudnorm to -14 LUFS.
  peaks  always ends with a -1.5 dBTP limiter (loud effects / true-peak warnings).
NOT fixable here (needs the channel run: re-voice, re-edit): voice pitch, picture, variety, format, silent gaps.
The caller must run qa_gate.py again on the result; only a PASS/WARN there releases the video."""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def arg(k, d=None):
    return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d


def mix(f):
    p = subprocess.run([sys.executable, f"{HERE}/mixcheck.py", f], capture_output=True, text=True)
    try:
        return json.loads(p.stdout.strip().splitlines()[-1])
    except Exception:
        return {}


def main():
    f, out = sys.argv[1], arg("--out")
    qa = json.load(open(arg("--qa")))
    fails = qa.get("fails", [])
    res = {"fixed": False, "actions": [], "out": None}
    kinds = {x.split(":")[0] for x in fails}
    if not fails or not kinds <= {"mix", "audio"}:
        res["reason"] = "needs the channel run: " + ", ".join(sorted(kinds - {"mix", "audio"})) if fails else "no fails"
        print(json.dumps(res)); return
    if any(x.startswith("audio") and "loudness" not in x for x in fails):
        res["reason"] = "audio fail is not a level problem"; print(json.dumps(res)); return
    need_mix = any(x.startswith("mix") for x in fails)
    need_loud = any(x.startswith("audio") for x in fails)
    m = mix(f) if need_mix else {}
    gap = m.get("voice_over_background_db")
    if need_mix and (gap is None or gap < 7.5):
        res["reason"] = f"music is {12 - (gap or 0):.1f} dB too loud - too much for a safe automatic fix, remix from stems"
        print(json.dumps(res)); return
    for extra in (2.5, 5.5):
        chain = []
        if need_mix:
            thr = (m["speech"] + m["pauses"]) / 2 - 2.3            # momentary LUFS -> approx per-channel RMS dBFS
            rng = (12 - gap) + extra                                # how far the pauses may be pulled down
            chain.append(f"agate=threshold={10 ** (thr / 20):.5f}:ratio=2:range={10 ** (-rng / 20):.4f}:attack=25:release=450:knee=4:detection=rms")
            res["actions"].append(f"bed lowered up to {rng:.1f} dB in the pauses (voice was {gap} dB over it)")
        if need_loud:
            chain.append("loudnorm=I=-14:TP=-1.5:LRA=11")
            res["actions"].append("loudness normalised to -14 LUFS")
        chain.append("alimiter=limit=0.84:level=disabled:attack=5:release=80")
        p = subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f, "-map", "0:v:0", "-map", "0:a:0", "-c:v", "copy", "-af", ",".join(chain),
                            "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-movflags", "+faststart", out], capture_output=True, text=True)
        if p.returncode or not os.path.exists(out):
            res["reason"] = "ffmpeg failed: " + p.stderr[-200:]; break
        if not need_mix:
            res.update(fixed=True, out=out); break
        m2 = mix(out)
        if (m2.get("voice_over_background_db") or 0) >= 12.4:
            res.update(fixed=True, out=out, after_db=m2["voice_over_background_db"]); break
        res["actions"] = []
    if not res["fixed"]:
        res.setdefault("reason", "still under 12 dB after two tries")
        if out and os.path.exists(out):
            os.remove(out)
    else:
        res["actions"].append("peaks limited to -1.5 dBTP")
    print(json.dumps(res))


if __name__ == "__main__":
    main()

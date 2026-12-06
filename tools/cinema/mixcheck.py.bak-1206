#!/usr/bin/env python3
"""Music-loudness check on a FINISHED video (owner 2026-11-29: "is the background music too loud?").
Measures EBU R128 momentary loudness every 100 ms: speech level = 70th percentile, background level in the
pauses = 8th percentile. Their difference says how far the music/ambience sits under the narration.
PASS when the difference is >= 12 dB (good documentaries: 14–20 dB). Usage: python3 mixcheck.py final.mp4 [--min 12]
Prints one JSON line, exit 1 on FAIL. Needs ffmpeg + numpy."""
import json, re, subprocess, sys
import numpy as np
f = sys.argv[1]; mn = float(sys.argv[sys.argv.index("--min") + 1]) if "--min" in sys.argv else 12.0
o = subprocess.run(["ffmpeg", "-v", "verbose", "-i", f, "-vn", "-af", "ebur128=framelog=verbose", "-f", "null", "-"], capture_output=True, text=True).stderr
M = np.array([float(x) for x in re.findall(r" M:\s*(-?[\d.]+)", o)]); M = M[M > -70]
I = re.findall(r"I:\s*(-?[\d.]+) LUFS", o)
sp, gp = float(np.percentile(M, 70)), float(np.percentile(M, 8))
r = {"file": f, "integrated": float(I[-1]) if I else None, "speech": round(sp, 1), "pauses": round(gp, 1), "voice_over_background_db": round(sp - gp, 1)}
r["verdict"] = "PASS" if sp - gp >= mn else "FAIL"
if r["verdict"] == "FAIL":
    r["fix"] = f"background is only {sp-gp:.1f} dB under the voice (need >= {mn}): lower the music bed / ambience ~{mn-(sp-gp)+3:.0f} dB, duck it harder under the voice"
print(json.dumps(r)); sys.exit(0 if r["verdict"] == "PASS" else 1)
